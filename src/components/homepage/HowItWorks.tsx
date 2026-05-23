import { Target, Calendar, Terminal, Briefcase } from "lucide-react";
import { Link } from "react-router-dom";

const steps = [
  {
    icon: Target,
    name: "Assess",
    title: "Find your gaps",
    desc: "Take the free 10-min assessment. See exactly where you stand on DSA, aptitude, and CS theory.",
    cta: "Start assessment →",
    href: "/assessment",
  },
  {
    icon: Calendar,
    name: "Plan",
    title: "Get your roadmap",
    desc: "Based on your placement timeline and target companies, get a week-by-week study plan.",
    cta: "View roadmaps →",
    href: "/roadmaps",
  },
  {
    icon: Terminal,
    name: "Practice",
    title: "Practice with AI",
    desc: "Mock interviews, resume review, company Q-banks — everything in one platform.",
    cta: "Try AI tools →",
    href: "/mock-interviews",
  },
  {
    icon: Briefcase,
    name: "Get placed",
    title: "Crack the interview",
    desc: "Our students have received offers from Amazon, TCS, Microsoft, and 20+ more companies.",
    cta: "See success stories →",
    href: "/success-stories",
  },
];

export const HowItWorks = () => {
  return (
    <section className="py-20 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 reveal-3d">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-3">
            Your path from <span className="gradient-text-neon">confused to placed</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Most students waste 3 months on wrong resources. Here's the structured path.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-stretch gap-4 lg:gap-2">
          {steps.map((s, i) => (
            <div key={s.name} className="flex items-stretch flex-1 lg:flex-row flex-col">
              <Link
                to={s.href}
                className="glass-card tilt-card reveal-3d flex-1 p-6 rounded-2xl group hover:border-primary/40 transition-colors flex flex-col"
                data-delay={i}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                    {i + 1}
                  </div>
                  <s.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-bold text-xl text-foreground mb-1">{s.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 flex-1">{s.desc}</p>
                <span className="text-primary text-sm font-semibold group-hover:gap-2 transition-all">
                  {s.cta}
                </span>
              </Link>
              {i < steps.length - 1 && (
                <div className="hidden lg:flex items-center px-2">
                  <div className="step-connector" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
