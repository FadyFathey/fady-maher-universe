import { useEffect, useRef, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { landingCopy } from "@/pages/landingCopy";
import "@/pages/portfolioLanding.css";

export function usePortfolioCopy() {
  const { i18n } = useTranslation();
  const rtl = i18n.resolvedLanguage === "ar";
  const copy = landingCopy[rtl ? "ar" : "en"];
  const whatsapp = `https://wa.me/201070393397?text=${encodeURIComponent(copy.message)}`;
  return { i18n, rtl, copy, whatsapp };
}

export default function PortfolioFrame({ children, home = false }: { children: ReactNode; home?: boolean }) {
  const { i18n, rtl, copy, whatsapp } = usePortfolioCopy();
  const frame = useRef<HTMLDivElement>(null);
  const scroller = useRef<Lenis | null>(null);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!frame.current) return;

    const localPreview = ["127.0.0.1", "localhost", "[::1]"].includes(window.location.hostname);
    const lenis = new Lenis({
      eventsTarget: frame.current,
      autoRaf: true,
      lerp: 0.085,
      syncTouch: false,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
      respectReducedMotion: !localPreview,
      prevent: element => Boolean(element.closest("textarea, select, pre, [contenteditable]")),
    });
    scroller.current = lenis;
    return () => {
      lenis.destroy();
      scroller.current = null;
    };
  }, []);

  useEffect(() => {
    scroller.current?.reset();
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) scroller.current?.scrollTo(target);
  }, [pathname, hash]);

  return (
    <div ref={frame} className="portfolio-landing" id="top" dir={rtl ? "rtl" : "ltr"}>
      <header className="header">
        <div className="shell bar">
          <Link className="brand" to="/#top">{copy.name}<small>{copy.brand}</small></Link>
          <nav className="nav" aria-label={copy.nav}>
            <Link className="nav-section" to={home ? "/#projects" : "/projects"}>{copy.work}</Link>
            <Link className="nav-section" to="/#services">{copy.services}</Link>
            <a className="button secondary nav-contact" href={whatsapp} target="_blank" rel="noopener noreferrer">{copy.contact} ↗</a>
            <button className="button secondary lang-button" type="button" lang={rtl ? "en" : "ar"} onClick={() => void i18n.changeLanguage(rtl ? "en" : "ar")}>
              {rtl ? "English" : "العربية"}
            </button>
          </nav>
        </div>
      </header>
      {children}
      <footer className="shell">
        <span>{copy.footer}</span>
        <div className="footer-links"><Link to="/projects">{copy.all} ↗</Link><Link to="/blog">{copy.blog}</Link></div>
      </footer>
    </div>
  );
}
