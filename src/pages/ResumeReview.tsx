import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { PRICING, formatPrice } from "@/config/pricing";
import { 
  FileSearch, FileCheck, FileText, Upload, 
  ArrowRight, Zap, Download, Check 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const tiers = [
  {
    id: "ats_check",
    title: "AI ATS Check",
    price: PRICING.resumeReview.atsCheck,
    icon: FileSearch,
    badge: "Instant",
    speed: "Results in 30 seconds",
    description: "Automated ATS compatibility analysis with keyword matching and score breakdown.",
    features: ["Overall ATS score", "Section-by-section feedback", "Missing keywords analysis", "Formatting issues check", "Interview probability estimate"],
    color: "from-emerald-500 to-teal-500",
  },
  {
    id: "expert_review",
    title: "AI Expert Review",
    price: PRICING.resumeReview.expertReview,
    icon: FileCheck,
    badge: "5 min",
    speed: "Deep analysis in 5 minutes",
    description: "Everything in ATS Check plus line-by-line feedback, rewrite suggestions, and LinkedIn tips.",
    features: ["Everything in ATS Check +", "Line-by-line feedback", "Bullet point rewrites", "LinkedIn profile tips", "Cover letter template"],
    color: "from-blue-500 to-indigo-500",
    popular: true,
  },
  {
    id: "makeover",
    title: "Complete Makeover",
    price: PRICING.resumeReview.makeover,
    icon: FileText,
    badge: "AI + Human",
    speed: "AI instant + Human 48hr",
    description: "Full AI analysis plus human expert review with 2 rounds of revisions.",
    features: ["Everything in Expert Review +", "Human expert review", "Revised resume delivered", "2 revision rounds", "Priority support"],
    color: "from-purple-500 to-pink-500",
  },
];

export default function ResumeReview() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleStart = (tierId: string) => {
    if (!user) {
      toast.error("Please sign in to get a resume review");
      navigate("/auth");
      return;
    }
    navigate("/ai-tools");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">
            <FileSearch className="w-3 h-3 mr-1" /> Resume Review
          </Badge>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            AI-Powered <span className="gradient-text-neon">Resume Review</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get your resume analyzed by AI. All tiers at a flat {formatPrice(PRICING.resumeReview.atsCheck)}.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {tiers.map((tier) => (
            <Card key={tier.id} className={`relative overflow-hidden border-border hover:border-primary/40 transition-all hover:-translate-y-1 ${tier.popular ? "ring-2 ring-primary/30" : ""}`}>
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${tier.color}`} />
              {tier.popular && (
                <div className="absolute -top-0 right-4 px-3 py-1 rounded-b-lg bg-primary text-primary-foreground text-xs font-bold">
                  Most Popular
                </div>
              )}
              <CardHeader className="pt-8">
                <div className="flex items-center justify-between mb-2">
                  <div className={`p-3 rounded-xl bg-gradient-to-r ${tier.color} text-primary-foreground`}>
                    <tier.icon className="w-6 h-6" />
                  </div>
                  <Badge variant="outline">{tier.badge}</Badge>
                </div>
                <CardTitle className="text-xl">{tier.title}</CardTitle>
                <CardDescription>{tier.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-3xl font-bold text-foreground">{formatPrice(tier.price)}</span>
                </div>
                <p className="text-xs text-muted-foreground mb-6">{tier.speed}</p>
                <ul className="space-y-2 mb-6">
                  {tier.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button 
                  onClick={() => handleStart(tier.id)} 
                  className={`w-full bg-gradient-to-r ${tier.color} text-primary-foreground hover:opacity-90`}
                >
                  Start Review <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Free Templates */}
        <div className="rounded-2xl border border-border bg-card p-8 text-center">
          <Download className="w-10 h-10 text-primary mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-foreground mb-2">Free Resume Templates</h2>
          <p className="text-muted-foreground mb-4">
            ATS-friendly templates — completely free for registered users.
          </p>
          <Button variant="outline" onClick={() => navigate("/ats-resumes")}>
            Browse Templates <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
      <Footer />
    </div>
  );
}
