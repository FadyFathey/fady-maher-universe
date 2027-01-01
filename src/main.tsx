import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { initializeLanguage } from './i18n/i18n.ts'

void initializeLanguage().then(() => {
  createRoot(document.getElementById('root')!).render(<App />);
});
