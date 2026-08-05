import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Seo } from "@/components/Seo";
import { getFreeCourse } from "@/data/freeVault";
import type { PointItem, QaItem } from "@/data/vaultTypes";
import { ArrowLeft, ChevronDown, Crown, Sparkles } from "lucide-react";

const FreeVaultCourse = () => {
  const { slug = "" } = useParams();
  const course = useMemo(() => getFreeCourse(slug), [slug]);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<string | null>(null);

  if (!course) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-32 pb-20 text-center">
          <h1 className="text-2xl font-display font-bold mb-4">Course not found</h1>
          <Link to="/premium-vault" className="text-primary underline">Back to the vault</Link>
        </div>
        <Footer />
      </div>
    );
  }

  const block = course.blocks[Math.min(active, course.blocks.length - 1)];

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={`${course.title} | CodeStudio`}
        description={course.blurb}
        canonicalPath={`/vault/free/${course.slug}`}
      />
      <Navbar />

      <section className="pt-28 pb-8 border-b border-border/50">
        <div className="max-w-5xl mx-auto px-4">
          <Link to="/premium-vault" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-5">
            <ArrowLeft className="w-4 h-4" /> Premium Vault
          </Link>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
              <Sparkles className="w-3 h-3 mr-1" /> Free
            </Badge>
            <Badge variant="outline" className="text-xs">{course.category}</Badge>
          </div>
          <h1 className="text-3xl md:text-5xl font-display font-bold mb-4">{course.title}</h1>
          <p className="text-muted-foreground max-w-3xl">{course.blurb}</p>
        </div>
      </section>

      <section className="py-10">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex flex-wrap gap-2 mb-8">
            {course.blocks.map((b, i) => (
              <button
                key={b.id}
                onClick={() => setActive(i)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${
                  i === active
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card/60 text-muted-foreground border-border hover:text-foreground"
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>

          {block.kind === "markdown" && (
            <article className="prose prose-invert max-w-none prose-headings:font-display prose-pre:bg-secondary/60 prose-code:text-primary dark:prose-invert">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{block.markdown || ""}</ReactMarkdown>
            </article>
          )}

          {block.kind === "qa" && (
            <div className="space-y-3">
              {(block.items as QaItem[]).map((q, i) => (
                <div key={q.id} className="rounded-xl border border-border/60 bg-card/60 overflow-hidden">
                  <button
                    className="w-full flex items-start justify-between gap-4 text-left px-5 py-4"
                    onClick={() => setOpen(open === q.id ? null : q.id)}
                  >
                    <span className="font-semibold text-foreground">
                      <span className="text-primary mr-2">Q{i + 1}.</span>
                      {q.question}
                    </span>
                    <ChevronDown className={`w-4 h-4 shrink-0 mt-1 transition-transform ${open === q.id ? "rotate-180" : ""}`} />
                  </button>
                  {open === q.id && (
                    <div className="px-5 pb-5 prose prose-invert max-w-none text-sm">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{q.answer}</ReactMarkdown>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {block.kind === "points" && (
            <div className="grid gap-4 md:grid-cols-2">
              {(block.items as PointItem[]).map((p) => (
                <div key={p.id} className="rounded-xl border border-border/60 bg-card/60 p-5 prose prose-invert max-w-none text-sm">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{p.point}</ReactMarkdown>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-14 border-t border-border/50 bg-secondary/20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <Crown className="w-10 h-10 text-yellow-400 mx-auto mb-4" />
          <h2 className="text-2xl md:text-3xl font-display font-bold mb-3">Want the full placement vault?</h2>
          <p className="text-muted-foreground mb-6">
            17 premium courses, AI tools and company-wise sheets — one-time ₹999 Pro Lifetime.
          </p>
          <Link to="/premium-vault" className="btn-neon neon-glow inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold">
            Explore Premium Vault
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FreeVaultCourse;
