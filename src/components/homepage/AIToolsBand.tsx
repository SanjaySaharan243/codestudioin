import { Link } from "@tanstack/react-router";
import { ToolAnimation } from "./ProductPreviews";
import { Mic, FileSearch, Sparkles, ArrowUpRight } from "lucide-react";

const tools = [
  {
    icon: Mic,
    title: "AI Mock Interviews",
    desc: "Role-specific technical + HR rounds with instant scoring and feedback.",
    href: "/mock-interviews",
    cta: "Start an interview",
    variant: "interview" as const,
  },
  {
    icon: FileSearch,
    title: "AI Resume Review",
    desc: "ATS score, keyword gaps and line-by-line rewrites for your target role.",
    href: "/resume-review",
    cta: "Review my resume",
    variant: "resume" as const,
  },
  {
    icon: Sparkles,
    title: "Resume Interview",
    desc: "Personalised question bank generated from your own resume projects.",
    href: "/resume-interview-kit",
    cta: "Generate questions",
    variant: "questions" as const,
  },
];

export const AIToolsBand = () => {
  return (
    <section className="cs-section launch-ai-band">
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

        <div className="launch-ai-grid">
          {tools.map((t) => (
            <Link
              key={t.title}
              to={t.href}
              className={`ai-tool-card ai-tool-card-${t.variant} group`}
            >
              <div className="ai-tool-copy">
                <span className="tool-eyebrow"><t.icon /> {t.variant === "interview" ? "SPEAK. THINK. GROW." : t.variant === "resume" ? "MAKE YOUR EXPERIENCE COUNT" : "BUILT AROUND YOUR STORY"}</span>
              <h3 className="tool-title">{t.title}</h3>
              <p className="tool-description">{t.desc}</p>
              <span className="tool-link">
                {t.cta} <ArrowUpRight />
              </span>
              </div>
              <ToolAnimation kind={t.variant} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
