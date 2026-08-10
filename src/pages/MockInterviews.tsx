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
import Seo from "@/components/Seo";
import { cn } from "@/lib/utils";
import { AIStudioStepper, StudioTrustProof } from "@/components/ai/AIStudioExtras";
import { AI_STUDIO_STEPS, AI_STUDIO_TRUST_STATS, AI_STUDIO_UNLOCKS, AI_STUDIO_TESTIMONIALS } from "@/config/aiStudio";

const ROUNDS = [
  {
    id: "dsa",
    title: "DSA Technical Round",
    duration: "45 minutes",
    grad: "from-primary to-blue-600",
    icon: Code,
    description: "Solve DSA problems live, discuss time & space complexity, and get hints plus a scored evaluation from the AI interviewer.",
    tags: ["Arrays", "Strings", "Trees", "Graphs", "DP", "Recursion"],
    cta: "Start DSA Interview",
    highlights: ["Built-in code editor", "Complexity follow-ups", "Hint system"],
  },
  {
    id: "full",
    title: "Full Placement Simulation",
    duration: "90 minutes",
    grad: "from-violet-500 to-fuchsia-600",
    icon: Briefcase,
    description: "A complete on-campus style loop — DSA coding round followed by HR and behavioural questions. Closest thing to the real interview day.",
    tags: ["DSA", "Communication", "HR", "Problem Solving"],
    cta: "Start Full Simulation",
    badge: "Most Comprehensive",
    highlights: ["2 rounds back-to-back", "STAR-method scoring", "Hiring verdict"],
  },
] as const;

export default function MockInterviews() {
  const { user, hasAIMockInterviewAccess, refreshEntitlements, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [hasAccess, setHasAccess] = useState<boolean | null>(null);
  const [sessions, setSessions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState<string | null>(null);
  const [starting, setStarting] = useState<string | null>(null);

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
      .eq("user_id", user!.id)
      .order("created_at", { ascending: false });
    if (data) setSessions(data);
  };

  const handlePayment = async (addonType: string, amount: number) => {
    if (!user) { navigate("/auth"); return; }
    setPaying(addonType);
    try {
      const loaded = await loadRazorpayScript();
      if (!loaded) { toast.error("Payment system failed to load"); setPaying(null); return; }

      const { data: orderData, error } = await supabase.functions.invoke("create-razorpay-order", {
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
          const { error: verifyError } = await supabase.functions.invoke("verify-razorpay-payment", {
            body: {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              plan_id: addonType,
              amount,
              firebase_uid: user.id,
            },
          });
          if (verifyError) { toast.error("Payment verification failed"); setPaying(null); return; }
          await refreshEntitlements();
          toast.success("🎉 AI Suite unlocked!");
          setHasAccess(true);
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

  const startInterview = async (type: string) => {
    if (!user) { navigate("/auth"); return; }
    setStarting(type);
    const { data, error } = await supabase
      .from("ai_interview_sessions")
      .insert({ user_id: user.id, interview_type: type, status: "active", conversation: [] })
      .select()
      .single();
    setStarting(null);
    if (error || !data) { toast.error("Could not start session"); return; }
    navigate(`/ai-tools?session=${data.id}&type=${type}`);
  };

  const pageSeo = (
    <Seo
      title="AI Mock Interviews — Practice DSA & HR Rounds 24/7"
      description="Practice unlimited AI mock interviews: 45-minute DSA technical rounds and 90-minute full placement simulations with instant scored feedback reports."
      path="/mock-interviews"
      image="https://codestudio.pro/og/og-mock-interviews.jpg"
    />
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
            accent="primary"
            title="AI Mock"
            highlight="Interviews"
            subtitle="Practice with an AI interviewer 24/7 — DSA rounds, HR rounds and full placement simulations with instant structured feedback."
            features={[
              "DSA Technical Round (45 min)",
              "Full Placement Simulation (90 min)",
              "HR & behavioural question rounds",
              "Instant AI feedback report",
              "Unlimited interview sessions",
              "Detailed score breakdown & improvement plan",
              "Voice + webcam practice mode",
              "AI Resume Analyzer included free",
            ]}
            price={299}
            originalPrice={998}
            ctaLabel={user ? "Unlock AI Suite — ₹299" : "Sign in to unlock — ₹299"}
            onCta={() => (user ? handlePayment("both", 299) : navigate("/auth"))}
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
          title="Practice Like It's Real."
          highlight="Perform Like a Pro."
          subtitle="An AI interviewer that never sleeps. Pick a round, code and talk through it, and get a scored feedback report the moment you finish."
          accent="primary"
          unlocked
          chips={[
            { icon: InfinityIcon, label: "Unlimited sessions" },
            { icon: Mic, label: "Voice enabled" },
            { icon: Video, label: "Webcam practice" },
            { icon: BarChart3, label: "Scored reports" },
          ]}
        >
          <div className="flex flex-wrap items-center gap-3">
            <Button size="lg" className="h-12 rounded-xl font-bold" onClick={() => startInterview("dsa")}>
              <Zap className="mr-2 h-4 w-4" /> Start a quick DSA round
            </Button>
            <Button size="lg" variant="outline" className="h-12 rounded-xl font-semibold" onClick={() => navigate("/ai-tools")}>
              <Sparkles className="mr-2 h-4 w-4" /> Open full AI Studio
            </Button>
          </div>
        </AIStudioHero>

        <div className="max-w-6xl mx-auto px-4 py-12 space-y-12">
          {/* Round selector */}
          <section>
            <h2 className="mb-1 font-display text-2xl font-bold text-foreground">Choose your round</h2>
            <p className="mb-6 text-sm text-muted-foreground">Every session is graded on correctness, communication and complexity awareness.</p>

            <div className="grid gap-6 md:grid-cols-2">
              {ROUNDS.map((round) => (
                <article
                  key={round.id}
                  className="group relative overflow-hidden rounded-3xl border border-border bg-card/80 p-6 shadow-lg backdrop-blur transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-2xl sm:p-7"
                >
                  <div className={cn("absolute inset-x-0 top-0 h-1 bg-gradient-to-r", round.grad)} />
                  <div className={cn("pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br opacity-10 blur-3xl transition-opacity group-hover:opacity-25", round.grad)} />

                  {"badge" in round && round.badge && (
                    <Badge className="absolute right-5 top-6 border-emerald-500/30 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                      {round.badge}
                    </Badge>
                  )}

                  <div className="relative flex items-center gap-3">
                    <span className={cn("flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg", round.grad)}>
                      <round.icon className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-foreground">{round.title}</h3>
                      <p className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" /> {round.duration}
                      </p>
                    </div>
                  </div>

                  <p className="relative mt-4 text-sm leading-relaxed text-muted-foreground">{round.description}</p>

                  <ul className="relative mt-4 space-y-1.5">
                    {round.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-xs text-foreground">
                        <Shield className="h-3.5 w-3.5 text-primary" /> {h}
                      </li>
                    ))}
                  </ul>

                  <div className="relative mt-4 flex flex-wrap gap-1.5">
                    {round.tags.map((t) => (
                      <span key={t} className="rounded-full border border-border bg-secondary/60 px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                        {t}
                      </span>
                    ))}
                  </div>

                  <Button
                    className={cn("relative mt-6 h-12 w-full rounded-xl bg-gradient-to-r font-bold text-white hover:opacity-90", round.grad)}
                    disabled={starting === round.id}
                    onClick={() => startInterview(round.id)}
                  >
                    {starting === round.id ? (
                      <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Preparing room…</>
                    ) : (
                      <>{round.cta} <ArrowRight className="ml-2 h-4 w-4" /></>
                    )}
                  </Button>
                </article>
              ))}
            </div>
          </section>

          {/* Value grid */}
          <section>
            <h2 className="mb-6 font-display text-2xl font-bold text-foreground">What you get after every session</h2>
            <StudioValueGrid
              accent="primary"
              items={[
                { icon: BarChart3, title: "Scored report", description: "Per-round scores for correctness, communication and complexity, out of 100." },
                { icon: MessageSquare, title: "Answer-by-answer notes", description: "What landed, what didn't, and the exact phrasing a real interviewer wants." },
                { icon: Trophy, title: "Improvement plan", description: "A ranked list of the topics to revise before your next attempt." },
                { icon: InfinityIcon, title: "Unlimited retries", description: "Re-run any round as many times as you want — no per-session charge." },
              ]}
            />
          </section>

          {/* How it works */}
          <section>
            <h2 className="mb-6 font-display text-2xl font-bold text-foreground">How it works</h2>
            <StudioSteps
              accent="primary"
              items={[
                { title: "Choose your round", description: "Pick DSA or the full simulation and the room opens instantly." },
                { title: "Chat & code", description: "Answer out loud or in text and submit code in the built-in editor." },
                { title: "Get your report", description: "A detailed scored feedback report lands the second you finish." },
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
                <p className="mt-1 text-xs text-muted-foreground">Start a DSA round above — it takes 45 minutes.</p>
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
