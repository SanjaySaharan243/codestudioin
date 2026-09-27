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

        <div className="grid auto-rows-[minmax(230px,auto)] gap-5 md:grid-cols-2 lg:grid-cols-4">
          {tools.map((t, index) => (
            <Link
              key={t.title}
              to={t.href}
              className={`ios-bento group flex flex-col p-6 ${index === 0 ? "md:col-span-2 lg:row-span-2 lg:min-h-[480px]" : "lg:col-span-2"}`}
            >
              <span className="ios-app-icon inline-flex h-12 w-12 text-primary">
                <t.icon className="h-5 w-5" />
              </span>
              <h3 className={`${index === 0 ? "mt-auto text-3xl" : "mt-5 text-xl"} font-display font-bold text-foreground`}>{t.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.desc}</p>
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
