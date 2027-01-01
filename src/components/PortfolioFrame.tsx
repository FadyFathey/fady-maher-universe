import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { landingCopy } from "@/pages/landingCopy";
import "@/pages/portfolioLanding.css";

const smoothScrollPreference = "portfolio-smooth-scroll";

export function usePortfolioCopy() {
  const { i18n } = useTranslation();
  const rtl = i18n.resolvedLanguage === "ar";
  const copy = landingCopy[rtl ? "ar" : "en"];
  const whatsapp = `https://wa.me/201070393397?text=${encodeURIComponent(copy.message)}`;
  return { i18n, rtl, copy, whatsapp };
}

export default function PortfolioFrame({ children, home = false }: { children: ReactNode; home?: boolean }) {
  const { i18n, rtl, copy, whatsapp } = usePortfolioCopy();
  const scroller = useRef<Lenis | null>(null);
  const { pathname, hash } = useLocation();
  const [smoothScrollEnabled, setSmoothScrollEnabled] = useState(() => {
    try {
      return localStorage.getItem(smoothScrollPreference) === "on";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.065,
      smoothKeyboard: true,
      syncTouch: false,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
      respectReducedMotion: !smoothScrollEnabled,
      virtualScroll: ({ event }) =>
        event.type !== "wheel" || smoothScrollEnabled || !reducedMotion.matches,
      prevent: element => Boolean(element.closest("textarea, select, pre, [contenteditable]")),
    });
    scroller.current = lenis;
    return () => {
      lenis.destroy();
      scroller.current = null;
    };
  }, [smoothScrollEnabled]);

  useEffect(() => {
    scroller.current?.reset();
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) scroller.current?.scrollTo(target);
  }, [pathname, hash]);

  function toggleSmoothScroll() {
    const enabled = !smoothScrollEnabled;
    setSmoothScrollEnabled(enabled);
    try {
      localStorage.setItem(smoothScrollPreference, enabled ? "on" : "off");
    } catch {
      // The control still works for the current page.
    }
  }

  return (
    <div className="portfolio-landing" id="top" dir={rtl ? "rtl" : "ltr"}>
      <header className="header">
        <div className="shell bar">
          <Link className="brand" to="/#top">{copy.name}<small>{copy.brand}</small></Link>
          <nav className="nav" aria-label={copy.nav}>
            <Link className="nav-section" to={home ? "/#brand-launches" : "/projects"}>{copy.work}</Link>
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
        <div className="footer-links">
          <Link to="/projects">{copy.all} ↗</Link>
          <Link to="/blog">{copy.blog}</Link>
          <button className="smooth-scroll-toggle" type="button" aria-pressed={smoothScrollEnabled} onClick={toggleSmoothScroll}>
            {copy.smoothScroll}
          </button>
        </div>
      </footer>
    </div>
  );
}
