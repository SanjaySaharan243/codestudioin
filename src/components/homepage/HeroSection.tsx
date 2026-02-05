import { Link } from "react-router-dom";
import { LiveActivityFeed } from "./LiveActivityFeed";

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

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-hero-gradient" />
      
      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 bg-grid-animated opacity-40" />
      
      {/* Gradient Orbs */}
      <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[150px] animate-pulse-glow" />
      <div className="absolute bottom-20 right-1/4 w-[400px] h-[400px] bg-accent-purple/20 rounded-full blur-[120px] animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
      
      {/* Floating Code Symbols */}
      <CodeSymbol symbol="{}" className="top-[15%] left-[8%] text-blue-400/30" delay={0} />
      <CodeSymbol symbol="[]" className="top-[25%] right-[12%] text-purple-400/30" delay={0.5} />
      <CodeSymbol symbol="</>" className="top-[45%] left-[5%] text-cyan-400/30" delay={1} />
      <CodeSymbol symbol="()" className="bottom-[30%] right-[8%] text-pink-400/30" delay={1.5} />
      <CodeSymbol symbol="{}" className="bottom-[20%] left-[15%] text-green-400/30" delay={2} />
      <CodeSymbol symbol="=>" className="top-[35%] right-[5%] text-orange-400/30" delay={2.5} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left Side - Content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge */}
            <div 
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-white/90 text-sm font-medium mb-8 animate-fade-in"
            >
              <span className="text-lg">🔥</span>
              Join 12,000+ Students Preparing Daily
            </div>
            
            {/* Main Headline */}
            <h1 
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-tight mb-6 animate-fade-in"
              style={{ animationDelay: '0.1s' }}
            >
              Crack Your Dream
              <br />
              <span className="gradient-text-blue-purple">Tech Job</span>
            </h1>
            
            {/* Subheadline */}
            <p 
              className="text-xl md:text-2xl text-gray-300 mb-4 animate-fade-in"
              style={{ animationDelay: '0.2s' }}
            >
              450+ DSA Problems • 20+ Company Lists • AI-Powered Hints
            </p>
            <p 
              className="text-lg text-gray-400 mb-10 animate-fade-in"
              style={{ animationDelay: '0.25s' }}
            >
              Built by students, for Tier 2/3 college students
            </p>
            
            {/* CTA Buttons */}
            <div 
              className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mb-8 animate-fade-in"
              style={{ animationDelay: '0.3s' }}
            >
              <Link
                to="/dsa-practice"
                className="btn-gradient px-8 py-4 rounded-xl text-lg shadow-2xl w-full sm:w-auto text-center flex items-center justify-center gap-2"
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
              className="flex flex-wrap items-center gap-4 justify-center lg:justify-start text-sm text-gray-400 animate-fade-in"
              style={{ animationDelay: '0.4s' }}
            >
              <span className="flex items-center gap-1.5">
                <span className="text-green-400">✓</span> 100% Free Core Content
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-green-400">✓</span> No Credit Card
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-green-400">✓</span> Trusted by 200+ Colleges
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