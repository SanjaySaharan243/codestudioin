import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FeatureCard } from "@/components/FeatureCard";
import { featuredProducts } from "@/data/resources";
import { 
  FileSpreadsheet, 
  Bell, 
  Github, 
  Briefcase, 
  FileText, 
  MessageCircle,
  Users,
  CheckCircle,
  ArrowRight,
  Sparkles,
  ExternalLink,
  Check,
  Crown,
  Code,
  Database,
  Brain,
  Cpu,
  Terminal,
  Layers,
  Zap,
  BookOpen
} from "lucide-react";
import { Link } from "react-router-dom";

// Floating Icon Component
const FloatingIcon = ({ 
  Icon, 
  className, 
  delay = 0,
  color = "text-primary"
}: { 
  Icon: React.ElementType; 
  className: string; 
  delay?: number;
  color?: string;
}) => (
  <div 
    className={`absolute p-3 glass-panel rounded-xl shadow-lg animate-float opacity-60 hover:opacity-100 transition-opacity ${className}`}
    style={{ animationDelay: `${delay}s` }}
  >
    <Icon className={`w-6 h-6 ${color}`} />
  </div>
);

// Animated Badge Component
const AnimatedBadge = ({
  icon: Icon,
  label,
  value,
  bgColor,
  iconColor,
  delay = 0,
  className = ""
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  bgColor: string;
  iconColor: string;
  delay?: number;
  className?: string;
}) => (
  <div 
    className={`glass-panel p-3 rounded-xl shadow-xl z-20 flex items-center gap-3 animate-float ${className}`}
    style={{ animationDelay: `${delay}s` }}
  >
    <div className={`p-2 ${bgColor} rounded-lg`}>
      <Icon className={`w-5 h-5 ${iconColor}`} />
    </div>
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="font-bold text-foreground text-sm">{value}</p>
    </div>
  </div>
);

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-20 right-1/4 w-64 h-64 bg-blue-500/15 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px]" />

        {/* Floating Background Icons */}
        <FloatingIcon Icon={Code} className="top-24 left-[8%] hidden lg:block" delay={0} color="text-cyan-400" />
        <FloatingIcon Icon={Database} className="top-32 right-[10%] hidden lg:block" delay={0.5} color="text-purple-400" />
        <FloatingIcon Icon={Brain} className="top-1/3 left-[5%] hidden lg:block" delay={1} color="text-pink-400" />
        <FloatingIcon Icon={Terminal} className="top-1/2 right-[8%] hidden lg:block" delay={1.5} color="text-green-400" />
        <FloatingIcon Icon={Cpu} className="bottom-32 left-[12%] hidden lg:block" delay={2} color="text-orange-400" />
        <FloatingIcon Icon={Layers} className="bottom-40 right-[15%] hidden lg:block" delay={2.5} color="text-blue-400" />
        <FloatingIcon Icon={Zap} className="top-40 left-[20%] hidden xl:block" delay={0.7} color="text-yellow-400" />
        <FloatingIcon Icon={BookOpen} className="bottom-28 right-[25%] hidden xl:block" delay={1.8} color="text-emerald-400" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            {/* Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/40 bg-primary/10 text-primary text-sm font-medium tracking-wide mb-8 animate-fade-in">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              Industry-Standard Interview Preparation
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-foreground leading-tight mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
              Crack Your Next
              <br />
              <span className="gradient-text">Tech Interview</span>
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
              All-in-one Placement Preparation Hub for B.Tech CSE Students — DSA, 
              Aptitude, Projects, Notes, Job Portals, CS Subjects, Interview Prep & more.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center mb-12 animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <Link
                to="/resources"
                className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon w-full sm:w-auto text-center text-lg"
              >
                Explore Resources
              </Link>

              <Link
                to="/dsa-practice"
                className="px-8 py-4 rounded-lg border border-border bg-card/50 text-foreground font-medium hover:border-primary hover:text-primary transition-all w-full sm:w-auto text-center text-lg"
              >
                Practice DSA
              </Link>
            </div>

            {/* Stats Row */}
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Users className="w-5 h-5 text-primary" />
                <span className="font-medium">50K+ Community</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span className="font-medium">500+ Bookings</span>
              </div>
            </div>

            {/* Animated Feature Badges - Below Hero */}
            <div className="mt-16 flex flex-wrap items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: '0.5s' }}>
              <AnimatedBadge
                icon={Briefcase}
                label="Placements"
                value="FAANG Ready"
                bgColor="bg-green-500/20"
                iconColor="text-green-400"
                delay={0.6}
              />
              <AnimatedBadge
                icon={Github}
                label="Resources"
                value="500+ Projects"
                bgColor="bg-purple-500/20"
                iconColor="text-purple-400"
                delay={0.8}
              />
              <AnimatedBadge
                icon={Brain}
                label="AI/ML Sheet"
                value="50+ Topics"
                bgColor="bg-pink-500/20"
                iconColor="text-pink-400"
                delay={1}
              />
              <AnimatedBadge
                icon={Code}
                label="MERN Stack"
                value="Full Course"
                bgColor="bg-cyan-500/20"
                iconColor="text-cyan-400"
                delay={1.2}
              />
              <AnimatedBadge
                icon={Sparkles}
                label="Premium"
                value="Exclusive Access"
                bgColor="bg-yellow-500/20"
                iconColor="text-yellow-400"
                delay={1.4}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-secondary/30 border-y border-border/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Everything You Need to Get Hired
            </h2>
            <p className="text-muted-foreground">
              We've organized everything students waste months searching for — in one powerful vault.
            </p>
          </div>

          {/* AI Tools Banner */}
          <Link
            to="/ai-tools"
            className="group mb-12 block p-6 rounded-2xl bg-gradient-to-r from-primary/20 via-purple-500/20 to-blue-500/20 border border-primary/40 hover:border-primary/70 transition-all relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Sparkles className="w-7 h-7 text-primary" />
                </div>
                <div className="text-center md:text-left">
                  <h3 className="font-display font-bold text-xl text-foreground mb-1">
                    🤖 AI-Powered Interview & Resume Tools
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Practice mock interviews with AI & get your resume reviewed and enhanced instantly
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-bold text-sm group-hover:bg-foreground transition-all">
                Try Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <FeatureCard
              title="DSA Sheets & Roadmaps"
              description="FAANG-style DSA sheets, Blind 75, Top 150 patterns, and company-wise questions."
              icon={FileSpreadsheet}
              href="/dsa-sheets"
              iconColor="text-blue-400"
              large
            />

            <div className="row-span-2">
              <Link
                to="/hiring-alerts"
                className="group h-full flex flex-col justify-between p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 card-hover"
              >
                <div>
                  <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Bell className="w-6 h-6 text-green-400" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-foreground mb-3">Hiring Alerts</h3>
                  <p className="text-muted-foreground mb-6">
                    Real-time internship & off-campus job alerts — no spam, no fake drives.
                  </p>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="p-3 bg-secondary/50 rounded-lg border border-border/50">
                    <div className="flex justify-between mb-1">
                      <span className="text-primary font-bold">Amazon</span>
                      <span className="text-muted-foreground">10m ago</span>
                    </div>
                    <p>SDE Intern – India</p>
                  </div>
                  <div className="p-3 bg-secondary/50 rounded-lg border border-border/50 opacity-70">
                    <div className="flex justify-between mb-1">
                      <span className="text-primary font-bold">Google</span>
                      <span className="text-muted-foreground">1h ago</span>
                    </div>
                    <p>Early Career Engineer</p>
                  </div>
                </div>
              </Link>
            </div>

            <FeatureCard
              title="Projects with Code"
              description="Resume-ready projects with GitHub repos (Web, Python, ML)."
              icon={Github}
              href="/projects"
              iconColor="text-primary"
            />

            <FeatureCard
              title="Interview Kits"
              description="HR, Aptitude, SQL & System Design interview prep kits."
              icon={Briefcase}
              href="/interview-kits"
              iconColor="text-purple-400"
            />

            <FeatureCard
              title="ATS-Friendly Resumes"
              description="Templates that clear ATS bots + portfolio guides used by top candidates."
              icon={FileText}
              href="/ats-resumes"
              iconColor="text-orange-400"
              large
            />

            <FeatureCard
              title="Private Q&A"
              description="Ask doubts directly inside our exclusive Telegram community."
              icon={MessageCircle}
              href="/private-qa"
              iconColor="text-pink-400"
            />
          </div>
        </div>
      </section>

      {/* Premium Resources Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
                Premium Resources
              </h2>
              <p className="text-muted-foreground">
                Curated guides, cheat sheets, and courses to accelerate your developer journey.
              </p>
            </div>
            <Link
              to="/resources"
              className="hidden md:inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-foreground font-medium hover:border-primary hover:text-primary transition-all"
            >
              View All Products
              <ExternalLink className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Featured Product */}
            <a
              href={featuredProducts[0].link}
              target="_blank"
              rel="noopener noreferrer"
              className="group md:col-span-2 lg:col-span-1 p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-blue-600/10 border border-primary/30 hover:border-primary/60 transition-all card-hover relative overflow-hidden"
            >
              <div className="absolute top-4 right-4 px-2 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium">
                Most Popular
              </div>
              <h3 className="font-display font-bold text-xl text-foreground mb-2 mt-4">
                {featuredProducts[0].title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {featuredProducts[0].description}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-primary">{featuredProducts[0].price}</span>
                <span className="text-sm text-primary group-hover:underline">Get Access →</span>
              </div>
            </a>

            {/* Other Products */}
            {featuredProducts.slice(1, 5).map((product, idx) => (
              <a
                key={idx}
                href={product.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all card-hover"
              >
                <h3 className="font-display font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                  {product.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {product.description}
                </p>
                {product.tags && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.tags.map((tag, tagIdx) => (
                      <span key={tagIdx} className="px-2 py-1 text-xs rounded-full bg-secondary text-muted-foreground">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className={`font-bold ${product.price === "FREE" ? "text-green-400" : "text-primary"}`}>
                    {product.price}
                  </span>
                  <span className="text-sm text-muted-foreground group-hover:text-primary transition-colors">
                    {product.price === "FREE" ? "Download Free" : "Get Now"} →
                  </span>
                </div>
              </a>
            ))}
          </div>

          <Link
            to="/resources"
            className="md:hidden mt-6 flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-border text-foreground font-medium hover:border-primary hover:text-primary transition-all"
          >
            View All Products
            <ExternalLink className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Premium Vault Pricing Section */}
      <section className="py-24 bg-secondary/30 border-y border-border/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6">
              <Crown className="w-4 h-4" />
              Engineer Premium Content Vault
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Your shortcut to cracking internships, placements & tech jobs
            </h2>
            <p className="text-muted-foreground">
              — without wasting months hunting random PDFs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Student Booster */}
            <div className="relative p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all">
              <div className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold">
                50.3% OFF
              </div>
              <h3 className="font-display font-bold text-xl text-foreground mt-4 mb-1">Student Booster</h3>
              <p className="text-sm text-muted-foreground mb-4">Best for quick revision & interviews</p>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-muted-foreground line-through">₹199</span>
                <span className="text-3xl font-bold text-foreground">₹99</span>
                <span className="text-muted-foreground">/ month</span>
              </div>
              <ul className="space-y-2 mb-6 text-sm">
                {["DSA + LeetCode Premium Sheets", "Paid Courses (FREE Access)", "Projects with Code + GitHub", "OS, DBMS, CN, OOP Notes", "Interview Kits + Hiring Alerts", "Resume Templates + Telegram Access"].map((f, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link to="/premium-vault" className="block w-full text-center py-3 rounded-full bg-secondary text-foreground font-bold hover:bg-primary hover:text-primary-foreground transition-all">
                Start Monthly
              </Link>
            </div>

            {/* Ultimate Engineer - Popular */}
            <div className="relative p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-blue-600/10 border-2 border-primary scale-105 z-10">
              <div className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold">
                70.1% OFF
              </div>
              <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-foreground text-background text-xs font-bold">
                Most Popular
              </div>
              <h3 className="font-display font-bold text-xl text-foreground mt-4 mb-1">Ultimate Engineer</h3>
              <p className="text-sm text-muted-foreground mb-4">Perfect for full placement prep</p>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-muted-foreground line-through">₹499</span>
                <span className="text-3xl font-bold text-foreground">₹149</span>
                <span className="text-muted-foreground">/ year</span>
              </div>
              <ul className="space-y-2 mb-6 text-sm">
                {["Everything in Monthly Plan +", "Semester Notes (All Branches)", "Career Reels + Placement Strategy", "Daily Updates (No Broken Links)", "Used by 700+ Students"].map((f, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link to="/premium-vault" className="block w-full text-center py-3 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon">
                Get Yearly Access
              </Link>
            </div>

            {/* Lifetime */}
            <div className="relative p-6 rounded-2xl bg-card border border-primary/30 hover:border-primary/50 transition-all">
              <div className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold">
                80.1% OFF
              </div>
              <h3 className="font-display font-bold text-xl text-foreground mt-4 mb-1">Premium Lifetime Vault</h3>
              <p className="text-sm text-muted-foreground mb-4">One-time payment. Lifetime access.</p>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-muted-foreground line-through">₹999</span>
                <span className="text-3xl font-bold text-foreground">₹199</span>
                <span className="text-muted-foreground">one-time</span>
              </div>
              <ul className="space-y-2 mb-6 text-sm">
                {["Everything Included Forever", "All Future Updates FREE", "Private Telegram Priority Access", "20,000+ INR Worth Content"].map((f, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link to="/premium-vault" className="block w-full text-center py-3 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon">
                Unlock Lifetime
              </Link>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-lg font-display font-bold text-foreground mb-2">
              One Vault = Everything You Need to Get Placed.
            </p>
            <p className="text-muted-foreground">
              Stop wasting 6 months hunting PDFs. Start preparing smart.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-glow-gradient pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            Premium Vault Access
          </div>

          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">
            Get Everything for Just{" "}
            <span className="gradient-text">₹149</span>
          </h2>

          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Unlock 20,000+ INR worth of paid content — DSA sheets, premium courses, projects, interview kits, and lifetime updates.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/premium-vault"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon neon-glow"
            >
              Unlock Premium Vault
              <ArrowRight className="w-5 h-5" />
            </Link>

            <Link
              to="/resources"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border border-border text-foreground font-medium hover:border-primary hover:text-primary transition-all"
            >
              Resources
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
