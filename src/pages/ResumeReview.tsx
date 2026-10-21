import { paymentRequest } from "@/lib/paymentClient";
import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { FunctionsHttpError } from "@supabase/supabase-js";
import {
  FileSearch, ArrowRight, Zap, Lock, Loader2, Shield, Gauge, ListChecks, Search, Sparkles, History,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { loadRazorpayScript } from "@/lib/razorpay";
import { AIToolPaywall } from "@/components/ai/AIToolPaywall";
import {
  AIStudioHero, StudioPanel, StudioRunning, StudioSteps, StudioValueGrid, ResumeDropzone,
} from "@/components/ai/AIStudioUI";
import { SpecSeo } from "@/components/Seo";
import { safeErrorMessage } from "@/lib/safeError";
import { AIStudioStepper, StudioTrustProof } from "@/components/ai/AIStudioExtras";
import { AI_STUDIO_STEPS, AI_STUDIO_TRUST_STATS, AI_STUDIO_UNLOCKS, AI_STUDIO_TESTIMONIALS } from "@/config/aiStudio";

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
  const { user, hasAIResumeReviewAccess, refreshEntitlements, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [hasAccess, setHasAccess] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState<string | null>(null);
  const [targetRole, setTargetRole] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [step, setStep] = useState("");
  const [pastReviews, setPastReviews] = useState<any[]>([]);

  useEffect(() => {
    if (authLoading) return;
    if (!user) { setLoading(false); setHasAccess(false); return; }
    setHasAccess(hasAIResumeReviewAccess);
    setLoading(false);
    fetchPastReviews();
  }, [user, authLoading, hasAIResumeReviewAccess]);

  const fetchPastReviews = async () => {
    if (!user) return;
    const { data } = await supabase
      .from("resume_reviews")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });
    if (data) setPastReviews(data);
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
        key: orderData.key_id, amount: orderData.amount, currency: orderData.currency, order_id: orderData.order_id,
        name: "CodeStudio", description: addonType === "both" ? "Mock Interview + Resume Review" : "AI Resume Review",
        prefill: { email: user.email || "", name: user.user_metadata?.name || "" }, theme: { color: "#2563EB" },
        handler: async (response: any) => {
          const verification = await paymentRequest("verify-razorpay-payment", {
            body: { razorpay_order_id: response.razorpay_order_id, razorpay_payment_id: response.razorpay_payment_id, razorpay_signature: response.razorpay_signature, plan_id: addonType, amount, firebase_uid: user.id },
          });
          if (verification.error || !verification.data?.success) { toast.error(verification.error?.message || "Payment verification failed"); setPaying(null); return; }
          try {
            await refreshEntitlements(verification.data.payment_id);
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
        const { extractTextFromFile } = await import("@/lib/pdfExtract");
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
      toast.error(safeErrorMessage(err, "analyze your resume"));
    } finally {
      setAnalyzing(false);
      setStep("");
    }
  };

  if (loading) return <div className="min-h-screen bg-background flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;

  if (!user || !hasAccess) {
    return (
      <div className="min-h-screen bg-background">
      <SpecSeo path="/resume-review" image="https://codestudio.pro/og/og-resume-review.jpg" />
        <Navbar />
        <AIToolPaywall
          eyebrow="Premium AI Suite"
          icon={FileSearch}
          demo="resume"
          accent="emerald"
          title="AI Resume"
          highlight="Review"
          subtitle="Get your resume analyzed by AI in 60 seconds — ATS score, section breakdown, keyword gaps and rewrite suggestions."
          features={[
            "ATS Compatibility Score (0-100)",
            "8-section detailed analysis",
            "Missing keyword detection",
            "Line-by-line rewrite suggestions",
            "Cover letter template",
            "LinkedIn optimization tips",
            "Role-targeted scoring (SDE, Data, QA…)",
            "One month of resume review access",
          ]}
          price={299}
          
          ctaLabel={user ? "Unlock this tool — ₹299/month" : "Sign in to unlock — ₹299/month"}
          onCta={() => (user ? handlePayment("ai-resume-review-monthly", 299) : navigate("/auth"))}
          loading={!!paying}
          footnote={user ? "₹299 provides one month of AI Resume Review access. Renew manually." : "Sign in with Google in 10 seconds, then unlock instantly."}
        />
        <section className="mx-auto max-w-6xl space-y-12 px-4 py-12">
          <StudioTrustProof
            accent="emerald"
            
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
      <SpecSeo path="/resume-review" image="https://codestudio.pro/og/og-resume-review.jpg" />
      <Navbar />
      <main>
        <AIStudioHero
          eyebrow="AI Resume Studio"
          title="Get Your Resume Noticed."
          highlight="Get the Interview."
          subtitle="73% of resumes are rejected by an ATS before a human ever reads them. Upload yours and get every issue, gap and rewrite in about 60 seconds."
          accent="emerald"
          unlocked
          chips={[
            { icon: Gauge, label: "ATS score 0–100" },
            { icon: ListChecks, label: "8-section breakdown" },
            { icon: Sparkles, label: "Rewrite suggestions" },
            { icon: Zap, label: "~60 second analysis" },
          ]}
        />

        <div className="max-w-4xl mx-auto px-4 py-12 space-y-12">
          <StudioPanel
            title="Analyze your resume"
            description="Pick your target role, drop the file, and we'll do the rest."
            icon={FileSearch}
            accent="emerald"
          >
            {analyzing ? (
              <StudioRunning
                accent="emerald"
                step={step}
                note="Keep this tab open — your report opens automatically."
                steps={[
                  "Extracting resume text...",
                  "Creating review...",
                  "AI analyzing your resume...",
                  "Building your report...",
                ]}
              />
            ) : (
              <div className="space-y-6">
                <div>
                  <label htmlFor="target-role" className="mb-2 block text-sm font-semibold text-foreground">
                    What role are you applying for?
                  </label>
                  <select
                    id="target-role"
                    value={targetRole}
                    onChange={(e) => setTargetRole(e.target.value)}
                    className="min-h-11 w-full rounded-xl border border-border bg-secondary/60 p-3 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="">Select a role…</option>
                    {roles.map((r) => <option key={r} value={r}>{r}</option>)}
                  </select>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Scoring is tuned per role — keyword expectations differ for SDE vs Data roles.
                  </p>
                </div>

                <div>
                  <span className="mb-2 block text-sm font-semibold text-foreground">Upload your resume</span>
                  <ResumeDropzone file={file} onFile={setFile} accent="emerald" />
                </div>

                <Button
                  size="lg"
                  className="h-12 w-full rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 font-bold text-white hover:opacity-90"
                  disabled={!file || !targetRole}
                  onClick={handleAnalyze}
                >
                  Analyze my resume <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                  <Shield className="h-3.5 w-3.5" /> Your resume is only used to generate your report.
                </p>
              </div>
            )}
          </StudioPanel>

          <section>
            <h2 className="mb-6 font-display text-2xl font-bold text-foreground">What your report includes</h2>
            <StudioValueGrid
              accent="emerald"
              items={[
                { icon: Gauge, title: "ATS score", description: "A 0–100 compatibility score with the exact parsing issues that cost you points." },
                { icon: ListChecks, title: "Section audit", description: "Summary, skills, experience, projects and education reviewed one by one." },
                { icon: Search, title: "Keyword gaps", description: "The role-specific keywords recruiters filter on that your resume is missing." },
                { icon: Sparkles, title: "Stronger bullets", description: "Rewritten bullet points with action verbs and quantified impact." },
              ]}
            />
          </section>

          <section>
            <h2 className="mb-6 font-display text-2xl font-bold text-foreground">How it works</h2>
            <StudioSteps
              accent="emerald"
              items={[
                { title: "Pick your role", description: "Scoring adapts to the role you're targeting." },
                { title: "Upload your resume", description: "Text-based PDF or TXT — parsed right in your browser." },
                { title: "Read your report", description: "Score, gaps and rewrites, ready to apply the same day." },
              ]}
            />
          </section>

          <StudioPanel
            title="Your past reviews"
            description={pastReviews.length ? `${pastReviews.length} report${pastReviews.length > 1 ? "s" : ""} saved` : "No reports yet"}
            icon={History}
            accent="emerald"
          >
            {pastReviews.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border bg-secondary/20 p-8 text-center">
                <FileSearch className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
                <p className="text-sm font-medium text-foreground">No reviews yet.</p>
                <p className="mt-1 text-xs text-muted-foreground">Upload a resume above to generate your first report.</p>
              </div>
            ) : (
              <ul className="space-y-3">
                {pastReviews.map((r) => (
                  <li
                    key={r.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-secondary/30 p-4 transition-colors hover:bg-secondary/50"
                  >
                    <div className="flex items-center gap-3">
                      <Badge variant="outline">{r.target_role}</Badge>
                      <span className="text-sm text-muted-foreground">{new Date(r.created_at).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant={r.status === "completed" ? "default" : "secondary"}>{r.status}</Badge>
                      {r.status === "completed" && (
                        <Button size="sm" variant="outline" className="min-h-11 rounded-xl" onClick={() => navigate(`/resume-review/results/${r.id}`)}>
                          View results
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
        <AIStudioStepper steps={AI_STUDIO_STEPS} accent="emerald" activeId="resume-review" />
        <StudioTrustProof
          accent="emerald"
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

