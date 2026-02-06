import { Link } from "react-router-dom";
import { LiveActivityFeed } from "./LiveActivityFeed";
import { Rocket, FolderGit2, Brain, BookOpen, Layers, Crown } from "lucide-react";

// Floating code symbols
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

// Feature badge component
const FeatureBadge = ({ 
  icon: Icon, 
  label, 
  colorClass 
}: { 
  icon: React.ElementType; 
  label: string; 
  colorClass: string;
}) => (
  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel ${colorClass} text-sm font-medium`}>
    <Icon className="w-4 h-4" />
    <span>{label}</span>
  </div>
);

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
      {/* Background Gradient - Works for both light and dark */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary/50 to-background dark:from-[#0F172A] dark:via-[#1E1B4B] dark:to-[#0F172A]" />
      
      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 bg-grid-animated opacity-20 dark:opacity-40" />
      
      {/* Gradient Orbs */}
      <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-primary/5 dark:bg-neon-cyan/10 rounded-full blur-[150px] animate-pulse-glow" />
      <div className="absolute bottom-20 right-1/4 w-[400px] h-[400px] bg-accent-purple/5 dark:bg-neon-green/10 rounded-full blur-[120px] animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
      <div className="absolute top-1/2 right-1/3 w-[300px] h-[300px] bg-primary/5 dark:bg-neon-teal/10 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: '2.5s' }} />
      
      {/* Floating Code Symbols */}
      <CodeSymbol symbol="{}" className="top-[15%] left-[8%] text-neon-cyan/30" delay={0} />
      <CodeSymbol symbol="[]" className="top-[25%] right-[12%] text-neon-green/30" delay={0.5} />
      <CodeSymbol symbol="</>" className="top-[45%] left-[5%] text-neon-teal/30" delay={1} />
      <CodeSymbol symbol="()" className="bottom-[30%] right-[8%] text-neon-cyan/30" delay={1.5} />
      <CodeSymbol symbol="{}" className="bottom-[20%] left-[15%] text-neon-green/30" delay={2} />
      <CodeSymbol symbol="=>" className="top-[35%] right-[5%] text-neon-teal/30" delay={2.5} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left Side - Content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge */}
            <div 
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-neon-cyan text-sm font-medium mb-8 animate-fade-in"
            >
              <span className="text-lg">🔥</span>
              Join 12,000+ Students Preparing Daily
            </div>
            
            {/* Main Headline */}
            <h1 
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-foreground leading-tight mb-6 animate-fade-in"
              style={{ animationDelay: '0.1s' }}
            >
              Crack Your Dream
              <br />
              <span className="gradient-text-neon">Tech Job</span>
            </h1>
            
            {/* Tagline */}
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
              <FeatureBadge icon={Rocket} label="FAANG Ready Resources" colorClass="text-neon-cyan" />
              <FeatureBadge icon={FolderGit2} label="500+ Projects" colorClass="text-neon-green" />
              <FeatureBadge icon={Brain} label="AI/ML Sheet" colorClass="text-neon-teal" />
              <FeatureBadge icon={BookOpen} label="50+ Topics" colorClass="text-primary" />
              <FeatureBadge icon={Layers} label="MERN Stack Full Course" colorClass="text-accent-purple" />
              <FeatureBadge icon={Crown} label="Premium Exclusive Access" colorClass="text-amber-400" />
            </div>
            
            {/* CTA Buttons */}
            <div 
              className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mb-8 animate-fade-in"
              style={{ animationDelay: '0.35s' }}
            >
              <Link
                to="/auth"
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
          </div>
          
          {/* Right Side - Live Activity Feed */}
          <div className="w-full lg:w-auto flex justify-center animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <LiveActivityFeed />
          </div>
        </div>
      </div>
    </section>
  );
};
