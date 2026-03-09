import { Link } from "react-router-dom";
import { ArrowRight, Users, Target, BarChart3 } from "lucide-react";

const topics = [
  { label: "DSA", icon: Target },
  { label: "Aptitude", icon: BarChart3 },
  { label: "Core CS", icon: Users },
];

export const SkillAssessmentQuiz = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="relative p-8 md:p-12 rounded-3xl bg-gradient-to-br from-primary/10 via-primary/5 to-accent/10 border border-primary/20 overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl" />
            
            <div className="relative z-10 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Target className="w-4 h-4" />
                Free Assessment
              </div>
              
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
                Test Your Placement Readiness
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Quick 10-question quiz — find your weak areas in 2 minutes
              </p>
              
              {/* Topic Pills */}
              <div className="flex items-center justify-center gap-3 mb-8">
                {topics.map(t => (
                  <div key={t.label} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border text-sm font-medium text-foreground">
                    <t.icon className="w-4 h-4 text-primary" />
                    {t.label}
                  </div>
                ))}
              </div>
              
              <Link
                to="/assessment"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-lg hover:opacity-90 transition-opacity shadow-lg"
              >
                Start Free Quiz <ArrowRight className="w-5 h-5" />
              </Link>
              
              <p className="text-sm text-muted-foreground mt-6">
                <Users className="w-4 h-4 inline-block mr-1 align-text-bottom" />
                Taken by <span className="font-semibold text-foreground">8,400+</span> students — average score: <span className="font-semibold text-primary">54%</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
