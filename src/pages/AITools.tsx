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
import Seo from "@/components/Seo";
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
    <Seo
      title="AI Interview & Resume Studio"
      description="Practice AI-powered mock interviews with voice and webcam, and get instant resume ATS reviews. Unlock the CodeStudio AI Suite — lifetime access for ₹299."
      path="/ai-tools"
      image="https://codestudio.pro/og/og-ai-tools.jpg"
    />
  );


  useEffect(() => {
    if (authLoading) return;
    if (!user) { setChecking(false); return; }
    // Access to the combined AI Studio requires access to BOTH tools individually,
    // OR access to at least one (we let users into whichever tab they own).
    setHasAccess(hasAIMockInterviewAccess || hasAIResumeReviewAccess);
    setChecking(false);
  }, [user, authLoading, hasAIMockInterviewAccess, hasAIResumeReviewAccess]);

  const handleUnlock = async () => {
    if (!user) { navigate("/auth"); return; }
    setPaying(true);
    try {
      const loaded = await loadRazorpayScript();
      if (!loaded) { toast.error("Payment system failed to load"); setPaying(false); return; }
      const amount = 299;
      const addonType = "both";
      const { data: orderData, error } = await supabase.functions.invoke("create-razorpay-order", {
        body: { amount, plan_id: addonType, user_id: user.id, user_email: user.email, user_name: user.user_metadata?.name || "" },
      });
      if (error || !orderData) { toast.error("Failed to create order"); setPaying(false); return; }
      const options: any = {
        key: orderData.key_id,
        amount: orderData.amount,
        currency: orderData.currency,
        order_id: orderData.order_id,
        name: "CodeStudio",
        description: "AI Suite — Mock Interview + Resume Review",
        prefill: { email: user.email || "", name: user.user_metadata?.name || "" },
        theme: { color: "#2563EB" },
        handler: async (response: any) => {
          const { error: verifyError } = await supabase.functions.invoke("verify-razorpay-payment", {
            body: {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              plan_id: addonType, amount, firebase_uid: user.id,
            },
          });
          if (verifyError) { toast.error("Payment verification failed"); setPaying(false); return; }
          await refreshEntitlements();
          toast.success("🎉 AI Suite unlocked!");
          setHasAccess(true); setPaying(false);
        },
        modal: { ondismiss: () => setPaying(false) },
      };
      const rzp = new (window as any).Razorpay(options);
      rzp.on("payment.failed", () => { toast.error("Payment failed."); setPaying(false); });
      rzp.open();
    } catch { toast.error("Payment error."); setPaying(false); }
  };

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
        <AIToolPaywall
          eyebrow="Premium AI Suite"
          icon={Sparkles}
          accent="violet"
          title="AI Interview &"
          highlight="Resume Studio"
          subtitle="One payment. Both AI tools. Lifetime access — mock interviews and resume analysis in a single studio."
          features={[
            "Unlimited AI mock interview sessions",
            "Unlimited resume analyses & rewrites",
            "Voice + webcam DSA and HR rounds",
            "Role-targeted ATS scoring",
            "Missing keyword & gap detection",
            "Instant structured feedback reports",
            "Cover letter & LinkedIn tips",
            "Lifetime access — one payment",
          ]}
          price={299}
          originalPrice={998}
          ctaLabel={user ? "Unlock AI Suite — ₹299" : "Sign in to unlock — ₹299"}
          onCta={() => (user ? handleUnlock() : navigate("/auth"))}
          loading={paying}
          footnote={user ? undefined : "Sign in with Google in 10 seconds, then unlock instantly."}
        >
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <div className="p-5 rounded-2xl bg-secondary/40 border border-border">
              <Bot className="w-8 h-8 text-primary mb-3" />
              <h3 className="font-bold text-foreground mb-1">AI Mock Interviews</h3>
              <p className="text-sm text-muted-foreground">Voice + webcam DSA and HR rounds with instant AI feedback reports.</p>
            </div>
            <div className="p-5 rounded-2xl bg-secondary/40 border border-border">
              <FileSearch className="w-8 h-8 text-emerald-500 mb-3" />
              <h3 className="font-bold text-foreground mb-1">AI Resume Analyzer</h3>
              <p className="text-sm text-muted-foreground">Role-targeted ATS scoring, keyword gaps, and rewrite suggestions.</p>
            </div>
          </div>
        </AIToolPaywall>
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
            {activeTab === "interview" ? <AIInterview /> : <AIResumeReview />}
          </StudioPanel>

          <section>
            <h2 className="mb-6 font-display text-2xl font-bold text-foreground">Included with your AI Suite</h2>
            <StudioValueGrid
              accent="violet"
              items={[
                { icon: Bot, title: "Unlimited interviews", description: "DSA and HR rounds, as many times as you want, day or night." },
                { icon: FileSearch, title: "Unlimited resume runs", description: "Re-analyze after every edit until the score is where you want it." },
                { icon: Shield, title: "ATS-safe rewrites", description: "Suggestions that keep parsing clean while strengthening impact." },
                { icon: Sparkles, title: "Lifetime access", description: "One payment of ₹299 — no renewals, no per-session charges." },
              ]}
            />
          </section>

          <div className="rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 to-violet-600/10 p-8 text-center">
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
