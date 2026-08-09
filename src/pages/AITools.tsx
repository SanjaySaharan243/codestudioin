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

const AITools = () => {
  const [activeTab, setActiveTab] = useState<"interview" | "resume">("interview");
  const { user, isOwner, loading: authLoading, hasAIMockInterviewAccess, hasAIResumeReviewAccess, refreshEntitlements } = useAuth();
  const navigate = useNavigate();
  const [hasAccess, setHasAccess] = useState<boolean | null>(null);
  const [checking, setChecking] = useState(true);
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    const prev = document.title;
    const title = "AI Interview & Resume Studio — CodeStudio";
    const description = "Practice AI-powered mock interviews and get instant resume ATS reviews. Unlock the CodeStudio AI Suite — lifetime access for ₹299.";
    const url = "https://codestudio.pro/ai-tools";
    document.title = title;

    const setMeta = (selector: string, attr: string, name: string, content: string) => {
      let el = document.head.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:url"]', "property", "og:url", url);
    setMeta('meta[property="og:type"]', "property", "og:type", "website");
    setMeta('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", description);

    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    const originalCanonical = canonical?.href;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    return () => {
      document.title = prev;
      if (canonical && originalCanonical) canonical.href = originalCanonical;
    };
  }, []);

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

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-2xl mx-auto px-4 py-32 text-center">
          <Lock className="w-16 h-16 text-muted-foreground mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-foreground mb-4">Sign in required</h1>
          <p className="text-muted-foreground mb-8">The AI Interview & Resume Studio is available to subscribers.</p>
          <Button size="lg" onClick={() => navigate("/auth")}>Sign In <ArrowRight className="w-4 h-4 ml-2" /></Button>
        </div>
        <Footer />
      </div>
    );
  }

  if (!hasAccess) {
    return (
      <div className="min-h-screen bg-background">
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
          ctaLabel="Unlock AI Suite — ₹299"
          onCta={handleUnlock}
          loading={paying}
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
          <StudioTabs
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
      </main>

      <Footer />
    </div>
  );
};


export default AITools;
