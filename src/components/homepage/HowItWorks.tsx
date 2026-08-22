import { Target, Calendar, Terminal, Briefcase, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const steps = [
  {
    icon: Target,
    name: "Assess",
    title: "Find your gaps",
    desc: "Take the free 10-min assessment. See exactly where you stand on DSA, aptitude, and CS theory.",
    cta: "Start assessment",
    href: "/assessment",
  },
  {
    icon: Calendar,
    name: "Plan",
    title: "Get your roadmap",
    desc: "Based on your placement timeline and target companies, get a week-by-week study plan.",
    cta: "View roadmaps",
    href: "/roadmaps",
  },
  {
    icon: Terminal,
    name: "Practice",
    title: "Practice with AI",
    desc: "Mock interviews, resume review, company Q-banks — everything in one platform.",
    cta: "Try AI tools",
    href: "/mock-interviews",
  },
  {
    icon: Briefcase,
    name: "Get placed",
    title: "Crack the interview",
    desc: "Our students have received offers from Amazon, TCS, Microsoft, and 20+ more companies.",
    cta: "See success stories",
    href: "/success-stories",
  },
];

export const HowItWorks = () => {
  return (
    <section className="cs-section bg-background">
      <div className="cs-container">
        <div className="cs-header-block mx-auto text-center">
          <p className="cs-eyebrow">How it works</p>
          <h2 className="cs-h2 mt-3 text-foreground">
            Your path from <span className="gradient-text-neon">confused to placed</span>
          </h2>
          <p className="cs-lead mt-3">
            Most students waste 3 months on wrong resources. Here's the structured path.
          </p>
        </div>

        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.name} className="relative">
              <Link
                to={s.href}
                className="cs-card cs-card-interactive cs-card-flush group flex h-full flex-col"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-sm font-bold text-primary">
                    {i + 1}
                  </span>
                  <s.icon className="h-5 w-5 text-muted-foreground" />
                  <span className="ml-auto text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {s.name}
                  </span>
                </div>
                <h3 className="cs-h3 text-foreground">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{s.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  {s.cta}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
