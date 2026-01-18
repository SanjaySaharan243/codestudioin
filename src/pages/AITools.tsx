import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AIInterview } from "@/components/AIInterview";
import { AIResumeReview } from "@/components/AIResumeReview";
import { Bot, Sparkles, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const AITools = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              AI-Powered Tools
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
              Supercharge Your <span className="gradient-text">Job Search</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Practice interviews and perfect your resume with our AI-powered tools designed specifically for tech job seekers.
            </p>
          </div>

          {/* AI Tools Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            <AIInterview />
            <AIResumeReview />
          </div>

          {/* CTA Section */}
          <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-blue-600/10 border border-primary/30">
            <h2 className="text-2xl font-display font-bold text-foreground mb-4">
              Want More Resources?
            </h2>
            <p className="text-muted-foreground mb-6">
              Check out our premium vault for DSA sheets, interview kits, and more!
            </p>
            <Link
              to="/premium-vault"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon"
            >
              Explore Premium Vault
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AITools;
