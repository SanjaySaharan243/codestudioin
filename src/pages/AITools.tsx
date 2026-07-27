import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AIInterview } from "@/components/AIInterview";
import { AIResumeReview } from "@/components/AIResumeReview";
import { Bot, FileSearch, Sparkles, ArrowRight, Shield, Zap, Lock, Loader2, Check } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { loadRazorpayScript } from "@/lib/razorpay";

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
    if (isOwner) { setHasAccess(true); setChecking(false); return; }
    (async () => {
      const { data } = await supabase
        .from("addon_subscriptions")
        .select("id")
        .eq("user_id", user.id)
        .in("addon_type", ["mock_interview", "resume_review", "both", "ai_suite"])
        .eq("status", "active");
      setHasAccess(!!data && data.length > 0);
      setChecking(false);
    })();
  }, [user, isOwner, authLoading]);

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
          await supabase.from("addon_subscriptions").insert({
            user_id: user.id, addon_type: addonType,
            payment_id: response.razorpay_payment_id,
            razorpay_order_id: response.razorpay_order_id,
            amount, status: "active",
          });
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
        <main className="max-w-3xl mx-auto px-4 py-24">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" /> Premium AI Suite
            </div>
            <h1 className="text-4xl font-display font-bold text-foreground mb-3">Unlock the AI Interview & Resume Studio</h1>
            <p className="text-lg text-muted-foreground">One subscription. Both AI tools. Lifetime access.</p>
          </div>
          <div className="rounded-3xl bg-card border border-border p-8 shadow-xl">
            <div className="grid md:grid-cols-2 gap-6 mb-8">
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
            <ul className="space-y-2 mb-8">
              {["Unlimited AI mock interview sessions", "Unlimited resume analyses & rewrites", "Instant structured feedback reports", "Lifetime access — one payment"].map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-foreground"><Check className="w-4 h-4 text-emerald-500" />{f}</li>
              ))}
            </ul>
            <div className="text-center">
              <div className="mb-4">
                <span className="text-4xl font-bold text-foreground">₹299</span>
                <span className="text-muted-foreground ml-2 line-through">₹998</span>
                <span className="ml-2 text-sm text-emerald-500 font-semibold">70% off</span>
              </div>
              <Button size="lg" className="w-full max-w-sm" onClick={handleUnlock} disabled={paying}>
                {paying ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />Processing...</> : <>Unlock AI Suite — ₹299</>}
              </Button>
              <p className="text-xs text-muted-foreground mt-3 flex items-center justify-center gap-1">
                <Shield className="w-3 h-3" /> Secure Razorpay checkout • Lifetime access
              </p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

          <div className="max-w-5xl mx-auto">
            <div className="rounded-3xl bg-card border border-border p-6 md:p-8 shadow-xl shadow-black/5">
              {activeTab === "interview" ? <AIInterview /> : <AIResumeReview />}
            </div>
          </div>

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
