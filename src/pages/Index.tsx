import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, ClipboardList, MonitorCheck, Workflow } from "lucide-react";
import PortfolioFrame, { usePortfolioCopy } from "@/components/PortfolioFrame";
import { Link } from "react-router-dom";
import { partners } from "@/components/Partners";
import SeoHead from "@/components/SeoHead";
import PortfolioProjectCard from "@/components/PortfolioProjectCard";
import { existingProjects } from "@/data/portfolioProjects";
import { brandLaunches } from "@/data/brandLaunches";
import { projectPath } from "@/lib/slugify";
import { landingCopy } from "./landingCopy";

const reasonIcons = [Workflow, MonitorCheck, ClipboardList];

const featured = existingProjects.slice(0, 3);
const showcase = brandLaunches.slice(0, 3);

function Showcase({ copy, rtl }: { copy: typeof landingCopy.en; rtl: boolean }) {
  const [viewport, carousel] = useEmblaCarousel({ loop: true, direction: rtl ? "rtl" : "ltr" });
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!carousel) return;
    const updateSelection = () => setSelected(carousel.selectedScrollSnap());
    updateSelection();
    carousel.on("select", updateSelection).on("reInit", updateSelection);
    return () => {
      carousel.off("select", updateSelection).off("reInit", updateSelection);
    };
  }, [carousel]);

  useEffect(() => {
    if (!carousel) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      const focusIsInSlide = carousel.rootNode().contains(document.activeElement);
      if (!document.hidden && !focusIsInSlide) carousel.scrollNext(reducedMotion.matches);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [carousel, selected]);

  const Previous = rtl ? ChevronRight : ChevronLeft;
  const Next = rtl ? ChevronLeft : ChevronRight;

  return (
    <div
      className="showcase"
      role="region"
      aria-label={copy.showcase}
    >
      <p className="showcase-label">{copy.showcase}</p>
      <div className="browser" ref={viewport}>
        <div className="showcase-track">
          {showcase.map(({ project, profile }, index) => (
            <div className="showcase-slide" key={project.id} aria-hidden={selected !== index}>
              <div className="browserbar">
                <div className="dots" aria-hidden="true"><i /><i /><i /></div>
                {project.live_demo_link && profile.availability !== "archived" && (
                  <a href={project.live_demo_link} tabIndex={selected === index ? 0 : -1} target="_blank" rel="noopener noreferrer">
                    {new URL(project.live_demo_link).hostname}
                  </a>
                )}
              </div>
              <Link to={projectPath(project.slug, project.id)} tabIndex={selected === index ? 0 : -1}>
                {project.image_url && <img className="stage-img" src={project.image_url} alt={profile.name} loading={index === 0 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : "auto"} draggable={false} />}
                <div className="stage-foot">
                  <strong>{profile.name}</strong>
                  <span>{profile[rtl ? "ar" : "en"].title}</span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
      <div className="carousel-controls" role="group" aria-label={copy.select}>
        <button className="carousel-arrow" type="button" aria-label={copy.previous} onClick={() => carousel?.scrollPrev()}><Previous size={17} /></button>
        <div className="switcher">
          {showcase.map(({ project, profile }, index) => (
            <button key={project.id} type="button" aria-pressed={selected === index} onClick={() => carousel?.scrollTo(index)}>{profile.name}</button>
          ))}
        </div>
        <button className="carousel-arrow" type="button" aria-label={copy.next} onClick={() => carousel?.scrollNext()}><Next size={17} /></button>
      </div>
    </div>
  );
}

export default function Index() {
  const { rtl, copy, whatsapp } = usePortfolioCopy();

  return (
    <PortfolioFrame home>
      <SeoHead title={`${copy.name} | ${copy.brand}`} description={copy.lead} path="/" />
      <main className="shell">
        <section className="hero" aria-labelledby="hero-title">
          <div>
            <p className="eyebrow">{copy.eyebrow}</p>
            <h1 id="hero-title">{copy.title[0]}{" "}<span>{copy.title[1]}</span></h1>
            <p className="lead">{copy.lead}</p>
            <div className="actions">
              <a className="button primary" href={whatsapp} target="_blank" rel="noopener noreferrer">{copy.discuss} ↗</a>
              <Link className="button secondary" to="/#brand-launches">{copy.showWork} ↓</Link>
            </div>
            <p className="hero-caption">{copy.location}</p>
          </div>
          <Showcase copy={copy} rtl={rtl} />
        </section>
        <section className="section brand-launches" id="brand-launches" aria-labelledby="brand-launches-title">
          <div className="section-heading">
            <div>
              <h2 id="brand-launches-title">{copy.brandLaunches}</h2>
              <p className="section-copy">{copy.brandLaunchesLead}</p>
            </div>
          </div>
          <div className="client-row brand-launch-logos">
            {brandLaunches.map(({ project, logo, logoOnDark }) => (
              <Link key={project.id} className={logoOnDark ? "logo-contrast" : undefined} to={projectPath(project.slug, project.id)}>
                <img src={`/brand-work/${logo}`} alt={project.title} loading="lazy" />
              </Link>
            ))}
          </div>
          <div className="work-grid brand-launch-grid">
            {brandLaunches.map(({ project }) => <PortfolioProjectCard key={project.id} project={project} rtl={rtl} />)}
          </div>
        </section>
        <section className="clients" id="partners" aria-label={copy.partners}>
          <p>{copy.partners}</p>
          <div className="client-row">
            {partners.map(({ name, image, website, dark }) => (
              <a key={name} className={dark ? "logo-contrast" : undefined} href={website} target="_blank" rel="noopener noreferrer">
                <img src={`/partner-logos/${image}`} alt={name} loading="lazy" />
              </a>
            ))}
          </div>
        </section>
        <section className="section" id="projects" aria-labelledby="work-title">
          <div className="section-heading">
            <div><h2 id="work-title">{copy.projects}</h2><p className="section-copy">{copy.projectsLead}</p></div>
            <Link className="link" to="/projects">{copy.all} ↗</Link>
          </div>
          <div className="work-grid">
            {featured.map(project => <PortfolioProjectCard key={project.id} project={project} rtl={rtl} />)}
          </div>
        </section>
        <section id="why-work-with-me" className="why-work" aria-labelledby="why-work-title">
          <h2 id="why-work-title">{copy.whyTitle}</h2>
          <ul className="why-reasons">
            {copy.reasons.map(({ title, text }, index) => {
              const Icon = reasonIcons[index];
              return (
                <li key={title}>
                  <Icon className="why-icon" size={21} strokeWidth={1.75} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              );
            })}
          </ul>
        </section>
        <section className="section" id="services" aria-labelledby="services-title">
          <div className="section-heading"><h2 id="services-title">{copy.servicesTitle}</h2></div>
          <div className="service-grid">
            {copy.offers.map(({ title, description, category }) => (
              <article className="service" key={title}>
                <div className="service-mark" />
                <h3>{title}</h3>
                <p>{description}</p>
                <Link className="link service-example" to={`/projects?type=${category}`}>{copy.seeExamples} ↗</Link>
              </article>
            ))}
          </div>
        </section>
        <section className="split" id="about" aria-labelledby="process-title">
          <div>
            <h2 id="process-title">{copy.process}</h2>
            <ol className="steps">
              {copy.steps.map(([title, description], index) => (
                <li className="step" key={title}><h3>{new Intl.NumberFormat(rtl ? "ar-EG" : "en").format(index + 1)}. {title}</h3><p>{description}</p></li>
              ))}
            </ol>
          </div>
          <div className="faq">
            <h2>{copy.faq}</h2>
            {copy.questions.map(([question, answer]) => (
              <details key={question}><summary>{question}</summary><p>{answer}</p></details>
            ))}
          </div>
        </section>
        <section className="conversation" id="contact" aria-labelledby="contact-title">
          <div><h2 id="contact-title">{copy.projectIdea}</h2><p>{copy.prompt}</p></div>
          <a className="button" href={whatsapp} target="_blank" rel="noopener noreferrer">{copy.whatsapp} ↗</a>
        </section>
      </main>
    </PortfolioFrame>
  );
}
