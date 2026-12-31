import React, { useLayoutEffect } from "react";
import { ArrowLeft, ExternalLink, Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { Link, useParams } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SeoHead from "@/components/SeoHead";
import CaseStudySections from "@/components/CaseStudySections";
import { useTranslation } from "react-i18next";
import type { TFunction } from "i18next";
import { projectPath } from "@/lib/slugify";
import { visibleProjects } from "@/data/portfolioProjects";
import {
  findProjectBySlug,
  normalizeProject,
  type ProjectRecord,
} from "@/lib/projects";

const ProjectsPage = () => {
  const { slug } = useParams<{ slug?: string }>();
  const { t, i18n } = useTranslation();
  const selectedProject = findProjectBySlug(visibleProjects, slug);

  if (slug && !selectedProject) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="pt-20 text-center py-20 px-4">
          <h1 className="text-2xl font-bold mb-4">{t("projects.not_found")}</h1>
          <Button asChild>
            <Link to="/projects">{t("projects.back_to_projects")}</Link>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  if (selectedProject) {
    return (
      <ProjectDetailView project={selectedProject} t={t} i18n={i18n} />
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title="Case Studies & Projects | Fady Fathey Maher"
        description={t("projects.featured_subtitle")}
        path="/projects"
      />
      <Navigation />
      <main className="pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center space-y-4 mb-16">
            <h1 className="text-4xl sm:text-5xl font-bold text-gradient">
              {t("projects.case_studies_title")}
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t("projects.case_studies_subtitle")}
            </p>
          </div>

          {visibleProjects.length === 0 ? (
            <div className="text-center py-16">
              <h2 className="text-2xl font-semibold mb-4">{t("projects.no_projects")}</h2>
              <p className="text-muted-foreground">{t("projects.no_projects_desc")}</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {visibleProjects.map((project) => (
                <Link
                  key={project.id}
                  to={projectPath(project.slug, project.id)}
                  className="block"
                >
                  <Card className="group hover:shadow-lg transition-all duration-300 h-full">
                    <CardHeader className="p-0">
                      {project.image_url ? (
                        <div className="relative overflow-hidden rounded-t-lg">
                          <OptimizedImage
                            src={project.image_url}
                            alt={project.title}
                            className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                            fallbackContent={
                              <div className="h-48 bg-gradient-to-br from-primary/20 to-primary/5 rounded-t-lg flex items-center justify-center">
                                <div className="text-primary/60 text-6xl font-bold">
                                  {project.title.charAt(0)}
                                </div>
                              </div>
                            }
                          />
                        </div>
                      ) : (
                        <div className="h-48 bg-gradient-to-br from-primary/20 to-primary/5 rounded-t-lg flex items-center justify-center">
                          <div className="text-primary/60 text-6xl font-bold">
                            {project.title.charAt(0)}
                          </div>
                        </div>
                      )}
                    </CardHeader>
                    <CardContent className="p-6 space-y-4">
                      <h3 className="text-xl font-semibold group-hover:text-primary transition-colors duration-200 line-clamp-2">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                        {project.description}
                      </p>
                      {project.results && (
                        <p className="text-sm font-medium text-primary line-clamp-2">
                          {project.results}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}

          <div className="text-center mt-16">
            <Button asChild variant="outline">
              <Link to="/">
                <ArrowLeft className={`mr-2 h-4 w-4 ${i18n.language === "ar" ? "rotate-180" : ""}`} />
                {t("projects.back_to_portfolio")}
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

function ProjectDetailView({
  project,
  t,
  i18n,
}: {
  project: ProjectRecord;
  t: TFunction;
  i18n: { language: string };
}) {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [project.id]);

  const safeProject = normalizeProject(project as unknown as Record<string, unknown>);
  const techStack = safeProject.tech_stack;

  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title={`${safeProject.title} | Case Study | Fady Fathey Maher`}
        description={safeProject.description || safeProject.title}
        path={projectPath(safeProject.slug, safeProject.id)}
      />
      <Navigation />
      <main className="pt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Button variant="ghost" asChild className="mb-8 hover:bg-accent">
            <Link to="/projects">
              <ArrowLeft className={`mr-2 h-4 w-4 ${i18n.language === "ar" ? "rotate-180" : ""}`} />
              {t("projects.back_to_projects")}
            </Link>
          </Button>

          <div className="space-y-8">
            {safeProject.image_url && (
              <div className="relative aspect-video rounded-lg overflow-hidden">
                <OptimizedImage
                  src={safeProject.image_url}
                  alt={safeProject.title}
                  className="w-full h-full object-cover"
                  fallbackContent={
                    <span className="text-muted-foreground">
                      {t("projects.image_unavailable")}
                    </span>
                  }
                />
              </div>
            )}

            <header className="space-y-4">
              <h1 className="text-4xl font-bold text-gradient">{safeProject.title}</h1>
              {safeProject.created_at && (
                <div className="flex items-center text-sm text-muted-foreground">
                  <Calendar className="mr-1 h-4 w-4" />
                  {new Date(safeProject.created_at).toLocaleDateString(
                    i18n.language === "ar" ? "ar-EG" : "en-US",
                    { year: "numeric", month: "long" }
                  )}
                </div>
              )}
              {safeProject.live_demo_link && (
                <div>
                  <Button size="lg" asChild>
                    <a
                      href={safeProject.live_demo_link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      {t("projects.live_demo")}
                    </a>
                  </Button>
                </div>
              )}
            </header>

            <CaseStudySections project={safeProject} />

            {safeProject.description && (
              <div className="prose prose-lg max-w-none dark:prose-invert">
                <h2 className="text-foreground">{t("projects.about_project")}</h2>
                <p className="leading-relaxed text-muted-foreground">
                  {safeProject.description}
                </p>
              </div>
            )}

            {techStack.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-lg font-semibold text-muted-foreground">
                  {t("projects.tech_used")}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {techStack.map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-sm">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-4 border-t">
              <Button asChild size="lg">
                <Link to="/#contact">
                  {t("projects.similar_cta")}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default ProjectsPage;
