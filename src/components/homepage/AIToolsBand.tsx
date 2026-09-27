import { Link } from "react-router-dom";
import { Mic, FileSearch, Sparkles, ArrowRight, Circle, AudioLines, CheckCircle2 } from "lucide-react";

const tools = [
  {
    icon: Mic,
    title: "AI Mock Interviews",
    desc: "Role-specific technical + HR rounds with instant scoring and feedback.",
    href: "/mock-interviews",
    cta: "Start an interview",
    variant: "interview",
  },
  {
    icon: FileSearch,
    title: "AI Resume Review",
    desc: "ATS score, keyword gaps and line-by-line rewrites for your target role.",
    href: "/resume-review",
    cta: "Review my resume",
    variant: "resume",
  },
  {
    icon: Sparkles,
    title: "Resume Interview",
    desc: "Personalised question bank generated from your own resume projects.",
    href: "/resume-interview-kit",
    cta: "Generate questions",
    variant: "questions",
  },
];

export const AIToolsBand = () => {
  return (
    <section className="cs-section relative overflow-hidden bg-secondary/45">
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

        <div className="grid gap-5 lg:grid-cols-3">
          {tools.map((t) => (
            <Link
              key={t.title}
              to={t.href}
              className={`ai-tool-card ai-tool-card-${t.variant} group flex min-h-[500px] flex-col p-5 sm:p-7`}
            >
              <div className="flex items-center gap-2 text-xs font-semibold uppercase text-muted-foreground">
                <t.icon className="h-4 w-4 text-primary" /> {t.title}
              </div>

              <div className="ai-tool-visual mt-7" aria-hidden="true">
                {t.variant === "interview" && (
                  <div className="flex h-full flex-col justify-between p-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">AI</span>
                    <p className="max-w-xs text-base font-semibold text-foreground">“Explain how you would detect a cycle in a linked list.”</p>
                    <div className="flex items-center gap-3 text-primary">
                      <Circle className="h-9 w-9 fill-current text-destructive" />
                      <AudioLines className="h-7 w-20" />
                    </div>
                  </div>
                )}
                {t.variant === "resume" && (
                  <div className="relative mx-auto mt-5 w-[88%] rotate-2 rounded-lg bg-background p-5 shadow-lg">
                    <div className="h-3 w-2/5 rounded-full bg-muted-foreground/55" />
                    <div className="mt-4 space-y-2">
                      <div className="h-2 w-4/5 rounded-full bg-muted" />
                      <div className="h-2 w-full rounded-full bg-muted" />
                      <div className="h-2 w-3/4 rounded-full bg-muted" />
                    </div>
                    <div className="mt-8 h-1 w-full rounded-full bg-primary" />
                    <span className="absolute -bottom-3 right-3 rounded-lg bg-foreground px-3 py-2 text-xs font-bold text-background">ATS 88</span>
                  </div>
                )}
                {t.variant === "questions" && (
                  <div className="flex h-full flex-col justify-between p-5">
                    <p className="cs-eyebrow">Based on your projects</p>
                    <p className="max-w-[12rem] text-3xl font-bold leading-tight text-foreground">6 questions to prepare next</p>
                    <div className="flex flex-wrap gap-2">
                      {['System design', 'React', 'SQL'].map((label) => (
                        <span key={label} className="rounded-lg bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">{label}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <h3 className="mt-7 text-2xl font-display font-bold text-foreground">{t.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.desc}</p>
              <span className="mt-auto pt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                {t.cta} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
