import { paymentRequest } from "@/lib/paymentClient";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { FunctionsHttpError } from "@supabase/supabase-js";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, Loader2, Sparkles, Check, Lock, ArrowRight, Target, Brain, MessageSquare, Building2, Code2, Calendar, User, Zap, ListChecks } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { loadRazorpayScript } from "@/lib/razorpay";
import { AIToolPaywall } from "@/components/ai/AIToolPaywall";
import {
  AIStudioHero, StudioPanel, StudioRunning, StudioSteps, StudioValueGrid, ResumeDropzone,
} from "@/components/ai/AIStudioUI";
import { SpecSeo } from "@/components/Seo";
import { safeErrorMessage } from "@/lib/safeError";
import { AIStudioStepper, StudioTrustProof } from "@/components/ai/AIStudioExtras";
import { AI_STUDIO_STEPS, AI_STUDIO_TRUST_STATS, AI_STUDIO_UNLOCKS, AI_STUDIO_TESTIMONIALS } from "@/config/aiStudio";

const KIT_PRICE = 299;


const ROLES = ["Software Engineer", "SDE", "Frontend Developer", "Backend Developer", "Full Stack Developer", "Data Analyst", "Data Scientist", "ML Engineer", "DevOps Engineer", "Mobile Developer", "Other"];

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

type Kit = {
  summary: { yearsOfExperience: string; primaryStack: string[]; topProjects: string[]; atsScore: number; strengths: string[]; gaps: string[] };
  resumeQuestions: { question: string; why: string; sampleAnswer: string }[];
  technicalQuestions: { topic: string; question: string; difficulty: string; answer: string }[];
  behavioralQuestions: { question: string; starHint: string }[];
  systemDesign: { problem: string; hints: string[] }[];
  codingProblems: { title: string; difficulty: string; topic: string; leetcodeUrl: string }[];
  roleSpecific: { question: string; answer: string }[];
  hrQuestions: { question: string; sampleAnswer: string }[];
  studyPlan: { week1: string[]; week2: string[]; week3: string[]; week4: string[] };
};

export default function ResumeInterviewKit() {
  const { user, hasAIInterviewPrepKitAccess, refreshEntitlements, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [targetRole, setTargetRole] = useState("Software Engineer");
  const [loading, setLoading] = useState(false);
  const [paying, setPaying] = useState(false);
  const [step, setStep] = useState("");
  const [kit, setKit] = useState<Kit | null>(null);

  const hasProAccess = hasAIInterviewPrepKitAccess;

  const handleBuy = async () => {
    if (!user) { navigate("/auth"); return; }
    setPaying(true);
    try {
      const loaded = await loadRazorpayScript();
      if (!loaded) { toast.error("Payment system failed to load"); setPaying(false); return; }
      const { data: orderData, error } = await paymentRequest("create-razorpay-order", {
        body: { amount: KIT_PRICE, plan_id: "ai-interview-prep-kit-monthly", user_id: user.id, user_email: user.email, user_name: user.user_metadata?.name || "" },
      });
      if (error || !orderData) { toast.error("Failed to create order"); setPaying(false); return; }
      const options = {
        key: orderData.key_id, amount: orderData.amount, currency: orderData.currency, order_id: orderData.order_id,
        name: "CodeStudio", description: "Resume Interview Kit (1 month)",
        prefill: { email: user.email || "", name: user.user_metadata?.name || "" },
        theme: { color: "#2563EB" },
        handler: async (response: any) => {
          const verification = await paymentRequest("verify-razorpay-payment", {
            body: {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              plan_id: "ai-interview-prep-kit-monthly",
              amount: KIT_PRICE,
              firebase_uid: user.id,
            },
          });
          if (verification.error || !verification.data?.success) { toast.error(verification.error?.message || "Payment verification failed"); setPaying(false); return; }
          try {
            await refreshEntitlements(verification.data.payment_id);
          } catch (error) {
            toast.error(error instanceof Error ? error.message : "Could not refresh access. Do not pay again.");
            setPaying(false);
            return;
          }
          toast.success("🎉 Resume Interview Kit unlocked!");
          setPaying(false);
        },
        modal: { ondismiss: () => setPaying(false) },
      };
      const razorpay = new window.Razorpay(options);
      razorpay.on("payment.failed", () => { toast.error("Payment failed."); setPaying(false); });
      razorpay.open();
    } catch { toast.error("Payment error"); setPaying(false); }
  };


  const handleGenerate = async () => {
    if (!user) { navigate("/auth"); return; }
    if (!hasProAccess) { handleBuy(); return; }
    if (!file) { toast.error("Please upload your resume"); return; }
    setLoading(true);
    try {
      setStep("Extracting text from your resume...");
      const { extractTextFromFile } = await import("@/lib/pdfExtract");
      const raw = await extractTextFromFile(file);
      const cleanText = raw.replace(/\s+/g, " ").trim().substring(0, 8000);
      if (cleanText.length < 100) throw new Error("Not enough text. Upload a text-based PDF or TXT.");

      setStep("AI is building your personalized interview kit...");
      const { data, error } = await supabase.functions.invoke("resume-interview-kit", {
        body: { resumeText: cleanText, targetRole },
      });
      if (error) throw new Error(await getFunctionErrorMessage(error, "Failed to generate kit"));
      if (data?.error) throw new Error(data.error);
      if (!data?.kit) throw new Error("Empty response");

      setKit(data.kit as Kit);
      toast.success("✅ Your kit is ready!");
    } catch (err: any) {
      toast.error(safeErrorMessage(err, "generate your interview kit"));
    } finally {
      setLoading(false);
      setStep("");
    }
  };

  const PageHead = (
    <SpecSeo path="/resume-interview-kit" image="https://codestudio.pro/og/og-resume-interview-kit.jpg" />
  );


  if (authLoading) return <div className="min-h-screen bg-background flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;

  if (!kit && !hasProAccess) {
    return (
      <div className="min-h-screen bg-background">
        {PageHead}
        <Navbar />
        <AIToolPaywall
          eyebrow="AI-Powered · Personalized"
          icon={Brain}
          demo="kit"
          accent="violet"
          title="Resume Interview"
          highlight="Kit"
          subtitle="Upload your resume and get a fully personalized interview prep kit built around your own projects, stack and target role."
          features={[
            "Resume-specific interview questions",
            "Technical questions from your stack",
            "Behavioral & HR question bank",
            "System design prompts for your projects",
            "Targeted coding problems to practice",
            "4-week personalized study plan",
            "Project deep-dive talking points",
            "Regenerate for any target role",
          ]}
          price={KIT_PRICE}
          
          ctaLabel={`Unlock Resume Interview — ₹${KIT_PRICE}/month`}
          onCta={handleBuy}
          loading={paying}
          footnote={`₹${KIT_PRICE}/month · renew manually.`}
          includedNote="Included with Yearly (₹499/year) and Lifetime (₹999 one-time)."
        />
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

  if (!kit) {
    return (
      <div className="min-h-screen bg-background">
        {PageHead}
        <Navbar />
        <main>
          <AIStudioHero
            eyebrow="AI-Powered · Personalized"
            title="Resume Interview Kit."
            highlight="Built from your resume."
            subtitle="Upload your resume once and get a complete prep kit around your own projects and stack — resume questions, technical rounds, system design, coding sets and a 4-week plan."
            accent="violet"
            unlocked={hasProAccess}
            chips={[
              { icon: Brain, label: "8 question banks" },
              { icon: Calendar, label: "4-week study plan" },
              { icon: Zap, label: "Ready in ~30 seconds" },
              { icon: Target, label: "Role-targeted" },
            ]}
          />

          <div className="max-w-4xl mx-auto px-4 py-12 space-y-12">
            <StudioPanel
              title="Build your kit"
              description="Pick the role you're targeting and drop your resume in."
              icon={Sparkles}
              accent="violet"
            >
              {loading ? (
                <StudioRunning
                  accent="violet"
                  step={step}
                  note="This takes 20–40 seconds — keep this tab open."
                  steps={[
                    "Extracting text from your resume...",
                    "AI is building your personalized interview kit...",
                  ]}
                />
              ) : (
                <div className="space-y-6">
                  <div>
                    <label htmlFor="kit-role" className="mb-2 block text-sm font-semibold text-foreground">Target role</label>
                    <select
                      id="kit-role"
                      value={targetRole}
                      onChange={(e) => setTargetRole(e.target.value)}
                      className="min-h-11 w-full rounded-xl border border-border bg-secondary/60 p-3 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                    </select>
                  </div>

                  <div>
                    <span className="mb-2 block text-sm font-semibold text-foreground">Upload resume</span>
                    <ResumeDropzone file={file} onFile={setFile} accent="violet" accept=".pdf,.txt" hint="PDF or TXT · text-based files only" />
                  </div>

                  {hasProAccess ? (
                    <>
                      <Button
                        size="lg"
                        className="h-12 w-full rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-600 font-bold text-white hover:opacity-90"
                        onClick={handleGenerate}
                        disabled={!file}
                      >
                        Generate my kit <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                      <p className="text-center text-xs text-muted-foreground">Unlocked — generate unlimited kits.</p>
                    </>
                  ) : (
                    <>
                      <Button
                        size="lg"
                        className="h-12 w-full rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-600 font-bold text-white hover:opacity-90"
                        onClick={() => navigate("/premium-vault")}
                        disabled={paying}
                      >
                        {paying ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Lock className="mr-2 h-4 w-4" />}
                        Unlock with Yearly ₹499 or Lifetime ₹999
                      </Button>
                      <p className="text-center text-xs text-muted-foreground">
                        Included with Yearly (₹499/year) and Lifetime (₹999 one-time).
                      </p>
                    </>
                  )}
                </div>
              )}
            </StudioPanel>

            <section>
              <h2 className="mb-6 font-display text-2xl font-bold text-foreground">What lands in your kit</h2>
              <StudioValueGrid
                accent="violet"
                items={[
                  { icon: User, title: "Resume questions", description: "The exact follow-ups interviewers will ask about your bullets and projects." },
                  { icon: Brain, title: "Technical bank", description: "Questions drawn from your own stack, with model answers." },
                  { icon: Building2, title: "System design", description: "Design prompts based on the projects already on your resume." },
                  { icon: ListChecks, title: "4-week plan", description: "A week-by-week schedule covering every gap we spot." },
                ]}
              />
            </section>

            <section>
              <h2 className="mb-6 font-display text-2xl font-bold text-foreground">How it works</h2>
              <StudioSteps
                accent="violet"
                items={[
                  { title: "Pick your role", description: "Question mix and difficulty adapt to the role." },
                  { title: "Upload your resume", description: "Parsed in your browser — text-based PDF or TXT." },
                  { title: "Practice the kit", description: "8 tabs of questions plus a 4-week study plan." },
                ]}
              />
            </section>
          </div>
        <section className="mx-auto max-w-6xl space-y-12 px-4 py-12">
          <AIStudioStepper steps={AI_STUDIO_STEPS} accent="violet" activeId="resume-interview-kit" />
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
  }


  // Results
  const s = kit.summary;
  const Locked = ({ label }: { label: string }) => (
    <div className="relative">
      <div className="absolute inset-0 backdrop-blur-md bg-background/70 z-10 rounded-xl flex flex-col items-center justify-center p-6 text-center">
        <Lock className="w-8 h-8 text-primary mb-2" />
        <p className="font-bold text-foreground mb-1">Unlock {label}</p>
        <p className="text-sm text-muted-foreground mb-3">₹{KIT_PRICE}/month</p>
        <Button size="sm" onClick={() => navigate("/premium-vault")} disabled={paying}>Unlock Now</Button>

      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {PageHead}
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">Your Interview Kit</h1>
            <p className="text-muted-foreground">Personalized for <span className="text-foreground font-medium">{targetRole}</span></p>
          </div>
          <Button variant="outline" onClick={() => { setKit(null); setFile(null); }}>Generate Another</Button>
        </div>

        {/* Summary — always free */}
        <Card className="border-border mb-6">
          <CardContent className="p-6">
            <div className="grid md:grid-cols-4 gap-4">
              <div>
                <p className="text-xs uppercase text-muted-foreground mb-1">ATS Score</p>
                <p className="text-3xl font-bold text-emerald-500">{s?.atsScore ?? "—"}<span className="text-lg text-muted-foreground">/100</span></p>
              </div>
              <div>
                <p className="text-xs uppercase text-muted-foreground mb-1">Experience</p>
                <p className="font-semibold text-foreground">{s?.yearsOfExperience || "—"}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-xs uppercase text-muted-foreground mb-1">Primary Stack</p>
                <div className="flex flex-wrap gap-1">
                  {s?.primaryStack?.map((t) => <Badge key={t} variant="secondary">{t}</Badge>)}
                </div>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4 mt-4 pt-4 border-t border-border">
              <div>
                <p className="text-sm font-semibold text-emerald-500 mb-2">Strengths</p>
                <ul className="space-y-1 text-sm text-foreground">
                  {s?.strengths?.map((x, i) => <li key={i} className="flex gap-2"><Check className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />{x}</li>)}
                </ul>
              </div>
              <div>
                <p className="text-sm font-semibold text-amber-500 mb-2">Gaps to Address</p>
                <ul className="space-y-1 text-sm text-foreground">
                  {s?.gaps?.map((x, i) => <li key={i} className="flex gap-2"><Target className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />{x}</li>)}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="resume">
          <TabsList className="flex flex-wrap h-auto">
            <TabsTrigger value="resume"><User className="w-3 h-3 mr-1" />Resume Qs</TabsTrigger>
            <TabsTrigger value="technical"><Brain className="w-3 h-3 mr-1" />Technical</TabsTrigger>
            <TabsTrigger value="behavioral"><MessageSquare className="w-3 h-3 mr-1" />Behavioral</TabsTrigger>
            <TabsTrigger value="system"><Building2 className="w-3 h-3 mr-1" />System Design</TabsTrigger>
            <TabsTrigger value="coding"><Code2 className="w-3 h-3 mr-1" />Coding</TabsTrigger>
            <TabsTrigger value="role">Role-Specific</TabsTrigger>
            <TabsTrigger value="hr">HR</TabsTrigger>
            <TabsTrigger value="plan"><Calendar className="w-3 h-3 mr-1" />4-Week Plan</TabsTrigger>
          </TabsList>

          {/* Resume Qs — first 2 free, rest gated */}
          <TabsContent value="resume" className="mt-4">
            <div className="space-y-3">
              {kit.resumeQuestions?.slice(0, 2).map((q, i) => (
                <Card key={i} className="border-border"><CardContent className="p-5">
                  <p className="font-semibold text-foreground mb-1">{i + 1}. {q.question}</p>
                  <p className="text-xs text-muted-foreground italic mb-2">Why they ask: {q.why}</p>
                  <p className="text-sm text-foreground/90"><span className="font-medium">Sample:</span> {q.sampleAnswer}</p>
                </CardContent></Card>
              ))}
              {kit.resumeQuestions?.length > 2 && (
                hasProAccess ? kit.resumeQuestions.slice(2).map((q, i) => (
                  <Card key={i + 2} className="border-border"><CardContent className="p-5">
                    <p className="font-semibold text-foreground mb-1">{i + 3}. {q.question}</p>
                    <p className="text-xs text-muted-foreground italic mb-2">Why they ask: {q.why}</p>
                    <p className="text-sm text-foreground/90"><span className="font-medium">Sample:</span> {q.sampleAnswer}</p>
                  </CardContent></Card>
                )) : (
                  <div className="relative min-h-[300px]">
                    <div className="space-y-3 blur-sm select-none pointer-events-none">
                      {kit.resumeQuestions.slice(2).map((q, i) => (
                        <Card key={i} className="border-border"><CardContent className="p-5">
                          <p className="font-semibold">{q.question}</p>
                          <p className="text-sm">{q.sampleAnswer.substring(0, 200)}...</p>
                        </CardContent></Card>
                      ))}
                    </div>
                    <Locked label={`${kit.resumeQuestions.length - 2} More Resume Questions`} />
                  </div>
                )
              )}
            </div>
          </TabsContent>

          {[
            { key: "technical", items: kit.technicalQuestions, label: "Technical Questions", render: (q: any, i: number) => (
              <Card key={i} className="border-border"><CardContent className="p-5">
                <div className="flex items-center gap-2 mb-2"><Badge variant="outline">{q.topic}</Badge><Badge>{q.difficulty}</Badge></div>
                <p className="font-semibold text-foreground mb-2">{q.question}</p>
                <p className="text-sm text-foreground/90">{q.answer}</p>
              </CardContent></Card>
            )},
            { key: "behavioral", items: kit.behavioralQuestions, label: "Behavioral Questions", render: (q: any, i: number) => (
              <Card key={i} className="border-border"><CardContent className="p-5">
                <p className="font-semibold text-foreground mb-2">{q.question}</p>
                <p className="text-sm text-muted-foreground italic">STAR hint: {q.starHint}</p>
              </CardContent></Card>
            )},
            { key: "system", items: kit.systemDesign, label: "System Design", render: (q: any, i: number) => (
              <Card key={i} className="border-border"><CardContent className="p-5">
                <p className="font-semibold text-foreground mb-2">{q.problem}</p>
                <ul className="space-y-1 text-sm text-foreground/90">
                  {q.hints?.map((h: string, j: number) => <li key={j} className="flex gap-2"><Target className="w-3 h-3 text-primary mt-1 flex-shrink-0" />{h}</li>)}
                </ul>
              </CardContent></Card>
            )},
            { key: "coding", items: kit.codingProblems, label: "Coding Problems", render: (q: any, i: number) => (
              <Card key={i} className="border-border"><CardContent className="p-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-foreground">{q.title}</p>
                  <div className="flex gap-2 mt-1"><Badge variant="outline">{q.topic}</Badge><Badge>{q.difficulty}</Badge></div>
                </div>
                <a href={q.leetcodeUrl} target="_blank" rel="noopener noreferrer" className="text-primary text-sm font-medium hover:underline flex-shrink-0">Solve →</a>
              </CardContent></Card>
            )},
            { key: "role", items: kit.roleSpecific, label: "Role-Specific Questions", render: (q: any, i: number) => (
              <Card key={i} className="border-border"><CardContent className="p-5">
                <p className="font-semibold text-foreground mb-2">{q.question}</p>
                <p className="text-sm text-foreground/90">{q.answer}</p>
              </CardContent></Card>
            )},
            { key: "hr", items: kit.hrQuestions, label: "HR Questions", render: (q: any, i: number) => (
              <Card key={i} className="border-border"><CardContent className="p-5">
                <p className="font-semibold text-foreground mb-2">{q.question}</p>
                <p className="text-sm text-foreground/90"><span className="font-medium">Sample:</span> {q.sampleAnswer}</p>
              </CardContent></Card>
            )},
          ].map((tab) => (
            <TabsContent key={tab.key} value={tab.key} className="mt-4">
              {hasProAccess ? (
                <div className="space-y-3">{tab.items?.map((it: any, i: number) => tab.render(it, i))}</div>
              ) : (
                <div className="relative min-h-[400px]">
                  <div className="space-y-3 blur-sm select-none pointer-events-none">
                    {tab.items?.slice(0, 3).map((it: any, i: number) => tab.render(it, i))}
                  </div>
                  <Locked label={tab.label} />
                </div>
              )}
            </TabsContent>
          ))}

          <TabsContent value="plan" className="mt-4">
            {hasProAccess ? (
              <div className="grid md:grid-cols-2 gap-4">
                {(["week1", "week2", "week3", "week4"] as const).map((wk, i) => (
                  <Card key={wk} className="border-border"><CardContent className="p-5">
                    <p className="font-bold text-foreground mb-3">Week {i + 1}</p>
                    <ul className="space-y-2 text-sm text-foreground/90">
                      {kit.studyPlan?.[wk]?.map((t, j) => (
                        <li key={j} className="flex gap-2"><Check className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />{t}</li>
                      ))}
                    </ul>
                  </CardContent></Card>
                ))}
              </div>
            ) : (
              <div className="relative min-h-[400px]">
                <div className="grid md:grid-cols-2 gap-4 blur-sm select-none pointer-events-none">
                  {["Week 1", "Week 2", "Week 3", "Week 4"].map((w) => (
                    <Card key={w} className="border-border"><CardContent className="p-5"><p className="font-bold">{w}</p><p className="text-sm">Personalized daily tasks...</p></CardContent></Card>
                  ))}
                </div>
                <Locked label="4-Week Study Plan" />
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
      <Footer />
    </div>
  );
}
