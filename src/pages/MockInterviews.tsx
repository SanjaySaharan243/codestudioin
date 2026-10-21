import { paymentRequest } from "@/lib/paymentClient";
import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import {
  Bot, Code, Briefcase, ArrowRight, Zap, Clock, Lock, Loader2, Shield, Mic, Video,
  BarChart3, Sparkles, Trophy, MessageSquare, Infinity as InfinityIcon, History,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { loadRazorpayScript } from "@/lib/razorpay";
import { AIToolPaywall } from "@/components/ai/AIToolPaywall";
import {
  AIStudioHero, StudioPanel, StudioSteps, StudioValueGrid,
} from "@/components/ai/AIStudioUI";
import { SpecSeo } from "@/components/Seo";
import { AIInterview } from "@/components/AIInterview";
import { AIStudioStepper, StudioTrustProof } from "@/components/ai/AIStudioExtras";
import { AI_STUDIO_STEPS, AI_STUDIO_TRUST_STATS, AI_STUDIO_UNLOCKS, AI_STUDIO_TESTIMONIALS } from "@/config/aiStudio";

export default function MockInterviews() {
  const { user, hasAIMockInterviewAccess, refreshEntitlements, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [hasAccess, setHasAccess] = useState<boolean | null>(null);
  const [sessions, setSessions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState<string | null>(null);

  useEffect(() => {
    if (authLoading) return;
    if (!user) { setLoading(false); setHasAccess(false); return; }
    setHasAccess(hasAIMockInterviewAccess);
    setLoading(false);
    fetchSessions();
  }, [user, authLoading, hasAIMockInterviewAccess]);

  const fetchSessions = async () => {
    const { data } = await supabase
      .from("ai_interview_sessions")
      .select("*")
      .eq("user_id", user?.id ?? "")
      .order("created_at", { ascending: false });
    if (data) setSessions(data);
  };

  const handlePayment = async (addonType: string, amount: number) => {
    if (!user) { navigate("/auth"); return; }
    setPaying(addonType);
    try {
      const loaded = await loadRazorpayScript();
      if (!loaded) { toast.error("Payment system failed to load"); setPaying(null); return; }

      const { data: orderData, error } = await paymentRequest("create-razorpay-order", {
        body: { amount, plan_id: addonType, user_id: user.id, user_email: user.email, user_name: user.user_metadata?.name || "" },
      });
      if (error || !orderData) { toast.error("Failed to create order"); setPaying(null); return; }

      const options = {
        key: orderData.key_id,
        amount: orderData.amount,
        currency: orderData.currency,
        order_id: orderData.order_id,
        name: "CodeStudio",
        description: addonType === "both" ? "Mock Interview + Resume Review" : "AI Mock Interviews",
        prefill: { email: user.email || "", name: user.user_metadata?.name || "" },
        theme: { color: "#2563EB" },
        handler: async (response: any) => {
          const { data: receipt, error: verifyError } = await paymentRequest("verify-razorpay-payment", {
            body: {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              plan_id: addonType,
              amount,
              firebase_uid: user.id,
            },
          });
          if (verifyError || !receipt?.success) { toast.error(verifyError?.message || "Payment verification failed"); setPaying(null); return; }
          try {
            await refreshEntitlements(receipt.payment_id);
          } catch (error) {
            toast.error(error instanceof Error ? error.message : "Could not refresh access. Do not pay again.");
            setPaying(null);
            return;
          }
          toast.success("Your AI tool is unlocked for one month.");
          setPaying(null);
          navigate("/ai-tools");
        },
        modal: { ondismiss: () => setPaying(null) },
      };
      const razorpay = new window.Razorpay(options);
      razorpay.on("payment.failed", () => { toast.error("Payment failed. No amount was charged."); setPaying(null); });
      razorpay.open();
    } catch { toast.error("Payment error. Please try again."); setPaying(null); }
  };

  const pageSeo = (
    <SpecSeo path="/mock-interviews" image="https://codestudio.pro/og/og-mock-interviews.jpg" />
  );

  if (loading) {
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
        <main>
          <AIToolPaywall
            eyebrow="Premium AI Suite"
            icon={Bot}
            demo="interview"
            accent="primary"
            title="AI Mock"
            highlight="Interviews"
            subtitle="A real-time, resume-led technical and behavioral interview with complete feedback."
            features={[
              "Full Interview — technical + behavioral (30 min)",
              "Real-time speak-to-speak conversation",
              "Resume-led adaptive follow-up questions",
              "Instant AI feedback report",
              "Unlimited interview sessions",
              "Detailed score breakdown & improvement plan",
              "Voice + webcam practice mode",
              "One month of mock interview access",
            ]}
            price={299}
            
            ctaLabel={user ? "Unlock this tool — ₹299/month" : "Sign in to unlock — ₹299/month"}
            onCta={() => (user ? handlePayment("ai-mock-interview-monthly", 299) : navigate("/auth"))}
            loading={!!paying}
            footnote={user ? "After payment you'll be taken to the AI Studio at /ai-tools." : "Sign in with Google in 10 seconds, then unlock instantly."}
          />
          <section className="mx-auto max-w-6xl space-y-12 px-4 py-12">
            <StudioTrustProof
              accent="primary"
              
              stats={AI_STUDIO_TRUST_STATS}
              unlocks={AI_STUDIO_UNLOCKS}
              testimonials={AI_STUDIO_TESTIMONIALS}
            />
          </section>
        </main>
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
          eyebrow="AI Interview Studio"
          title="AI Mock Interview"
          highlight=""
          subtitle="Your resume. A real conversation. A complete 30-minute technical and behavioral interview."
          accent="primary"
          unlocked
          chips={[
            { icon: InfinityIcon, label: "Unlimited sessions" },
            { icon: Mic, label: "Voice enabled" },
            { icon: Video, label: "Webcam practice" },
            { icon: BarChart3, label: "Scored reports" },
          ]}
        >
        </AIStudioHero>

        <div className="max-w-6xl mx-auto px-4 py-12 space-y-12">
          <AIInterview />

          {/* Value grid */}
          <section>
            <h2 className="mb-6 font-display text-2xl font-bold text-foreground">What you get after every session</h2>
            <StudioValueGrid
              accent="primary"
              items={[
                { icon: BarChart3, title: "Scored report", description: "Evidence-based scores for technical depth, projects and communication." },
                { icon: MessageSquare, title: "Answer-by-answer notes", description: "What landed, what didn't, and the exact phrasing a real interviewer wants." },
                { icon: Trophy, title: "Improvement plan", description: "A ranked list of the topics to revise before your next attempt." },
                { icon: InfinityIcon, title: "Unlimited retries", description: "Practice another full interview and track your improvement." },
              ]}
            />
          </section>

          {/* Sessions */}
          <StudioPanel
            title="Your interview history"
            description={sessions.length ? `${sessions.length} session${sessions.length > 1 ? "s" : ""} recorded` : "No sessions yet"}
            icon={History}
            accent="primary"
          >
            {sessions.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border bg-secondary/20 p-8 text-center">
                <Bot className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
                <p className="text-sm font-medium text-foreground">Your first report is one round away.</p>
                <p className="mt-1 text-xs text-muted-foreground">Your saved voice interview reports are available in History above.</p>
              </div>
            ) : (
              <ul className="space-y-3">
                {sessions.map((s) => (
                  <li
                    key={s.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-secondary/30 p-4 transition-colors hover:bg-secondary/50"
                  >
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className="font-mono text-[11px]">{s.interview_type?.toUpperCase()}</Badge>
                      <span className="text-sm text-muted-foreground">{new Date(s.created_at).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      {s.overall_score != null && (
                        <span className="font-display font-bold text-foreground">{s.overall_score}<span className="text-xs text-muted-foreground">/100</span></span>
                      )}
                      <Badge variant={s.status === "completed" ? "default" : "secondary"}>{s.status}</Badge>
                      {s.status === "completed" && (
                        <Button size="sm" variant="outline" className="min-h-11 rounded-xl" onClick={() => navigate(`/mock-interviews/report/${s.id}`)}>
                          View report
                        </Button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </StudioPanel>
        </div>
      <section className="mx-auto max-w-6xl space-y-12 px-4 py-12">
        <AIStudioStepper steps={AI_STUDIO_STEPS} accent="primary" activeId="mock-interview" />
        <StudioTrustProof
          accent="primary"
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
}
