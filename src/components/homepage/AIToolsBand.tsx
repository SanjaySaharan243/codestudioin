import { Link } from "react-router-dom";
import { Mic, FileSearch, Sparkles, ArrowRight } from "lucide-react";

const tools = [
  {
    icon: Mic,
    title: "AI Mock Interviews",
    desc: "Role-specific technical + HR rounds with instant scoring and feedback.",
    href: "/mock-interviews",
    cta: "Start an interview",
  },
  {
    icon: FileSearch,
    title: "AI Resume Review",
    desc: "ATS score, keyword gaps and line-by-line rewrites for your target role.",
    href: "/resume-review",
    cta: "Review my resume",
  },
  {
    icon: Sparkles,
    title: "Resume Interview",
    desc: "Personalised question bank generated from your own resume projects.",
    href: "/resume-interview-kit",
    cta: "Generate questions",
  },
];

export const AIToolsBand = () => {
  return (
    <section className="cs-section relative overflow-hidden bg-secondary/30">
      <div className="cs-container relative">
        <div className="cs-header-block mx-auto text-center">
          <p className="cs-eyebrow">AI Studio</p>
          <h2 className="cs-h2 mt-3 text-foreground">
            Practice with an <span className="gradient-text-neon">AI interviewer</span>
          </h2>
          <p className="cs-lead mt-3">
            Three tools that turn preparation into measurable feedback — not guesswork.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {tools.map((t) => (
            <Link
              key={t.title}
              to={t.href}
              className="cs-card cs-card-interactive cs-card-flush group flex flex-col"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <t.icon className="h-5 w-5" />
              </span>
              <h3 className="cs-h3 mt-4 text-foreground">{t.title}</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{t.desc}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                {t.cta} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
