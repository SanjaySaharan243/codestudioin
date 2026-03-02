import { Link } from "react-router-dom";
import { 
  Code, BookOpen, Brain, Database, Server, FileText, 
  FolderGit2, Bell, Crown, ArrowRight 
} from "lucide-react";

const premiumCards = [
  { icon: Code, title: "DSA Mastery Courses", desc: "1000+ problems with structured roadmaps", color: "text-cyan-500" },
  { icon: BookOpen, title: "Core CS Subjects", desc: "OS, DBMS, CN — interview-ready notes", color: "text-blue-500" },
  { icon: Brain, title: "Aptitude Accelerator", desc: "Reasoning, quant & verbal prep", color: "text-purple-500" },
  { icon: Database, title: "SQL + Data Engineering", desc: "Master SQL for technical rounds", color: "text-emerald-500" },
  { icon: Server, title: "System Design & LLD", desc: "Design patterns & scalable systems", color: "text-orange-500" },
  { icon: FileText, title: "Resume & Interview Kits", desc: "ATS templates + HR prep kits", color: "text-pink-500" },
  { icon: FolderGit2, title: "Projects with Code", desc: "50+ resume-ready GitHub projects", color: "text-teal-500" },
  { icon: Bell, title: "Hiring Alerts & Telegram", desc: "Daily job updates + community", color: "text-red-500" },
];

export const PremiumShowcase = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
            <Crown className="w-4 h-4" />
            Premium Access
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
            What You Unlock with <span className="gradient-text-neon">Premium</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything organized in one vault — no more hunting for resources.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {premiumCards.map((card, i) => (
            <div
              key={i}
              className="group relative p-6 rounded-2xl bg-card border border-border hover:border-primary/40 transition-all duration-300 hover:-translate-y-1"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" 
                style={{ boxShadow: "var(--shadow-neon)" }} />
              <div className={`inline-flex p-3 rounded-xl bg-secondary ${card.color} mb-4`}>
                <card.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                {card.title}
              </h3>
              <p className="text-sm text-muted-foreground">{card.desc}</p>
              <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                <Crown className="w-3 h-3" /> Premium
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-4">
            <span className="font-semibold text-primary">Premium members</span> solve 3× faster and get placed sooner.
          </p>
          <Link
            to="/premium-vault"
            className="btn-gradient-neon inline-flex items-center gap-2 px-8 py-4 rounded-xl text-lg"
          >
            Unlock Premium <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};
