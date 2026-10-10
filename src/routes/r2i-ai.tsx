import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { ArrowUp, Plus, FileText, X, FileSearch, Mic, ShieldCheck, Layers, ArrowUpRight, Loader2, Sparkles, Code2, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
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
    setBusy(true); setError(""); setSubmitted(false); setResume(""); setFilename("");
    try {
      const { extractTextFromFile } = await import("@/lib/pdfExtract");
      const text = await extractTextFromFile(file);
      if (!text) throw new Error("No readable text found. Try a text-based PDF, DOCX or TXT file.");
      setResume(text); setFilename(file.name);
    } catch (e) { setError(e instanceof Error ? e.message : "Could not read this resume."); }
    finally { setBusy(false); if (inputRef.current) inputRef.current.value = ""; }
  };
  return <div className="r2i-product min-h-screen bg-background text-foreground"><Navbar />
    <main className="r2i-workspace">
      <aside className="r2i-rail" aria-label="Workspace controls"><R2IMark className="h-7 w-7" /><Button variant="ghost" size="icon" title="New preparation" aria-label="New preparation" onClick={() => { setPrompt(""); setResume(""); setFilename(""); setSubmitted(false); setError(""); }}><Plus /></Button><Link to="/resume-review" title="Resume review" aria-label="Resume review"><FileSearch /></Link><Link to="/mock-interviews" title="Mock interview" aria-label="Mock interview"><Mic /></Link><Link to="/techdepth" title="TechDepth" aria-label="TechDepth"><Code2 /></Link></aside>
      <div className="r2i-main">
        <div className="r2i-workspace-label"><span className="font-semibold">R2I AI</span><span className="product-status">Preview</span><span className="text-muted-foreground">Resume to Interview Intelligence</span></div>
        <div className="r2i-center">
          <header className="r2i-product-heading"><p className="cs-eyebrow">YOUR EXPERIENCE. YOUR NEXT OPPORTUNITY.</p><div className="r2i-product-title"><R2IMark /><h1>R2I AI<span>Prepare for what comes next.</span></h1></div><p>Your resume is the starting point. Bring your projects, experience and interview preparation into focus.</p></header>
          <div className="r2i-preparation-path" aria-hidden="true"><span><FileText /> Resume</span><ChevronRight /><span><Code2 /> Projects</span><ChevronRight /><span><Mic /> Interview</span></div>
          <form className="r2i-composer" onSubmit={e => { e.preventDefault(); if (prompt.trim() || resume) setSubmitted(true); }}>
            <label className="sr-only" htmlFor="r2i-prompt">Your preparation goal</label><textarea id="r2i-prompt" ref={textareaRef} value={prompt} onChange={e => { setPrompt(e.target.value); setSubmitted(false); }} placeholder="What would you like to prepare?" rows={3} />
            {filename && <div className="r2i-file"><FileText className="h-4 w-4" /><span className="truncate">{filename}</span><Button variant="ghost" size="icon" className="h-7 w-7" aria-label="Remove resume" onClick={() => { setResume(""); setFilename(""); setSubmitted(false); }}><X /></Button></div>}
            <div className="flex items-center justify-between gap-3"><input ref={inputRef} type="file" accept=".pdf,.docx,.txt" className="hidden" aria-label="Upload resume file" onChange={e => void upload(e.target.files?.[0])} /><Button variant="ghost" size="sm" onClick={() => inputRef.current?.click()} disabled={busy}>{busy ? <Loader2 className="animate-spin" /> : <Plus />} {busy ? "Reading resume…" : "Upload resume"}</Button><Button type="submit" size="icon" aria-label="Continue preparation" disabled={busy || (!prompt.trim() && !resume)}><ArrowUp /></Button></div>
          </form>
          {error && <p role="alert" className="mt-3 text-sm text-destructive">{error}</p>}
          <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground"><ShieldCheck className="h-3.5 w-3.5" /> Resume preview stays in this tab. PDF, DOCX or TXT.</p>
          {!submitted ? <><div className="r2i-tabs" role="tablist" aria-label="Preparation topics">{Object.keys(suggestions).map(t => <Button key={t} id={`r2i-tab-${t.replaceAll(" ", "-")}`} variant={tab === t ? "secondary" : "ghost"} size="sm" role="tab" aria-selected={tab === t} aria-controls="r2i-suggestions" onClick={() => setTab(t)}>{t}</Button>)}</div><section className="r2i-suggestions" id="r2i-suggestions" role="tabpanel" aria-labelledby={`r2i-tab-${tab.replaceAll(" ", "-")}`}><h2 className="px-3 pb-3 text-xs font-semibold text-muted-foreground">{tab}</h2>{suggestions[tab]?.map(s => <Button key={s} variant="ghost" className="r2i-suggestion" onClick={() => { setPrompt(s); textareaRef.current?.focus(); }}><span>{s}</span><ArrowUpRight /></Button>)}</section></> : <section className="r2i-result" aria-live="polite"><div className="flex items-center gap-2"><R2IMark className="h-5 w-5" /><h2 className="font-semibold">Your preparation workspace</h2></div><p className="mt-3 text-sm text-muted-foreground">Personalized R2I analysis is coming soon. You can use the available tools below now.</p>{resume && <details className="mt-4 text-sm"><summary className="cursor-pointer font-medium">Review extracted resume text</summary><pre className="r2i-resume-text">{resume}</pre></details>}<Button variant="ghost" size="sm" className="mt-4" onClick={() => setSubmitted(false)}>Back to preparation</Button></section>}
          <div className="r2i-available-heading"><Sparkles /><h2>Your interview toolkit</h2><span>Available now</span></div>
          <div className="r2i-tool-grid"><Link to="/resume-interview-kit" className="r2i-tool"><FileText /><h2>Resume question bank</h2><p>Prepare for what your resume invites.</p><ArrowUpRight className="r2i-tool-arrow" /></Link><Link to="/resume-review" className="r2i-tool"><FileSearch /><h2>Resume review</h2><p>Refine your resume for your target role.</p><ArrowUpRight className="r2i-tool-arrow" /></Link><Link to="/mock-interviews" className="r2i-tool"><Mic /><h2>Mock interview</h2><p>Practice a full one-to-one interview.</p><ArrowUpRight className="r2i-tool-arrow" /></Link></div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-xs text-muted-foreground"><Layers className="h-4 w-4" /><span>Build skills deeply with</span><Link to="/techdepth" className="font-semibold text-primary">TechDepth <span className="font-normal text-muted-foreground">— Coming Soon</span></Link></div>
        </div>
      </div>
    </main>
  </div>;
}