import { useLayoutEffect } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import PortfolioFrame, { usePortfolioCopy } from "@/components/PortfolioFrame";
import PortfolioProjectCard, { ProjectImage } from "@/components/PortfolioProjectCard";
import SeoHead from "@/components/SeoHead";
import CaseStudySections from "@/components/CaseStudySections";
import { projectPath } from "@/lib/slugify";
import { visibleProjects } from "@/data/portfolioProjects";
import { projectCases, projectCategories, type ProjectCategory } from "@/data/projectCopy";
import { formatBrandSales } from "@/data/brandLaunches";
import { findProjectBySlug } from "@/lib/projects";
import "./portfolioProjects.css";

export default function ProjectsPage() {
  const { slug } = useParams<{ slug?: string }>();
  const [search] = useSearchParams();
  const { t } = useTranslation();
  const { rtl, copy } = usePortfolioCopy();
  const lang = rtl ? "ar" : "en";
  const project = findProjectBySlug(visibleProjects, slug);
  const categories = projectCategories[lang];
  const filterTypes = (Object.keys(categories) as ProjectCategory[]).filter(type =>
    visibleProjects.some(item => projectCases[item.id]?.category === type)
  );
  const selectedFilter = filterTypes.find(type => type === search.get("type"));
  const heading = t("projects.case_studies_title");
  const introduction = rtl
    ? "مواقع ومتاجر وأنظمة ويب. اختار نوع المشروع وشوف إيه اللي اتنفّذ فيه."
    : "Websites, stores, and web apps. Pick a project type to see what I built.";
  const arrow = rtl ? "work-arrow work-arrow-rtl" : "work-arrow";
  const imageFallback = t("projects.image_unavailable");

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  if (slug && !project) {
    return (
      <PortfolioFrame>
        <main className="shell work-list">
          <div className="work-intro">
            <h1>{t("projects.not_found")}</h1>
            <Link className="button primary" to="/projects">{t("projects.back_to_projects")}</Link>
          </div>
        </main>
      </PortfolioFrame>
    );
  }

  if (project) {
    const profile = projectCases[project.id];
    const detail = profile?.[lang];
    const name = profile?.name ?? project.title;
    const description = detail?.summary ?? project.description;
    const title = detail ? `${name} — ${detail.title}` : name;
    const liveLink = profile?.availability === "archived" ? null : project.live_demo_link;
    const visitLabel = profile?.availability === "demo"
      ? (rtl ? "افتح النسخة التجريبية" : "Open the demo")
      : t("projects.live_demo");

    return (
      <PortfolioFrame>
        <SeoHead title={`${title} | ${copy.name}`} description={description} path={projectPath(project.slug, project.id)} />
        <main className="shell work-detail portfolio-case">
          <Link className="link work-back" to="/projects"><ArrowLeft className={arrow} size={16} />{t("projects.back_to_projects")}</Link>
          <header className="case-hero">
            <div>
              {profile && (
                <p className="eyebrow">
                  {categories[profile.category]}
                  {profile.availability === "demo" && (rtl ? " · مشروع تجريبي" : " · Demo project")}
                </p>
              )}
              <h1><bdi>{name}</bdi>{detail && <span className="case-title-detail">{detail.title}</span>}</h1>
              <p className="case-lead">{description}</p>
              <div className="actions">
                {liveLink && (
                  <a className="button primary" href={liveLink} target="_blank" rel="noopener noreferrer">
                    {visitLabel}<ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
                {detail && <Link className="button secondary" to="#project-delivery">{rtl ? "تفاصيل التنفيذ" : "What I built"} ↓</Link>}
                {profile?.instagram && (
                  <a className="button secondary" href={profile.instagram} target="_blank" rel="noopener noreferrer">
                    {rtl ? "إنستجرام البراند" : "Brand Instagram"} <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
            {project.image_url && (
              <figure className="case-preview">
                <div className="case-preview-bar">
                  <i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" />
                  <figcaption>{rtl ? "لقطة من المشروع" : "Project screenshot"}</figcaption>
                </div>
                <ProjectImage project={project} alt={title} fallback={imageFallback} eager />
              </figure>
            )}
          </header>
          {detail && (
            <>
              <dl className="case-facts">
                <div><dt>{rtl ? "دوري" : "My role"}</dt><dd>{detail.role}</dd></div>
                {profile?.sales && (
                  <div>
                    <dt>{rtl ? "مبيعات المتجر" : "Store sales"}</dt>
                    <dd className="brand-sales"><strong>{formatBrandSales(profile.sales, rtl)}</strong> {rtl ? "جنيه مصري" : "EGP"}</dd>
                  </div>
                )}
                {profile?.availability === "archived" && (
                  <div><dt>{rtl ? "المعاينة" : "Preview"}</dt><dd>{rtl ? "لقطة من المشروع. الرابط الأصلي غير متاح حاليًا." : "Project screenshot. The original URL is currently unavailable."}</dd></div>
                )}
              </dl>
              <div className="case-story" id="project-delivery">
                <section>
                  <h2>{rtl ? "المشروع كان محتاج يعمل إيه؟" : "What the project needed to do"}</h2>
                  <p>{detail.purpose}</p>
                </section>
                <section>
                  <h2>{rtl ? "إيه اللي نفّذته؟" : "What I built"}</h2>
                  <ul>{detail.delivered.map(feature => <li key={feature}>{feature}</li>)}</ul>
                </section>
              </div>
            </>
          )}
          <div className="case-bottom">
            <CaseStudySections project={project} />
            {!!project.tech_stack.length && (
              <section>
                <h2>{t("projects.tech_used")}</h2>
                <ul className="work-tags">
                  {project.tech_stack.map(tech => <li key={tech} dir="auto">{tech}</li>)}
                </ul>
              </section>
            )}
            <Link className="button primary" to="/#contact">{t("projects.similar_cta")} ↗</Link>
          </div>
        </main>
      </PortfolioFrame>
    );
  }

  const projects = selectedFilter
    ? visibleProjects.filter(item => projectCases[item.id]?.category === selectedFilter)
    : visibleProjects;

  return (
    <PortfolioFrame>
      <SeoHead title={`${heading} | ${copy.name}`} description={introduction} path="/projects" />
      <main className="shell work-list">
        <header className="work-intro">
          <h1>{heading}</h1>
          <p>{introduction}</p>
        </header>
        {filterTypes.length > 0 && (
          <nav className="work-filters" aria-label={rtl ? "نوع المشروع" : "Project type"}>
            <Link to="/projects" aria-current={selectedFilter ? undefined : "true"}>{rtl ? "الكل" : "All"}</Link>
            {filterTypes.map(type => (
              <Link key={type} to={`/projects?type=${type}`} aria-current={selectedFilter === type ? "true" : undefined}>
                {categories[type]}
              </Link>
            ))}
          </nav>
        )}
        {projects.length === 0 ? (
          <div className="work-intro"><h2>{t("projects.no_projects")}</h2><p>{t("projects.no_projects_desc")}</p></div>
        ) : (
          <div className="work-grid">
            {projects.map(item => <PortfolioProjectCard key={item.id} project={item} rtl={rtl} />)}
          </div>
        )}
        <Link className="button secondary work-return" to="/#top"><ArrowLeft className={arrow} size={16} />{t("projects.back_to_portfolio")}</Link>
      </main>
    </PortfolioFrame>
  );
}
