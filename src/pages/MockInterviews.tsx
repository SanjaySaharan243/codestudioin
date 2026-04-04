import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Bot, Code, Briefcase, ArrowRight, Zap, Clock, Lock, Loader2, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { loadRazorpayScript } from "@/lib/razorpay";

export default function MockInterviews() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [hasAccess, setHasAccess] = useState<boolean | null>(null);
  const [sessions, setSessions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState<string | null>(null);

  useEffect(() => {
    if (!user) { setLoading(false); return; }
    checkAccess();
    fetchSessions();
  }, [user]);

  const checkAccess = async () => {
    const { data } = await supabase
      .from("addon_subscriptions")
      .select("*")
      .eq("user_id", user!.id)
      .in("addon_type", ["mock_interview", "both"])
      .eq("status", "active");
    setHasAccess(!!data && data.length > 0);
    setLoading(false);
  };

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

          await supabase.from("addon_subscriptions").insert({
            user_id: user.id,
            addon_type: addonType,
            payment_id: response.razorpay_payment_id,
            razorpay_order_id: response.razorpay_order_id,
            amount,
            status: "active",
          });
          toast.success("🎉 Access unlocked! You can now use AI Mock Interviews.");
          setHasAccess(true);
          setPaying(null);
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
    const { data, error } = await supabase
      .from("ai_interview_sessions")
      .insert({ user_id: user.id, interview_type: type, status: "active", conversation: [] })
      .select()
      .single();
    if (error || !data) { toast.error("Could not start session"); return; }
    navigate(`/ai-tools?session=${data.id}&type=${type}`);
  };

  if (loading) return <div className="min-h-screen bg-background flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-2xl mx-auto px-4 py-32 text-center">
          <Lock className="w-16 h-16 text-muted-foreground mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-foreground mb-4">Sign In Required</h1>
          <p className="text-muted-foreground mb-8">Please sign in to access AI Mock Interviews.</p>
          <Button onClick={() => navigate("/auth")} size="lg">Sign In <ArrowRight className="w-4 h-4 ml-2" /></Button>
        </div>
        <Footer />
      </div>
    );
  }

  if (!hasAccess) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-3xl mx-auto px-4 py-24">
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Bot className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl font-display font-bold text-foreground mb-4">🎯 AI Mock Interviews</h1>
            <p className="text-lg text-muted-foreground">Practice with an AI interviewer 24/7. Get structured feedback after every session.</p>
          </div>
          <Card className="border-border mb-8">
            <CardContent className="p-8">
              <ul className="space-y-3 mb-8">
                {["DSA Technical Round (45 min)", "Full Placement Simulation (90 min)", "Instant AI Feedback Report", "Unlimited sessions", "Detailed score breakdown"].map((f) => (
                  <li key={f} className="flex items-center gap-3 text-foreground"><Zap className="w-4 h-4 text-primary flex-shrink-0" />{f}</li>
                ))}
              </ul>
              <div className="text-center space-y-4">
                <div>
                  <span className="text-4xl font-bold text-foreground">₹299</span>
                  <span className="text-muted-foreground ml-2">one-time • Lifetime access</span>
                </div>
                <Button size="lg" className="w-full max-w-sm" onClick={() => handlePayment("mock_interview", 299)} disabled={!!paying}>
                  {paying === "mock_interview" ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />Processing...</> : <>Unlock Mock Interviews — ₹299</>}
                </Button>
                <Button variant="outline" size="lg" className="w-full max-w-sm" onClick={() => handlePayment("both", 499)} disabled={!!paying}>
                  {paying === "both" ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />Processing...</> : <>Get Both (Interview + Resume) — ₹499</>}
                </Button>
                <p className="text-xs text-muted-foreground flex items-center justify-center gap-1"><Shield className="w-3 h-3" />7-day full refund, no questions asked</p>
              </div>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4"><Bot className="w-3 h-3 mr-1" /> Mock Interviews</Badge>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Practice Like It's Real. <span className="gradient-text-neon">Perform Like a Pro.</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            AI-powered mock interviews available 24/7. Instant structured feedback after every session.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <Card className="border-border hover:border-primary/40 transition-all hover:-translate-y-1">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-blue-500 rounded-t-lg" />
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-xl bg-gradient-to-r from-primary to-blue-500 text-primary-foreground"><Code className="w-6 h-6" /></div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">DSA Technical Round</h3>
                  <p className="text-sm text-muted-foreground flex items-center gap-1"><Clock className="w-3 h-3" />45 minutes</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-4">Solve DSA problems, discuss complexity, get hints and evaluation from AI interviewer.</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {["Arrays", "Strings", "Trees", "Graphs", "DP", "Recursion"].map((t) => (
                  <span key={t} className="px-2 py-1 text-xs rounded-full bg-secondary text-muted-foreground">{t}</span>
                ))}
              </div>
              <Button className="w-full" onClick={() => startInterview("dsa")}>Start DSA Interview <ArrowRight className="w-4 h-4 ml-2" /></Button>
            </CardContent>
          </Card>

          <Card className="border-border hover:border-primary/40 transition-all hover:-translate-y-1 relative">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-t-lg" />
            <Badge className="absolute top-4 right-4 bg-emerald-500/20 text-emerald-500 border-emerald-500/30">Most Comprehensive</Badge>
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-primary-foreground"><Briefcase className="w-6 h-6" /></div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">Full Placement Simulation</h3>
                  <p className="text-sm text-muted-foreground flex items-center gap-1"><Clock className="w-3 h-3" />90 minutes</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-4">DSA coding round + HR behavioral questions. Closest to the real thing.</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {["DSA", "Communication", "HR", "Problem Solving"].map((t) => (
                  <span key={t} className="px-2 py-1 text-xs rounded-full bg-secondary text-muted-foreground">{t}</span>
                ))}
              </div>
              <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:opacity-90" onClick={() => startInterview("full")}>
                Start Full Simulation <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* How It Works */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            { step: "1", title: "Choose Type", desc: "Pick DSA or Full Simulation and click Start" },
            { step: "2", title: "Chat & Code", desc: "Answer questions, submit code in the built-in editor" },
            { step: "3", title: "Get Report", desc: "Receive a detailed feedback report instantly" },
          ].map((s) => (
            <div key={s.step} className="text-center p-6 rounded-2xl bg-card border border-border">
              <div className="w-10 h-10 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center mx-auto mb-3">{s.step}</div>
              <h4 className="font-bold text-foreground mb-1">{s.title}</h4>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Past Sessions */}
        {sessions.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">Your Previous Sessions</h2>
            <div className="space-y-3">
              {sessions.map((s) => (
                <div key={s.id} className="flex items-center justify-between p-4 rounded-xl bg-card border border-border">
                  <div className="flex items-center gap-4">
                    <Badge variant="outline">{s.interview_type?.toUpperCase()}</Badge>
                    <span className="text-sm text-muted-foreground">{new Date(s.created_at).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    {s.overall_score && <span className="font-bold text-foreground">{s.overall_score}/100</span>}
                    <Badge variant={s.status === "completed" ? "default" : "secondary"}>{s.status}</Badge>
                    {s.status === "completed" && (
                      <Button size="sm" variant="outline" onClick={() => navigate(`/mock-interviews/report/${s.id}`)}>View Report</Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {sessions.length === 0 && hasAccess && (
          <p className="text-center text-muted-foreground py-8">No sessions yet. Start your first mock interview above.</p>
        )}
      </div>
      <Footer />
    </div>
  );
}
