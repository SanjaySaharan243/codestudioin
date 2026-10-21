import { paymentRequest } from "@/lib/paymentClient";
import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AIInterview } from "@/components/AIInterview";
import { AIResumeReview } from "@/components/AIResumeReview";
import { Bot, FileSearch, Sparkles, ArrowRight, Shield, Zap, Lock, Loader2, Mic, Video } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { loadRazorpayScript } from "@/lib/razorpay";
import { AIToolPaywall } from "@/components/ai/AIToolPaywall";
import {
  AIStudioHero, StudioPanel, StudioTabs, StudioValueGrid,
} from "@/components/ai/AIStudioUI";
import { SpecSeo } from "@/components/Seo";
import { AIStudioStepper, StudioTrustProof } from "@/components/ai/AIStudioExtras";
import { AI_STUDIO_STEPS, AI_STUDIO_TRUST_STATS, AI_STUDIO_UNLOCKS, AI_STUDIO_TESTIMONIALS } from "@/config/aiStudio";

const AITools = () => {
  const [activeTab, setActiveTab] = useState<"interview" | "resume">("interview");
  const { user, isOwner, loading: authLoading, hasAIMockInterviewAccess, hasAIResumeReviewAccess, refreshEntitlements } = useAuth();
  const navigate = useNavigate();
  const [hasAccess, setHasAccess] = useState<boolean | null>(null);
  const [checking, setChecking] = useState(true);
  const [paying, setPaying] = useState(false);

  const pageSeo = (
    <SpecSeo path="/ai-tools" image="https://codestudio.pro/og/og-ai-tools.jpg" />
  );


  useEffect(() => {
    if (authLoading) return;
    if (!user) { setChecking(false); return; }
    // Access to the combined AI Studio requires access to BOTH tools individually,
    // OR access to at least one (we let users into whichever tab they own).
    setHasAccess(hasAIMockInterviewAccess || hasAIResumeReviewAccess);
    setChecking(false);
  }, [user, authLoading, hasAIMockInterviewAccess, hasAIResumeReviewAccess]);

  if (authLoading || checking) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user || !hasAccess) {
    return (
      <div className="min-h-screen bg-background">
        {pageSeo}
        <Navbar />
        <main className="cs-container pt-36 pb-16"><h1 className="font-display text-4xl font-bold text-foreground">AI Studio</h1><p className="mt-3 text-muted-foreground">Choose an individual tool for ₹299/month, or unlock all four with Yearly for ₹999/year or Lifetime for ₹2,999.</p><div className="grid gap-4 sm:grid-cols-2 mt-8">{[
          {href:"/r2i-ai",name:"R2I AI",detail:"3 free chats, then ₹299/month or Yearly/Lifetime"},
          {href:"/mock-interviews",name:"AI Mock Interview",detail:"₹299/month · included with Yearly and Lifetime"},
          {href:"/resume-review",name:"AI Resume Review",detail:"₹299/month · included with Yearly and Lifetime"},
          {href:"/resume-interview-kit",name:"AI Interview Prep",detail:"₹299/month · included with Yearly and Lifetime"},
        ].map(tool=><div key={tool.href} className="border border-border rounded-lg bg-card p-6"><h2 className="text-xl font-semibold">{tool.name}</h2><p className="mt-2 text-sm text-muted-foreground">{tool.detail}</p><Button asChild className="mt-5"><Link to={tool.href}>Open tool<ArrowRight /></Link></Button></div>)}</div></main>
        <section className="mx-auto max-w-6xl space-y-12 px-4 py-12">
          <StudioTrustProof
            accent="violet"
            stats={AI_STUDIO_TRUST_STATS}
            unlocks={AI_STUDIO_UNLOCKS}
            testimonials={AI_STUDIO_TESTIMONIALS}
          />
        </section>
        <Footer />
      </div>
    );
  }


  return (
    <div className="min-h-screen bg-background">
      {pageSeo}
      <Navbar />

      <main>
        <AIStudioHero
          eyebrow="Premium AI Suite"
          title="Your AI Interview"
          highlight="& Resume Studio"
          subtitle="Two tools, one workspace. Run a webcam-and-voice mock interview or analyze your resume against the role you're targeting — with real-time AI feedback."
          accent="violet"
          unlocked
          chips={[
            { icon: Zap, label: "Real-time AI" },
            { icon: Shield, label: "ATS optimized" },
            { icon: Mic, label: "Voice enabled" },
            { icon: Video, label: "Webcam practice" },
          ]}
        >
          <StudioTabs<"interview" | "resume">
            accent="violet"
            value={activeTab}
            onChange={setActiveTab}
            tabs={[
              { id: "interview", label: "Mock Interview", icon: Bot },
              { id: "resume", label: "Resume Analyzer", icon: FileSearch },
            ]}
          />
        </AIStudioHero>

        <div className="max-w-6xl mx-auto px-4 py-12 space-y-12">
          <StudioPanel
            accent={activeTab === "interview" ? "primary" : "emerald"}
            icon={activeTab === "interview" ? Bot : FileSearch}
            title={activeTab === "interview" ? "AI Mock Interview" : "AI Resume Analyzer"}
            description={
              activeTab === "interview"
                ? "Answer out loud or in text — the AI interviewer adapts to your responses."
                : "Role-targeted ATS scoring, keyword gaps and rewritten bullet points."
            }
          >
            {activeTab === "interview" ? hasAIMockInterviewAccess ? <AIInterview /> : <Button asChild><Link to="/mock-interviews">Unlock Mock Interview — ₹299/month</Link></Button> : hasAIResumeReviewAccess ? <AIResumeReview /> : <Button asChild><Link to="/resume-review">Unlock Resume Review — ₹299/month</Link></Button>}
          </StudioPanel>

          <section>
            <h2 className="mb-6 font-display text-2xl font-bold text-foreground">Included with your AI Suite</h2>
            <StudioValueGrid
              accent="violet"
              items={[
                { icon: Bot, title: "Unlimited interviews", description: "DSA and HR rounds, as many times as you want, day or night." },
                { icon: FileSearch, title: "Unlimited resume runs", description: "Re-analyze after every edit until the score is where you want it." },
                { icon: Shield, title: "ATS-safe rewrites", description: "Suggestions that keep parsing clean while strengthening impact." },
                { icon: Sparkles, title: "Membership access", description: "All four AI tools with ₹999/year Yearly or ₹2,999 Lifetime; individual tools ₹299/month." },
              ]}
            />
          </section>

          <div className="ios-premium-border rounded-[24px] border p-8 text-center">
            <h2 className="mb-3 font-display text-2xl font-bold text-foreground">Want more resources?</h2>
            <p className="mx-auto mb-6 max-w-xl text-sm text-muted-foreground">
              The Premium Vault holds 17 complete placement courses, DSA sheets, interview kits and bonus resources.
            </p>
            <Link
              to="/premium-vault"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-6 py-3 font-bold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Explore Premium Vault <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      <section className="mx-auto max-w-6xl space-y-12 px-4 py-12">
        <AIStudioStepper steps={AI_STUDIO_STEPS} accent="violet" activeId="ai-tools" />
        <StudioTrustProof
          accent="violet"
          unlocked
          stats={AI_STUDIO_TRUST_STATS}
          unlocks={AI_STUDIO_UNLOCKS}
          testimonials={AI_STUDIO_TESTIMONIALS}
        />
      </section>
      </main>

      <Footer />
    </div>
  );
};


export default AITools;
