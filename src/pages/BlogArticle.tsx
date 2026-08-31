import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { ArrowLeft, Calendar, Clock, Share2, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { blogPosts, getBlogPostBySlug, type BlogPost } from "@/data/blogPosts";
import { getSeoSpec } from "@/data/seoMeta";

const CATEGORY_GRADIENTS: Record<string, string> = {
  "DSA": "from-blue-500 via-indigo-500 to-purple-600",
  "Interview Prep": "from-emerald-500 via-teal-500 to-cyan-600",
  "Career": "from-orange-500 via-pink-500 to-rose-600",
  "System Design": "from-fuchsia-500 via-purple-500 to-indigo-600",
  "Machine Learning": "from-amber-500 via-orange-500 to-red-500",
  "Web Development": "from-sky-500 via-blue-500 to-indigo-600",
  "Core CS": "from-slate-600 via-slate-700 to-slate-900",
  "Projects": "from-green-500 via-emerald-500 to-teal-600",
};

export default function BlogArticle() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<any>(null);
  const [related, setRelated] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isStatic, setIsStatic] = useState(false);

  useEffect(() => {
    if (!slug) return;
    // Try static blog posts first
    const staticPost = getBlogPostBySlug(slug);
    if (staticPost && staticPost.content) {
      setPost(staticPost);
      setIsStatic(true);
      setRelated(
        blogPosts
          .filter((p) => p.category === staticPost.category && p.slug !== staticPost.slug)
          .slice(0, 3)
      );
      setLoading(false);
      return;
    }
    fetchPost();
  }, [slug]);

  const fetchPost = async () => {
    const { data, error } = await supabase
      .from("blog_posts")
      .select("*")
      .eq("slug", slug)
      .eq("is_published", true)
      .single();
    
    if (data) {
      setPost(data);
      supabase.from("blog_posts").update({ view_count: (data.view_count || 0) + 1 }).eq("id", data.id).then(() => {});
      const { data: rel } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("is_published", true)
        .eq("category", data.category ?? "")
        .neq("id", data.id)
        .limit(3);
      if (rel) setRelated(rel);
    }
    setLoading(false);
  };

  const shareUrl = typeof window !== "undefined" ? window.location.href : "";

  if (loading) return (
    <div className="min-h-screen bg-background"><Navbar />
      <div className="flex items-center justify-center py-32"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
      <Footer /></div>
  );

  if (!post) return (
    <div className="min-h-screen bg-background"><Navbar />
      <div className="max-w-3xl mx-auto px-4 py-32 text-center">
        <h1 className="text-3xl font-bold text-foreground mb-4">Article Not Found</h1>
        <Link to="/blog" className="text-primary hover:underline">← Back to Blog</Link>
      </div><Footer /></div>
  );

  // Titles/descriptions from the published SEO spec take priority over the
  // editorial headline, which is often longer than the SERP limit.
  const spec = getSeoSpec(`/blog/${post.slug}`);
  const seoTitle = spec ? `${spec.title} | CodeStudio` : `${post.title} — CodeStudio`;
  const seoDescription = spec?.description || post.metaDescription || post.excerpt;

  const headings = (post.content || "").match(/<h2[^>]*>(.*?)<\/h2>/gi)?.map((h: string) => {
    const text = h.replace(/<[^>]+>/g, "");
    const id = text.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    return { text, id };
  }) || [];

  const contentWithIds = (post.content || "").replace(/<h2([^>]*)>(.*?)<\/h2>/gi, (_: any, attrs: string, text: string) => {
    const id = text.replace(/<[^>]+>/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
    return `<h2${attrs} id="${id}">${text}</h2>`;
  });

  // Extract first paragraph as quick answer
  const firstPMatch = (post.content || "").match(/<p[^>]*>(.*?)<\/p>/i);
  const quickAnswer = firstPMatch ? firstPMatch[1].replace(/<[^>]+>/g, "") : "";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <article className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4">
          {/* Breadcrumb */}
          <nav className="mb-6 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary">Home</Link> {" > "}
            <Link to="/blog" className="hover:text-primary">Blog</Link> {" > "}
            {post.category && <><span className="hover:text-primary">{post.category}</span> {" > "}</>}
            <span className="text-foreground">{post.title}</span>
          </nav>

          <div className="flex gap-8">
            {/* Table of Contents - Desktop */}
            {headings.length > 0 && (
              <aside className="hidden lg:block w-64 flex-shrink-0">
                <div className="sticky top-24 p-4 rounded-xl bg-card border border-border">
                  <h4 className="font-bold text-foreground mb-3 text-sm">Table of Contents</h4>
                  <ul className="space-y-2">
                    {headings.map((h: any) => (
                      <li key={h.id}>
                        <a href={`#${h.id}`} className="text-xs text-muted-foreground hover:text-primary transition-colors line-clamp-2">{h.text}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            )}

            {/* Main Content */}
            <div className="flex-1 max-w-3xl">
              {isStatic && (
                <Helmet>
                  <title>{seoTitle}</title>
                  <meta name="description" content={seoDescription} />
                  <link rel="canonical" href={`https://codestudio.pro/blog/${post.slug}`} />
                  <meta property="og:title" content={seoTitle} />
                  <meta property="og:description" content={seoDescription} />
                  <meta property="og:type" content="article" />
                  <meta property="og:url" content={`https://codestudio.pro/blog/${post.slug}`} />
                  <meta name="twitter:card" content="summary_large_image" />
                  <meta name="twitter:title" content={seoTitle} />
                  <meta name="twitter:description" content={seoDescription} />
                </Helmet>
              )}

              {/* Gradient Banner (static posts) */}
              {isStatic && (
                <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${CATEGORY_GRADIENTS[post.category] || "from-primary via-blue-500 to-indigo-600"} p-8 md:p-12 mb-8 shadow-xl`}>
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
                  <div className="relative">
                    <Badge className="mb-4 bg-white/20 text-white border-white/30 hover:bg-white/30">{post.category}</Badge>
                    <h1 className="text-3xl md:text-5xl font-display font-bold text-white mb-4 leading-tight drop-shadow">
                      {post.title}
                    </h1>
                    <div className="flex flex-wrap items-center gap-4 text-white/90 text-sm">
                      <span className="flex items-center gap-2">
                        <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold text-xs">CS</span>
                        {post.author?.name || "CodeStudio Team"}
                      </span>
                      <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{new Date(post.publishedAt).toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" })}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{post.readTime}</span>
                    </div>
                  </div>
                </div>
              )}

              {!isStatic && (
                <>
                  <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">{post.title}</h1>
                  <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-muted-foreground">
                    {post.category && <Badge variant="outline">{post.category}</Badge>}
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.read_time_minutes} min read</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      Last Updated: {new Date(post.updated_at || post.published_at).toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" })}
                    </span>
                  </div>
                </>
              )}

              {/* Share */}
              <div className="flex items-center gap-3 mb-8">
                <span className="text-xs text-muted-foreground flex items-center gap-1"><Share2 className="w-3 h-3" />Share:</span>
                <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline">LinkedIn</a>
                <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline">Twitter/X</a>
                <a href={`https://wa.me/?text=${encodeURIComponent(post.title + " " + shareUrl)}`} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline">WhatsApp</a>
              </div>

              {/* Quick Answer (dynamic posts only) */}
              {!isStatic && quickAnswer && (
                <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 mb-8">
                  <p className="text-sm font-medium text-foreground"><strong>Quick Answer:</strong> {quickAnswer}</p>
                </div>
              )}

              {/* Article Content */}
              {isStatic ? (
                <div className="prose prose-lg dark:prose-invert max-w-none mb-12 prose-table:block prose-table:overflow-x-auto">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
                </div>
              ) : (
                <div className="prose prose-lg dark:prose-invert max-w-none mb-12" dangerouslySetInnerHTML={{ __html: contentWithIds }} />
              )}

              {/* Read Next (static posts) */}
              {isStatic && post.readNextSlug && (() => {
                const next = getBlogPostBySlug(post.readNextSlug);
                if (!next) return null;
                return (
                  <Link to={`/blog/${next.slug}`} className="block p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all mb-12 group">
                    <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Read next</p>
                    <h4 className="font-display font-bold text-foreground text-lg group-hover:text-primary transition-colors">{next.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{next.excerpt}</p>
                  </Link>
                );
              })()}

              {/* CTA */}
              <div className="p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-blue-600/10 border border-primary/20 text-center mb-12">
                <h3 className="text-xl font-bold text-foreground mb-3">Ready to start your placement prep?</h3>
                <p className="text-muted-foreground mb-4">Get free DSA resources at CodeStudio.pro</p>
                <Link to="/" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-bold hover:opacity-90 transition-all">
                  Start Learning Free →
                </Link>
              </div>

              {/* Related Articles */}
              {related.length > 0 && (
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-4">Related Articles</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {related.map((r) => (
                      <Link key={r.id} to={`/blog/${r.slug}`} className="p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-all">
                        <Badge variant="outline" className="mb-2">{r.category}</Badge>
                        <h4 className="font-bold text-foreground text-sm line-clamp-2">{r.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{r.readTime || `${r.read_time_minutes} min read`}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </article>
      <Footer />

      {/* JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: post.title,
        description: post.metaDescription || post.excerpt || undefined,
        mainEntityOfPage: `https://codestudio.pro/blog/${post.slug}`,
        datePublished: post.publishedAt || post.published_at,
        dateModified: post.updated_at || post.publishedAt || post.published_at,
        author: { "@type": "Organization", name: "CodeStudio" },
        publisher: { "@type": "Organization", name: "CodeStudio.pro" },
      })}} />
      {Array.isArray(post.faqs) && post.faqs.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faqs.map((f: { q: string; a: string }) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        })}} />
      )}
    </div>
  );
}
