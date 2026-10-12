import { MonthlyToolButton } from "@/components/ai/MonthlyToolButton";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowUp, Plus, FileText, X, FileSearch, Mic, ShieldCheck, Layers, ArrowUpRight, Loader2, Sparkles, Code2, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { R2IAnalysis } from "@/components/r2i/R2IAnalysis";
import { r2iPlanSchema, r2iProjectSchema, normalizeProject, type R2IPlan, type R2IProject } from "@/lib/r2i/schema";
import { R2IMark } from "@/components/r2i/R2IMark";

const suggestions: Record<string, string[]> = {
  Recommended: ["Prepare for the questions my resume will trigger", "Help me defend my projects in an interview", "Review my resume for my target role"],
  "Resume review": ["Review my resume for my target role", "Find gaps in my project descriptions", "Check my resume for ATS readiness"],
  "Project defense": ["Help me defend my projects in an interview", "Prepare architecture and trade-off questions", "Practice explaining my most challenging project"],
  "Interview prep": ["Prepare for the questions my resume will trigger", "Start a full technical and behavioral interview", "Build a personalized question bank"],
};
const title = "R2I AI — Resume to Interview Intelligence | CodeStudio";
const description = "Your CodeStudio resume-to-interview workspace. Prepare your projects, review your resume and practice personalized interview questions.";
export const Route = createFileRoute("/r2i-ai")({
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: "https://codestudio.pro/r2i-ai" }] }),
  component: R2IPage,
});

function R2IPage() {
  const { user, hasR2IAccess } = useAuth();
  const [plan, setPlan] = useState<R2IPlan | null>(null);
  const [projects, setProjects] = useState<Record<number, R2IProject>>({});
  const [generating, setGenerating] = useState(false);
  const [stage, setStage] = useState("");
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  useEffect(() => () => abortRef.current?.abort(), []);
  const [tab, setTab] = useState("Recommended");
  const [prompt, setPrompt] = useState("");
  const [filename, setFilename] = useState("");
  const [resume, setResume] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const upload = async (file?: File) => {
    if (!file) return;
    setBusy(true); setError(""); setSubmitted(false); setResume(""); setFilename(""); setPlan(null); setProjects({});
    try {
      const { extractTextFromFile } = await import("@/lib/pdfExtract");
      const text = await extractTextFromFile(file);
      if (!text) throw new Error("No readable text found. Try a text-based PDF, DOCX or TXT file.");
      setResume(text); setFilename(file.name);
    } catch (e) { setError(e instanceof Error ? e.message : "Could not read this resume."); }
    finally { setBusy(false); if (inputRef.current) inputRef.current.value = ""; }
  };
  const generate = async () => {
    if (!user) { setError("Sign in to prepare your resume with R2I AI."); return; }
    if (resume.trim().length < 50) { setError("Upload a readable resume first."); return; }
    setGenerating(true); setError(""); setSubmitted(true); setPlan(null); setProjects({});
    const controller = new AbortController(); abortRef.current = controller;
    let runId: string | null = null;
    const call = async (project?: R2IPlan["projects"][number]) => {
      const { data } = await supabase.auth.getSession();
      if (!data.session) throw new Error("Your session has expired. Please sign in again.");
      const response = await fetch("/api/r2i", { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${data.session.access_token}` }, body: JSON.stringify({ resume, goal: prompt, project, runId: project ? runId : undefined }), signal: controller.signal });
      if (!response.ok) { const body = await response.json().catch(() => ({})); throw new Error(body.error || "R2I AI could not complete this request."); }
      runId = response.headers.get("X-R2I-Run") || runId;
      const reader = response.body?.getReader();
      if (!reader) throw new Error("No analysis was returned.");
      let text = ""; const decoder = new TextDecoder();
      try { while (true) { const item = await reader.read(); if (item.done) break; text += decoder.decode(item.value, { stream: true }); } text += decoder.decode(); }
      finally { reader.releaseLock(); }
      try { return JSON.parse(text); } catch { throw new Error("The analysis was incomplete. Your existing results are preserved; no automatic retry was made."); }
    };
    try {
      setStage("Finding your tech stack, projects and interview roadmap…");
      const result = r2iPlanSchema.parse(await call()); setPlan(result);
      for (const [index, project] of result.projects.entries()) {
        if (controller.signal.aborted) throw new Error("Preparation stopped.");
        setActiveProject(index); setStage(`Preparing project ${index + 1} of ${result.projects.length}: ${project.name}`);
        const detail = normalizeProject(r2iProjectSchema.parse(await call(project)));
        setProjects(previous => ({ ...previous, [index]: detail }));
      }
      setStage("Preparation complete");
    } catch (e) { setError(controller.signal.aborted ? "Preparation stopped. Completed results remain available." : e instanceof Error ? e.message : "Could not prepare this resume."); }
    finally { setGenerating(false); setActiveProject(null); abortRef.current = null; }
  };
  return <div className="r2i-product min-h-screen bg-background text-foreground"><Navbar />
    <main className="r2i-workspace">
      <aside className="r2i-rail" aria-label="Workspace controls"><R2IMark className="h-7 w-7" /><Button variant="ghost" size="icon" title="New preparation" aria-label="New preparation" onClick={() => { setPrompt(""); setResume(""); setFilename(""); setSubmitted(false); setError(""); setPlan(null); setProjects({}); abortRef.current?.abort(); }}><Plus /></Button><Link to="/resume-review" title="Resume review" aria-label="Resume review"><FileSearch /></Link><Link to="/mock-interviews" title="Mock interview" aria-label="Mock interview"><Mic /></Link><Link to="/techdepth" title="TechDepth" aria-label="TechDepth"><Code2 /></Link></aside>
      <div className="r2i-main">
        <div className="r2i-workspace-label"><span className="font-semibold">R2I AI</span><span className="product-status">Resume intelligence</span><span className="text-muted-foreground">Resume to Interview Intelligence</span></div>
        <div className="r2i-center">
          <header className="r2i-product-heading"><p className="cs-eyebrow">YOUR EXPERIENCE. YOUR NEXT OPPORTUNITY.</p><div className="r2i-product-title"><R2IMark /><h1>R2I AI<span>Prepare for what comes next.</span></h1></div><p>Your resume is the starting point. Bring your projects, experience and interview preparation into focus.</p></header>
          <div className="r2i-preparation-path" aria-hidden="true"><span><FileText /> Resume</span><ChevronRight /><span><Code2 /> Projects</span><ChevronRight /><span><Mic /> Interview</span></div>
          <form className="r2i-composer" onSubmit={e => { e.preventDefault(); void generate(); }}>
            <label className="sr-only" htmlFor="r2i-prompt">Your preparation goal</label><textarea id="r2i-prompt" ref={textareaRef} value={prompt} disabled={generating} onChange={e => { setPrompt(e.target.value); setSubmitted(false); }} placeholder="What would you like to prepare?" rows={3} />
            {filename && <div className="r2i-file"><FileText className="h-4 w-4" /><span className="truncate">{filename}</span><Button variant="ghost" size="icon" className="h-7 w-7" aria-label="Remove resume" onClick={() => { setResume(""); setFilename(""); setSubmitted(false); }}><X /></Button></div>}
            <div className="flex items-center justify-between gap-3"><input ref={inputRef} type="file" accept=".pdf,.docx,.txt" className="hidden" aria-label="Upload resume file" onChange={e => void upload(e.target.files?.[0])} /><Button variant="ghost" size="sm" onClick={() => inputRef.current?.click()} disabled={busy || generating}>{busy ? <Loader2 className="animate-spin" /> : <Plus />} {busy ? "Reading resume…" : "Upload resume"}</Button><Button type="submit" size="icon" aria-label="Continue preparation" disabled={busy || generating || !resume}><ArrowUp /></Button></div>
          </form>
          {!hasR2IAccess && <div className="mt-3"><MonthlyToolButton planId="ai-r2i-monthly" label="Unlock R2I AI" /></div>}
          {error && <p role="alert" className="mt-3 text-sm text-destructive">{error}</p>}
          <p className="mt-3 text-sm text-muted-foreground">{hasR2IAccess ? "Unlimited R2I access active" : "Free: 3 total resume preparations per account · never reset"} · <Link to="/premium-vault" className="text-primary">Yearly ₹999 / Lifetime ₹2,999</Link></p>
          <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground"><ShieldCheck className="h-3.5 w-3.5" /> Your resume is sent to Gemini only when you start preparation. Not saved to your account.</p>
          {!submitted ? <><div className="r2i-tabs" role="tablist" aria-label="Preparation topics">{Object.keys(suggestions).map(t => <Button key={t} id={`r2i-tab-${t.replaceAll(" ", "-")}`} variant={tab === t ? "secondary" : "ghost"} size="sm" role="tab" aria-selected={tab === t} aria-controls="r2i-suggestions" onClick={() => setTab(t)}>{t}</Button>)}</div><section className="r2i-suggestions" id="r2i-suggestions" role="tabpanel" aria-labelledby={`r2i-tab-${tab.replaceAll(" ", "-")}`}><h2 className="px-3 pb-3 text-xs font-semibold text-muted-foreground">{tab}</h2>{suggestions[tab]?.map(s => <Button key={s} variant="ghost" className="r2i-suggestion" onClick={() => { setPrompt(s); textareaRef.current?.focus(); }}><span>{s}</span><ArrowUpRight /></Button>)}</section></> : <section className="r2i-result" aria-live="polite"><div className="flex items-center justify-between gap-3"><h2 className="font-semibold">{stage || "Your preparation workspace"}</h2>{generating && <Button variant="outline" size="sm" onClick={() => abortRef.current?.abort()}><X />Stop</Button>}</div>{generating && <div role="status" className="mt-3 flex items-center gap-2 text-sm text-primary"><Loader2 className="h-4 w-4 animate-spin" />Analysing your resume</div>}{resume && <details className="mt-4 text-sm"><summary className="cursor-pointer font-medium">Review extracted resume text</summary><pre className="r2i-resume-text">{resume}</pre></details>}</section>}
          {plan && <R2IAnalysis plan={plan} projects={projects} activeProject={activeProject} />}
          <div className="r2i-available-heading"><Sparkles /><h2>Your interview toolkit</h2><span>Available now</span></div>
          <div className="r2i-tool-grid"><Link to="/resume-interview-kit" className="r2i-tool"><FileText /><h2>Resume question bank</h2><p>Prepare for what your resume invites.</p><ArrowUpRight className="r2i-tool-arrow" /></Link><Link to="/resume-review" className="r2i-tool"><FileSearch /><h2>Resume review</h2><p>Refine your resume for your target role.</p><ArrowUpRight className="r2i-tool-arrow" /></Link><Link to="/mock-interviews" className="r2i-tool"><Mic /><h2>Mock interview</h2><p>Practice a full one-to-one interview.</p><ArrowUpRight className="r2i-tool-arrow" /></Link></div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-xs text-muted-foreground"><Layers className="h-4 w-4" /><span>Build skills deeply with</span><Link to="/techdepth" className="font-semibold text-primary">TechDepth <span className="font-normal text-muted-foreground">— Technology library</span></Link></div>
        </div>
      </div>
    </main>
  </div>;
}