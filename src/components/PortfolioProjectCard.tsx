import { useState, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { projectCases, projectCategories } from "@/data/projectCopy";
import { projectScrollPreviews } from "@/data/projectScrollPreviews";
import { formatBrandSales } from "@/data/brandLaunches";
import { projectPath } from "@/lib/slugify";
import type { ProjectRecord } from "@/lib/projects";

type ScrollPreview = { src: string; seconds: number };

function ScrollingPreview({ preview, still }: { preview: ScrollPreview; still: string }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <picture className="work-image-scroll" aria-hidden="true"
      style={{ "--preview-duration": `${preview.seconds}s` } as CSSProperties}>
      <source media="(any-hover: hover) and (any-pointer: fine)" srcSet={preview.src} />
      <img src={still} alt="" loading="lazy" decoding="async" draggable={false}
        data-ready={loaded}
        onLoad={event => setLoaded(event.currentTarget.currentSrc.endsWith(preview.src))} />
    </picture>
  );
}

export function ProjectImage({ project, alt = "", fallback, eager = false, preview }: {
  project: ProjectRecord;
  alt?: string;
  fallback: string;
  eager?: boolean;
  preview?: ScrollPreview;
}) {
  return (
    <div className="work-image">
      {project.image_url ? (
        <OptimizedImage
          key={project.image_url}
          src={project.image_url}
          alt={alt}
          className="work-image-media"
          skeletonClassName="work-image-media"
          fallbackContent={fallback}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
        />
      ) : <div className="work-image-fallback" aria-hidden="true">{project.title.slice(0, 1)}</div>}
      {preview && project.image_url && <ScrollingPreview key={preview.src} preview={preview} still={project.image_url} />}
    </div>
  );
}

export default function PortfolioProjectCard({ project, rtl }: { project: ProjectRecord; rtl: boolean }) {
  const lang = rtl ? "ar" : "en";
  const profile = projectCases[project.id];
  const detail = profile?.[lang];
  const liveLink = profile?.availability === "archived" ? null : project.live_demo_link;
  const casePath = projectPath(project.slug, project.id);
  const preview = projectScrollPreviews[project.id];
  const status = profile?.availability === "demo"
    ? (rtl ? "تجربة تفاعلية" : "Interactive demo")
    : (rtl ? "زيارة الموقع" : "Visit website");

  return (
    <article className="project work-card">
      <Link className="work-card-main" to={casePath}>
        <ProjectImage project={project} preview={preview} fallback={rtl ? "الصورة غير متاحة" : "Image unavailable"} />
        <div className="project-info">
          {profile && <p className="project-category">{projectCategories[lang][profile.category]}</p>}
          <h3><bdi>{profile?.name ?? project.title}</bdi>{detail && <> — {detail.title}</>}</h3>
          {profile?.sales && (
            <p className="brand-sales">
              <strong>{formatBrandSales(profile.sales, rtl)}</strong> {rtl ? "جنيه مبيعات" : "EGP in sales"}
            </p>
          )}
          <p>{detail?.summary ?? project.description}</p>
          <span className="link work-card-detail">{rtl ? "شوف تفاصيل التنفيذ" : "See what I built"} <span aria-hidden="true">↗</span></span>
        </div>
      </Link>
      {liveLink && (
        <a className="work-card-external" href={liveLink} target="_blank" rel="noopener noreferrer"
          aria-label={`${status} · ${profile?.name ?? project.title}`}>
          {status} <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      )}
    </article>
  );
}
