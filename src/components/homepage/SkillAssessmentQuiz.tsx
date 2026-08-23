import { Link } from "react-router-dom";
import { ArrowRight, Users, Target, BarChart3 } from "lucide-react";

const topics = [
  { label: "DSA", icon: Target },
  { label: "Aptitude", icon: BarChart3 },
  { label: "Core CS", icon: Users },
];

export const SkillAssessmentQuiz = () => {
  return (
    <section className="cs-section-tight bg-background">
      <div className="cs-container">
        <div className="cs-card cs-card-accent mx-auto max-w-3xl overflow-hidden p-8 text-center md:p-12">
          <p className="cs-eyebrow">Free assessment</p>
          <h2 className="cs-h2 mt-3 text-foreground">Test Your Placement Readiness</h2>
          <p className="cs-lead mt-3">
            Quick 10-question quiz — find your weak areas in 2 minutes
          </p>

          <ul className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            {topics.map((t) => (
              <li
                key={t.label}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-medium text-foreground"
              >
                <t.icon className="h-4 w-4 text-primary" />
                {t.label}
              </li>
            ))}
          </ul>

          <Link to="/assessment" className="cs-btn cs-btn-primary cs-btn-lg mt-8">
            Start Free Quiz <ArrowRight className="h-4 w-4" />
          </Link>

          <p className="mt-5 text-sm text-muted-foreground">
            <Users className="mr-1 inline-block h-4 w-4 align-text-bottom" />
            Taken by <span className="font-semibold text-foreground">12,000+</span> students this month
          </p>
        </div>
      </div>
    </section>
  );
};
