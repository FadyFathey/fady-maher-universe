import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";

export const partners = [
  { name: "O2 Volta", image: "o2-volta.png", website: "https://o2volta.com/" },
  { name: "Unity Specialty Clinics", image: "unity-clinics.png", website: "https://unity-clinics.com/", dark: true },
  { name: "Cairo Kidney Center", image: "cairo-kidney-center.jpg", website: "https://www.linkedin.com/company/cairo-kidney-center" },
  { name: "Future Shops", image: "future-shops.png", website: "https://future-shops.com/" },
  { name: "A.H.C Tools", image: "ahc-tools.png", website: "https://ahctools.com/", dark: true },
  { name: "DentexMed", image: "dentexmed.png", website: "https://dentexmed.com/", dark: true },
];

const Partners = () => {
  const { t } = useTranslation();

  return (
    <section
      id="partners"
      className="py-16 lg:py-24 border-y border-border/50 bg-muted/10 overflow-hidden"
      aria-label={t("partners.title")}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-10 lg:mb-14 animate-fade-in">
          <p className="text-sm font-medium uppercase tracking-widest text-primary/80">
            {t("partners.eyebrow")}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-gradient">
            {t("partners.title")}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("partners.subtitle")}
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {partners.map(({ name, image, website, dark }) => (
            <a
              key={name}
              href={website}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "flex h-24 min-w-0 items-center justify-center rounded-xl border border-border px-3 sm:px-4 transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                dark ? "bg-[#14262a]" : "bg-white"
              )}
            >
              <img
                src={`/partner-logos/${image}`}
                alt={name}
                loading="lazy"
                decoding="async"
                className="h-16 w-full object-contain"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;
