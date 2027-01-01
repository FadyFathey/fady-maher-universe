import { useEffect, useLayoutEffect } from "react";
import { ArrowLeft, Calendar, Tag, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { Separator } from "@/components/ui/separator";
import { Link, useNavigate, useParams } from "react-router-dom";
import PortfolioFrame, { usePortfolioCopy } from "@/components/PortfolioFrame";
import BlogContent from "@/components/BlogContent";
import SeoHead from "@/components/SeoHead";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useTranslation } from "react-i18next";
import { blogPath } from "@/lib/slugify";

const BlogPage = () => {
  const { slug } = useParams<{ slug?: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { rtl, copy } = usePortfolioCopy();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  const { data: blogs = [], isLoading } = useQuery({
    queryKey: ["published-blogs", "blog-page", "with-display-order"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blogs")
        .select("*")
        .eq("published", true);

      if (error) throw error;

      return data.sort((a, b) => {
        if (a.display_order !== null && b.display_order !== null) {
          return a.display_order - b.display_order;
        }
        if (a.display_order !== null) return -1;
        if (b.display_order !== null) return 1;
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      });
    },
    staleTime: 30000,
  });

  const selectedPost = slug
    ? blogs.find((p) => p.slug === slug || p.id === slug)
    : null;

  useEffect(() => {
    if (slug && !isLoading && blogs.length > 0 && !selectedPost) {
      navigate("/blog", { replace: true });
    }
  }, [slug, isLoading, blogs.length, selectedPost, navigate]);

  useEffect(() => {
    if (selectedPost?.id) {
      void Promise.resolve(supabase.rpc("increment_blog_view", { blog_id: selectedPost.id })).catch(() => {});
    }
  }, [selectedPost?.id]);

  if (selectedPost) {
    return (
      <PortfolioFrame>
        <SeoHead
          title={`${selectedPost.title} | Fady Fathey Maher`}
          description={selectedPost.excerpt}
          path={blogPath(selectedPost.slug, selectedPost.id)}
          type="article"
        />
        <main className="shell work-detail blog-detail">
          <div>
            <Button variant="ghost" asChild className="mb-8 hover:bg-accent transition-colors">
              <Link to="/blog">
                <ArrowLeft className={`mr-2 h-4 w-4 ${rtl ? "rotate-180" : ""}`} />
                {t("blog.back_to_blog")}
              </Link>
            </Button>

            <article className="max-w-3xl mx-auto">
              <header className="mb-12 space-y-8">
                <div className="space-y-6">
                  <h1 className="text-4xl sm:text-5xl font-bold leading-tight tracking-tight" dir="auto">
                    {selectedPost.title}
                  </h1>
                  <p className="text-xl text-muted-foreground leading-relaxed font-light max-w-2xl">
                    {selectedPost.excerpt}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 py-6">
                  <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <time dateTime={selectedPost.created_at}>
                        {new Date(selectedPost.created_at).toLocaleDateString(
                          rtl ? "ar-EG" : "en-US",
                          { year: "numeric", month: "long", day: "numeric" }
                        )}
                      </time>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span>
                        {t("blog.min_read", {
                          count: Math.ceil(selectedPost.content?.length / 1000) || 1,
                        })}
                      </span>
                    </div>
                  </div>
                  {selectedPost.tags?.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {selectedPost.tags.slice(0, 3).map((tag: string) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          <Tag className="mr-1 h-3 w-3" />
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
                <Separator />
              </header>

              {selectedPost.image_url && (
                <div className="mb-12">
                  <div className="relative aspect-[16/9] rounded-xl overflow-hidden shadow-lg">
                    <OptimizedImage
                      src={selectedPost.image_url}
                      alt={selectedPost.title}
                      className="w-full object-cover aspect-video"
                    />
                  </div>
                </div>
              )}

              <div className="article-content" dir="auto">
                <BlogContent content={selectedPost.content} />
              </div>

              <div className="mt-16 pt-8 border-t border-border text-center space-y-4">
                <p className="text-muted-foreground">{t("blog.post_cta")}</p>
                <Button asChild size="lg">
                  <Link to="/#contact">
                    {t("blog.post_cta_btn")}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </article>
          </div>
        </main>
      </PortfolioFrame>
    );
  }

  return (
    <PortfolioFrame>
      <SeoHead
        title={`${t("blog.blog_title")} | ${copy.name}`}
        description={t("blog.blog_subtitle")}
        path="/blog"
      />
      <main className="shell work-list blog-list">
        <div>
          <div className="work-intro">
            <h1 className="text-4xl sm:text-5xl font-bold text-gradient">
              {t("blog.blog_title")}
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t("blog.blog_subtitle")}
            </p>
          </div>

          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse">
                  <CardHeader className="p-0">
                    <div className="h-48 bg-muted rounded-t-lg" />
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="h-4 bg-muted rounded mb-2" />
                    <div className="h-4 bg-muted rounded w-2/3" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : blogs.length === 0 ? (
            <div className="text-center py-16">
              <h2 className="text-2xl font-semibold mb-4">{t("blog.no_posts_title")}</h2>
              <p className="text-muted-foreground">{t("blog.no_posts_desc")}</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogs.map((post) => (
                <Link key={post.id} to={blogPath(post.slug, post.id)} className="block">
                  <Card className="group hover:shadow-lg transition-all duration-300 h-full">
                    <CardHeader className="p-0 relative">
                      {post.image_url ? (
                        <OptimizedImage
                          src={post.image_url}
                          alt={post.title}
                          className="w-full h-48 object-cover rounded-t-lg transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="h-48 bg-gradient-to-br from-primary/20 to-primary/5 rounded-t-lg flex items-center justify-center">
                          <div className="text-primary/60 text-6xl font-bold">
                            {post.title.charAt(0)}
                          </div>
                        </div>
                      )}
                    </CardHeader>
                    <CardContent className="p-6 space-y-4">
                      <h3 className="text-xl font-semibold group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-muted-foreground text-sm line-clamp-3">{post.excerpt}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}

          <div className="text-center mt-16">
            <Button asChild variant="outline">
              <Link to="/#top">
                <ArrowLeft className={`mr-2 h-4 w-4 ${rtl ? "rotate-180" : ""}`} />
                {t("projects.back_to_portfolio")}
              </Link>
            </Button>
          </div>
        </div>
      </main>
    </PortfolioFrame>
  );
};

export default BlogPage;
