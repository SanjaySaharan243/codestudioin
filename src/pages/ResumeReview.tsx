import { useState, useEffect, useRef } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { FunctionsHttpError } from "@supabase/supabase-js";
import { FileSearch, Upload, ArrowRight, Zap, Lock, Loader2, Shield, Check, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { loadRazorpayScript } from "@/lib/razorpay";
import { extractTextFromFile } from "@/lib/pdfExtract";

const roles = ["SDE", "Data Analyst", "Full Stack Developer", "ML Engineer", "DevOps Engineer", "Business Analyst", "Other"];

async function getFunctionErrorMessage(error: unknown, fallback: string) {
  if (error instanceof FunctionsHttpError) {
    try {
      const details = await error.context.json();
      return details?.error || fallback;
    } catch {
      try {
        return (await error.context.text()) || fallback;
      } catch {
        return fallback;
      }
    }
  }
  return error instanceof Error ? error.message : fallback;
}

export default function ResumeReview() {
  const { user, isOwner, isPremium } = useAuth();
  const navigate = useNavigate();
  const [hasAccess, setHasAccess] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState<string | null>(null);
  const [targetRole, setTargetRole] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [step, setStep] = useState("");
  const [pastReviews, setPastReviews] = useState<any[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!user) { setLoading(false); return; }
    checkAccess();
    fetchPastReviews();
  }, [user]);

  const checkAccess = async () => {
    if (isOwner || isPremium) { setHasAccess(true); setLoading(false); return; }
    const { data } = await supabase
      .from("addon_subscriptions")
      .select("id")
      .eq("user_id", user!.id)
      .in("addon_type", ["mock_interview", "resume_review", "both", "ai_suite"])
      .eq("status", "active");
    setHasAccess(!!data && data.length > 0);
    setLoading(false);
  };

  const fetchPastReviews = async () => {
    const { data } = await supabase
      .from("resume_reviews")
      .select("*")
      .eq("user_id", user!.id)
      .order("created_at", { ascending: false });
    if (data) setPastReviews(data);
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
        key: orderData.key_id, amount: orderData.amount, currency: orderData.currency, order_id: orderData.order_id,
        name: "CodeStudio", description: addonType === "both" ? "Mock Interview + Resume Review" : "AI Resume Review",
        prefill: { email: user.email || "", name: user.user_metadata?.name || "" }, theme: { color: "#2563EB" },
        handler: async (response: any) => {
          await supabase.functions.invoke("verify-razorpay-payment", {
            body: { razorpay_order_id: response.razorpay_order_id, razorpay_payment_id: response.razorpay_payment_id, razorpay_signature: response.razorpay_signature, plan_id: addonType, amount, firebase_uid: user.id },
          });
          await supabase.from("addon_subscriptions").insert({ user_id: user.id, addon_type: addonType, payment_id: response.razorpay_payment_id, razorpay_order_id: response.razorpay_order_id, amount, status: "active" });
          toast.success("🎉 AI Suite unlocked!");
          setHasAccess(true);
          setPaying(null);
          navigate("/ai-tools");
        },
        modal: { ondismiss: () => setPaying(null) },
      };
      const razorpay = new window.Razorpay(options);
      razorpay.on("payment.failed", () => { toast.error("Payment failed."); setPaying(null); });
      razorpay.open();
    } catch { toast.error("Payment error"); setPaying(null); }
  };

  const handleAnalyze = async () => {
    if (!file || !targetRole || !user) return;
    setAnalyzing(true);
    try {
      setStep("Extracting resume text...");
      let cleanText = "";
      try {
        const raw = await extractTextFromFile(file);
        cleanText = raw.replace(/[^\x20-\x7E\n\r\t]/g, " ").replace(/\s+/g, " ").trim();
      } catch (e: any) {
        throw new Error("Could not read your resume file. Please upload a text-based PDF or TXT.");
      }
      cleanText = cleanText.substring(0, 8000);
      if (cleanText.length < 100) throw new Error("Not enough text extracted from your resume. Please upload a text-based PDF or a TXT file.");

      setStep("Creating review...");
      const { data: review, error: insertErr } = await supabase
        .from("resume_reviews")
        .insert({ user_id: user.id, target_role: targetRole, resume_text: cleanText, tier: "full", status: "pending" })
        .select()
        .single();
      if (insertErr || !review) throw new Error("Failed to create review");

      setStep("AI analyzing your resume...");
      const { data: result, error: fnErr } = await supabase.functions.invoke("ai-resume-review", {
        body: { resumeText: cleanText, action: "review" },
      });
      if (fnErr) throw new Error(await getFunctionErrorMessage(fnErr, "AI analysis failed"));
      const responseText: string = result?.feedback || result?.response || "";
      if (!responseText) throw new Error("AI returned an empty response. Please try again.");

      await supabase.from("resume_reviews").update({ analysis_result: { raw_feedback: responseText }, status: "completed" }).eq("id", review.id);

      setStep("Building your report...");
      toast.success("✅ Your report is ready!");
      navigate(`/resume-review/results/${review.id}`);
    } catch (err: any) {
      toast.error(err.message || "Something went wrong. Please try again.");
    } finally {
      setAnalyzing(false);
      setStep("");
    }
  };

  if (loading) return <div className="min-h-screen bg-background flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;

  if (!user) {
    return (
      <div className="min-h-screen bg-background"><Navbar />
        <div className="max-w-2xl mx-auto px-4 py-32 text-center">
          <Lock className="w-16 h-16 text-muted-foreground mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-foreground mb-4">Sign In Required</h1>
          <p className="text-muted-foreground mb-8">Please sign in to access AI Resume Review.</p>
          <Button onClick={() => navigate("/auth")} size="lg">Sign In</Button>
        </div><Footer /></div>
    );
  }

  if (!hasAccess) {
    return (
      <div className="min-h-screen bg-background"><Navbar />
        <div className="max-w-3xl mx-auto px-4 py-24">
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6"><FileSearch className="w-8 h-8 text-emerald-500" /></div>
            <h1 className="text-4xl font-display font-bold text-foreground mb-4">📄 AI Resume Review</h1>
            <p className="text-lg text-muted-foreground">Get your resume analyzed by AI in 60 seconds. ATS score, section breakdown, keyword gaps, rewrite suggestions.</p>
          </div>
          <Card className="border-border mb-8"><CardContent className="p-8">
            <ul className="space-y-3 mb-8">
              {["ATS Compatibility Score (0-100)", "8-section detailed analysis", "Missing keyword detection", "Line-by-line rewrite suggestions", "Cover letter template", "LinkedIn optimization tips"].map((f) => (
                <li key={f} className="flex items-center gap-3 text-foreground"><Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />{f}</li>
              ))}
            </ul>
            <div className="text-center space-y-4">
              <div>
                <span className="text-4xl font-bold text-foreground">₹299</span>
                <span className="text-muted-foreground ml-2 line-through">₹998</span>
                <span className="ml-2 text-sm text-emerald-500 font-semibold">Lifetime access</span>
              </div>
              <p className="text-sm text-muted-foreground">One subscription unlocks the full AI Suite — Resume Analyzer <b>and</b> Mock Interviews.</p>
              <Button size="lg" className="w-full max-w-sm bg-emerald-600 hover:bg-emerald-700" onClick={() => handlePayment("both", 299)} disabled={!!paying}>
                {paying === "both" ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />Processing...</> : "Unlock AI Suite — ₹299"}
              </Button>
              <p className="text-xs text-muted-foreground">After payment you'll be taken to the AI Studio at /ai-tools.</p>
            </div>
          </CardContent></Card>
        </div><Footer /></div>
    );
  }

  return (
    <div className="min-h-screen bg-background"><Navbar />
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4"><FileSearch className="w-3 h-3 mr-1" /> Resume Review</Badge>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Get Your Resume <span className="gradient-text-neon">Noticed</span>. Get the Interview.
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            73% of resumes are rejected by ATS before a human reads them. Our AI catches every issue instantly.
          </p>
        </div>

        <Card className="border-border mb-12"><CardContent className="p-8">
          {analyzing ? (
            <div className="text-center py-12">
              <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
              <p className="text-lg font-medium text-foreground mb-2">{step}</p>
              <div className="w-64 mx-auto bg-secondary rounded-full h-2 overflow-hidden">
                <div className="bg-primary h-full rounded-full animate-pulse" style={{ width: "60%" }} />
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">What role are you applying for?</label>
                <select value={targetRole} onChange={(e) => setTargetRole(e.target.value)} className="w-full p-3 rounded-xl bg-secondary border border-border text-foreground">
                  <option value="">Select a role...</option>
                  {roles.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Upload your resume</label>
                <div
                  onClick={() => fileRef.current?.click()}
                  className="border-2 border-dashed border-border rounded-2xl p-8 text-center cursor-pointer hover:border-primary/50 transition-colors"
                >
                  <input ref={fileRef} type="file" accept=".pdf,.txt,.doc,.docx" className="hidden" onChange={(e) => setFile(e.target.files?.[0] || null)} />
                  {file ? (
                    <div className="flex items-center justify-center gap-3">
                      <FileText className="w-8 h-8 text-emerald-500" />
                      <div className="text-left">
                        <p className="font-medium text-foreground">{file.name}</p>
                        <p className="text-sm text-muted-foreground">{(file.size / 1024).toFixed(0)} KB</p>
                      </div>
                      <Check className="w-5 h-5 text-emerald-500" />
                    </div>
                  ) : (
                    <>
                      <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                      <p className="text-foreground font-medium">Drop your resume here</p>
                      <p className="text-sm text-muted-foreground">or click to browse (PDF, TXT, DOC)</p>
                    </>
                  )}
                </div>
              </div>
              <Button className="w-full" size="lg" disabled={!file || !targetRole} onClick={handleAnalyze}>
                Analyze My Resume <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}
        </CardContent></Card>

        {pastReviews.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">Your Past Reviews</h2>
            <div className="space-y-3">
              {pastReviews.map((r) => (
                <div key={r.id} className="flex items-center justify-between p-4 rounded-xl bg-card border border-border">
                  <div className="flex items-center gap-4">
                    <Badge variant="outline">{r.target_role}</Badge>
                    <span className="text-sm text-muted-foreground">{new Date(r.created_at).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Badge variant={r.status === "completed" ? "default" : "secondary"}>{r.status}</Badge>
                    {r.status === "completed" && (
                      <Button size="sm" variant="outline" onClick={() => navigate(`/resume-review/results/${r.id}`)}>View Results</Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div><Footer /></div>
  );
}
