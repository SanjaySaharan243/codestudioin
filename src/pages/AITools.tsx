import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AIInterview } from "@/components/AIInterview";
import { AIResumeReview } from "@/components/AIResumeReview";
import { Bot, FileSearch, Sparkles, ArrowRight, Shield, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const AITools = () => {
  const [activeTab, setActiveTab] = useState<"interview" | "resume">("interview");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Premium AI Suite
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
              Your <span className="gradient-text">AI Interview</span> Studio
            </h1>
            <p className="text-lg text-muted-foreground">
              Practice with webcam, voice recording, and real-time AI feedback — just like a real interview.
            </p>
          </div>

          {/* Tab switcher */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex p-1.5 rounded-2xl bg-secondary/50 border border-border">
              <button
                onClick={() => setActiveTab("interview")}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all ${
                  activeTab === "interview"
                    ? "bg-gradient-to-r from-primary to-blue-600 text-primary-foreground shadow-lg shadow-primary/30"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Bot className="w-4 h-4" /> Mock Interview
              </button>
              <button
                onClick={() => setActiveTab("resume")}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all ${
                  activeTab === "resume"
                    ? "bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/30"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <FileSearch className="w-4 h-4" /> Resume Analyzer
              </button>
            </div>
          </div>

          {/* Feature badges */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {[
              { icon: Zap, label: "Real-time AI", color: "text-yellow-500" },
              { icon: Shield, label: "ATS Optimized", color: "text-emerald-500" },
              { icon: Bot, label: "Voice Enabled", color: "text-primary" },
            ].map(({ icon: Icon, label, color }) => (
              <div key={label} className="flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border text-xs font-medium text-muted-foreground">
                <Icon className={`w-3.5 h-3.5 ${color}`} /> {label}
              </div>
            ))}
          </div>

          {/* Tool container */}
          <div className="max-w-5xl mx-auto">
            <div className="rounded-3xl bg-card border border-border p-6 md:p-8 shadow-xl shadow-black/5">
              {activeTab === "interview" ? <AIInterview /> : <AIResumeReview />}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16 p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-blue-600/10 border border-primary/30">
            <h2 className="text-2xl font-display font-bold text-foreground mb-4">Want More Resources?</h2>
            <p className="text-muted-foreground mb-6">
              Check out our premium vault for DSA sheets, interview kits, and more!
            </p>
            <Link to="/premium-vault"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon">
              Explore Premium Vault <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AITools;
