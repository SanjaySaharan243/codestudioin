import { Link } from "react-router-dom";
import { LiveActivityFeed } from "./LiveActivityFeed";
import { TopicPills } from "./TopicPills";
import { Rocket, FolderGit2, Brain, BookOpen, Layers, Crown } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const CodeSymbol = ({ 
  symbol, 
  className, 
  delay = 0 
}: { 
  symbol: string; 
  className: string; 
  delay?: number;
}) => (
  <span 
    className={`code-symbol ${className}`}
    style={{ animationDelay: `${delay}s` }}
  >
    {symbol}
  </span>
);

const FeatureBadge = ({ 
  icon: Icon, 
  label, 
  colorClass 
}: { 
  icon: React.ElementType; 
  label: string; 
  colorClass: string;
}) => (
  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel ${colorClass} text-sm font-medium hover:scale-105 transition-transform cursor-default`}>
    <Icon className="w-4 h-4" />
    <span>{label}</span>
  </div>
);

export const HeroSection = () => {
  const { user } = useAuth();
  return (
    <section className="relative min-h-screen pt-24 pb-8 lg:pt-32 lg:pb-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary/30 to-background dark:from-[#0a0e27] dark:via-[#0f172a] dark:to-[#1e1b4b]" />
      
      {/* Animated Grid */}
      <div className="absolute inset-0 bg-grid-animated opacity-30 dark:opacity-40" />

      {/* Mesh Blobs */}
      <div className="mesh-blob mesh-1" />
      <div className="mesh-blob mesh-2" />
      <div className="mesh-blob mesh-3" />

      {/* Floating DSA topic pills */}
      {["Arrays","Trees","Graphs","DP","Recursion","Binary Search","Sorting","Hashing","Heaps","Tries","Strings","OOP","OS","DBMS","CN","SQL","React","Node.js"].map((t, i) => {
        const top = (i * 53) % 90;
        const left = (i * 71) % 92;
        const dur = 10 + (i % 6) * 3;
        const delay = (i * 1.3) % 20;
        return (
          <span key={t} className="hero-float-pill" style={{ top: `${top}%`, left: `${left}%`, animationDuration: `${dur}s`, animationDelay: `${delay}s` }}>
            {t}
          </span>
        );
      })}

      {/* Gradient Orbs */}
      <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-primary/5 dark:bg-primary/10 rounded-full blur-[150px] animate-pulse-glow" />
      <div className="absolute bottom-20 right-1/4 w-[400px] h-[400px] bg-primary/3 dark:bg-neon-green/8 rounded-full blur-[120px] animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
      
      {/* Floating Code Symbols (dark only) */}
      <div className="hidden dark:block">
        <CodeSymbol symbol="{}" className="top-[15%] left-[8%] text-primary/20" delay={0} />
        <CodeSymbol symbol="[]" className="top-[25%] right-[12%] text-neon-green/20" delay={0.5} />
        <CodeSymbol symbol="</>" className="top-[45%] left-[5%] text-neon-teal/20" delay={1} />
        <CodeSymbol symbol="()" className="bottom-[30%] right-[8%] text-primary/20" delay={1.5} />
        <CodeSymbol symbol="=>" className="top-[35%] right-[5%] text-neon-teal/20" delay={2.5} />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left Side */}
          <div className="flex-1 text-center lg:text-left">
            <div 
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-primary text-sm font-medium mb-8 animate-fade-in"
            >
              <Rocket className="w-4 h-4 text-primary" />
              Join 12,000+ Students Preparing Daily
            </div>
            
            <h1 
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-foreground leading-tight mb-6 animate-fade-in"
              style={{ animationDelay: '0.1s' }}
            >
              Crack Your Dream{" "}
              <span className="gradient-text-neon">Tech Job</span>
            </h1>
            
            <p 
              className="text-xl md:text-2xl text-foreground/80 mb-4 animate-fade-in"
              style={{ animationDelay: '0.2s' }}
            >
              All-in-one Placement Preparation Hub for B.Tech CSE Students
            </p>
            <p 
              className="text-lg text-muted-foreground mb-8 animate-fade-in"
              style={{ animationDelay: '0.25s' }}
            >
              DSA, Aptitude, Projects, Notes, Job Portals, CS Subjects, Interview Prep & more.
            </p>
            
            {/* Feature Badges */}
            <div 
              className="flex flex-wrap items-center gap-3 justify-center lg:justify-start mb-8 animate-fade-in"
              style={{ animationDelay: '0.3s' }}
            >
              <FeatureBadge icon={Rocket} label="FAANG Ready Resources" colorClass="text-primary" />
              <FeatureBadge icon={FolderGit2} label="500+ Projects" colorClass="text-neon-green" />
              <FeatureBadge icon={Brain} label="AI/ML Sheet" colorClass="text-neon-teal" />
              <FeatureBadge icon={BookOpen} label="50+ Topics" colorClass="text-primary" />
              <FeatureBadge icon={Layers} label="MERN Stack Full Course" colorClass="text-neon-green" />
              <FeatureBadge icon={Crown} label="Premium Exclusive Access" colorClass="text-amber-500 dark:text-amber-400" />
            </div>
            
            {/* CTA Buttons */}
            <div 
              className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mb-4 animate-fade-in"
              style={{ animationDelay: '0.35s' }}
            >
              <Link
                to={user ? "/dsa-practice" : "/auth"}
                className="btn-gradient-neon px-8 py-4 rounded-xl text-lg shadow-2xl w-full sm:w-auto text-center flex items-center justify-center gap-2"
              >
                Start Learning Free
                <span className="text-xl">→</span>
              </Link>
              
              <Link
                to="/roadmaps"
                className="btn-glass px-8 py-4 rounded-xl text-lg w-full sm:w-auto text-center"
              >
                Browse Roadmaps
              </Link>
            </div>

            
            {/* Trust Indicators */}
            <div 
              className="flex flex-wrap items-center gap-4 justify-center lg:justify-start text-sm text-muted-foreground animate-fade-in"
              style={{ animationDelay: '0.4s' }}
            >
              <span className="flex items-center gap-1.5">
                <span className="text-neon-green">✓</span> 100% Free Core Content
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-neon-green">✓</span> No Credit Card
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-neon-green">✓</span> Trusted by 200+ Colleges
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-4 text-center lg:text-left">
              Join Priya from VIT, Rahul from NIT Raipur, and 11,998 others already preparing →
            </p>
          </div>
          
          {/* Right Side */}
          <div className="w-full lg:w-auto flex justify-center animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <LiveActivityFeed />
          </div>
        </div>
        
        {/* Topic Pills */}
        <div className="mt-4 animate-fade-in" style={{ animationDelay: '0.7s' }}>
          <TopicPills />
        </div>
      </div>
    </section>
  );
};
