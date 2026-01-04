import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FeatureCard } from "@/components/FeatureCard";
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
  Sparkles
} from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-grid-pattern opacity-20 pointer-events-none" />
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] animate-pulse-glow" />
        <div className="absolute bottom-20 right-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] animate-pulse-glow" style={{ animationDelay: '1s' }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            {/* Hero Content */}
            <div className="lg:w-1/2 text-center lg:text-left animate-fade-in">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/50 border border-primary/30 text-primary text-xs font-bold tracking-wide uppercase mb-6 hover:bg-primary/10 transition-colors cursor-default">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
                Industry-Standard Interview Preparation
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold text-foreground leading-tight mb-6">
                Crack Your Next{" "}
                <br className="hidden sm:block" />
                <span className="gradient-text">Tech Interview</span>
              </h1>

              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                All-in-one Placement Preparation Hub for B.Tech CSE Students — DSA, Aptitude, Projects, Notes, Job Portals, CS Subjects, Interview Prep & more.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <Link
                  to="/resources"
                  className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon w-full sm:w-auto text-center"
                >
                  Explore Resources
                </Link>

                <Link
                  to="/dsa-practice"
                  className="px-8 py-4 rounded-lg border border-border text-foreground font-medium hover:border-primary hover:text-primary transition-all w-full sm:w-auto text-center"
                >
                  Practice DSA
                </Link>
              </div>

              <div className="mt-10 flex items-center justify-center lg:justify-start gap-6 text-muted-foreground text-sm font-medium">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  <span>50K+ Community</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span>500+ Bookings</span>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="lg:w-1/2 relative animate-fade-in" style={{ animationDelay: "200ms" }}>
              <div className="relative w-72 h-72 sm:w-96 sm:h-96 mx-auto lg:mr-auto animate-float">
                {/* Decorative Rings */}
                <div className="absolute inset-0 rounded-full border border-primary/20 scale-110" />
                <div className="absolute inset-0 rounded-full border border-dashed border-primary/20 scale-125 animate-spin-slow" />

                {/* Main Visual */}
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-card shadow-2xl relative z-10 bg-gradient-to-br from-primary/20 to-blue-600/20 flex items-center justify-center">
                  <Sparkles className="w-24 h-24 text-primary" />
                </div>

                {/* Floating Badges */}
                <div className="absolute -right-4 top-10 glass-panel p-3 rounded-lg shadow-xl z-20 flex items-center gap-3 animate-float" style={{ animationDelay: "1s" }}>
                  <div className="p-2 bg-green-500/20 rounded-md">
                    <Briefcase className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Placements</p>
                    <p className="font-bold text-foreground">FAANG Ready</p>
                  </div>
                </div>

                <div className="absolute -left-8 bottom-10 glass-panel p-3 rounded-lg shadow-xl z-20 flex items-center gap-3 animate-float" style={{ animationDelay: "2s" }}>
                  <div className="p-2 bg-purple-500/20 rounded-md">
                    <Github className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Resources</p>
                    <p className="font-bold text-foreground">500+ Projects</p>
                  </div>
                </div>
              </div>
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
                to="/resources"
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
              href="/resources"
              iconColor="text-primary"
            />

            <FeatureCard
              title="Interview Kits"
              description="HR, Aptitude, SQL & System Design interview prep kits."
              icon={Briefcase}
              href="/resources"
              iconColor="text-purple-400"
            />

            <FeatureCard
              title="ATS-Friendly Resumes"
              description="Templates that clear ATS bots + portfolio guides used by top candidates."
              icon={FileText}
              href="/resources"
              iconColor="text-orange-400"
              large
            />

            <FeatureCard
              title="Private Q&A"
              description="Ask doubts directly inside our exclusive Telegram community."
              icon={MessageCircle}
              href="/resources"
              iconColor="text-pink-400"
            />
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
            <a
              href="https://cosmofeed.com/vig/686f9aa61f8ef80013f08e66"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon neon-glow"
            >
              Unlock Premium Vault
              <ArrowRight className="w-5 h-5" />
            </a>

            <a
              href="https://topmate.io/codestudio"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border border-border text-foreground font-medium hover:border-primary hover:text-primary transition-all"
            >
              Book 1:1 Mentorship
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
