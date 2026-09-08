import { Link } from "react-router-dom";
import { BookOpen, CheckCircle2, HelpCircle, Lock, Sparkles, Target } from "lucide-react";
import { getCourseSeoContent } from "@/data/courseSeoContent";
import { JsonLd } from "@/components/JsonLd";

interface CourseSeoContentProps {
  /** Course id (premium) or route slug (free revision courses). */
  id?: string;
  courseTitle: string;
  /** Module titles used for the "What you'll learn" list. */
  moduleTitles: string[];
  tier: "premium" | "free";
}

/**
 * Readable, indexable body copy for a course page: topical text, a plain-text
 * topic list, free-vs-premium comparison, FAQs (with FAQPage schema) and
 * internal links to related courses.
 */
export function CourseSeoContentSection({ id, courseTitle, moduleTitles, tier }: CourseSeoContentProps) {
  const content = getCourseSeoContent(id);
  if (!content) return null;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const freeIncludes =
    tier === "free"
      ? [
          "Every module on this page — open, no sign-up needed",
          "Key points, comparison tables and quick-revision notes",
          "MCQs and practice drills after each module",
          "Progress tracking saved in your browser",
        ]
      : [
          "This full module-wise syllabus and topic list",
          "The free revision course for this subject",
          "Free core CS question bank and roadmaps",
          "Aptitude and DSA practice sheets",
        ];

  const premiumIncludes =
    tier === "free"
      ? [
          "Module-wise deep-dive course with worked examples",
          "Quizzes and interview question sets per module",
          "All 14 premium placement courses, lifetime access",
          "Company-specific preparation tracks",
        ]
      : [
          "Full lesson content for every module listed above",
          "Module quizzes and interview question sets",
          "Worked examples, numericals and revision drills",
          "All 14 premium placement courses, lifetime access",
        ];

  return (
    <section className="py-14 border-t border-border">
      <JsonLd data={faqSchema} />
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-display font-bold mb-5">{content.heading}</h2>

        <div className="space-y-4">
          {content.intro.map((p, i) => (
            <p key={i} className="text-[15px] leading-relaxed text-muted-foreground">
              {p}
            </p>
          ))}
        </div>

        {/* What you'll learn — real text, not just a counter */}
        {moduleTitles.length > 0 && (
          <div className="mt-10">
            <h3 className="text-xl font-display font-bold mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" aria-hidden="true" />
              What you&apos;ll learn in {courseTitle}
            </h3>
            <ul className="grid sm:grid-cols-2 gap-2.5">
              {moduleTitles.map((t, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-foreground/85">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-500" aria-hidden="true" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Why this matters for placements */}
        <div className="mt-10 rounded-2xl border border-border bg-card/60 p-6">
          <h3 className="text-xl font-display font-bold mb-3 flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" aria-hidden="true" />
            Why {courseTitle} matters for placements
          </h3>
          <p className="text-[15px] leading-relaxed text-muted-foreground">{content.whyItMatters}</p>
        </div>

        {/* Free vs Premium */}
        <div className="mt-10">
          <h3 className="text-xl font-display font-bold mb-4">Free vs Premium — what&apos;s included</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-border bg-card/60 p-5">
              <p className="text-sm font-semibold mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-500" aria-hidden="true" /> Free
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {freeIncludes.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-500" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-purple-500/40 bg-card/60 p-5">
              <p className="text-sm font-semibold mb-3 flex items-center gap-2">
                <Lock className="w-4 h-4 text-purple-400" aria-hidden="true" /> Premium
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {premiumIncludes.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-purple-400" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="mt-10">
          <h3 className="text-xl font-display font-bold mb-4 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-primary" aria-hidden="true" />
            Frequently asked questions
          </h3>
          <div className="space-y-3">
            {content.faqs.map((f) => (
              <details key={f.q} className="group rounded-xl border border-border bg-card/60 p-4">
                <summary className="cursor-pointer list-none font-semibold text-sm text-foreground marker:hidden">
                  {f.q}
                </summary>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>

        {/* Internal links */}
        {content.related.length > 0 && (
          <div className="mt-10 rounded-2xl border border-border bg-secondary/30 p-5">
            <p className="text-sm font-semibold mb-3">Also revise</p>
            <div className="flex flex-wrap gap-2">
              {content.related.map((r) => (
                <Link
                  key={r.to}
                  to={r.to}
                  className="text-sm px-3 py-1.5 rounded-full border border-border bg-background/70 hover:border-primary hover:text-primary transition-colors"
                >
                  {r.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default CourseSeoContentSection;
