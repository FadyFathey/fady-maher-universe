import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import enTranslation from './locales/en/translation.json';
import arTranslation from './locales/ar/translation.json';

const languagePreferenceKey = 'portfolio-language-preference';

async function getInitialLanguage(): Promise<'ar' | 'en'> {
  try {
    const savedLanguage = localStorage.getItem(languagePreferenceKey);
    if (savedLanguage === 'ar' || savedLanguage === 'en') return savedLanguage;
  } catch {
    // Location detection still works when browser storage is unavailable.
  }

  try {
    const response = await fetch('/api/default-language', {
      signal: AbortSignal.timeout(1500),
    });
    if (response.ok && (await response.json()).language === 'ar') return 'ar';
  } catch {
    // English is the default when location is unavailable.
  }

  return 'en';
}

export async function initializeLanguage() {
  const language = await getInitialLanguage();
  await i18n.use(initReactI18next).init({
    resources: {
      en: { translation: enTranslation },
      ar: { translation: arTranslation },
    },
    lng: language,
    fallbackLng: 'en',
    supportedLngs: ['en', 'ar'],
    load: 'languageOnly',
    interpolation: {
      escapeValue: false,
    },
  });

  // Register after initialization so the regional default is never saved as a choice.
  i18n.on('languageChanged', (selectedLanguage) => {
    try {
      localStorage.setItem(languagePreferenceKey, selectedLanguage);
    } catch {
      // The language switch still works for this page with storage blocked.
    }
  });
}

export default i18n;
