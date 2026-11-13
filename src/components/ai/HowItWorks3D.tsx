import { useEffect, useState } from "react";
import { Mic, Brain, MessageSquare, BarChart3, FileText, ScanSearch, Target, Wand2, ListChecks, type LucideIcon } from "lucide-react";

type Step = { icon: LucideIcon; title: string; body: string; screen: string[] };

const FLOWS: Record<string, { title: string; steps: Step[] }> = {
  interview: { title: "How the AI Mock Interview works", steps: [
    { icon: FileText, title: "Upload resume & pick role", body: "The interviewer reads your real projects and skills.", screen: ["Role: SDE · 30 min", "Resume parsed ✓", "12 skills detected"] },
    { icon: Mic, title: "Answer out loud", body: "Questions are spoken; your voice is captioned live.", screen: ["Q3: Explain your caching layer", "▍▍▌▍▍▌ listening…", "Caption: “We used Redis…”"] },
    { icon: Brain, title: "Smart follow-ups", body: "The AI digs deeper into what you actually said.", screen: ["Follow-up: Why not CDN?", "Depth level ↑", "Topic: system design"] },
    { icon: BarChart3, title: "Scored report", body: "Full-transcript scoring with fixes for every answer.", screen: ["Communication 8.2", "Technical depth 7.5", "Problem solving 8.0"] },
  ]},
  resume: { title: "How the AI Resume Review works", steps: [
    { icon: FileText, title: "Drop your resume", body: "PDF or DOCX is read structurally in your browser.", screen: ["resume.pdf", "Sections: 6", "Bullets: 18"] },
    { icon: ScanSearch, title: "ATS scan", body: "Formatting and parsing checked like a recruiter system.", screen: ["ATS score 64 → ?", "Tables: ⚠", "Dates: ✓"] },
    { icon: Target, title: "Keyword gap vs role", body: "Missing skills for your target role highlighted.", screen: ["Missing: Docker", "Missing: REST APIs", "Strong: React"] },
    { icon: Wand2, title: "Rewritten bullets", body: "Weak lines become measurable impact statements.", screen: ["Before: Worked on app", "After: Cut load time 40%", "ATS score 86 ✓"] },
  ]},
  kit: { title: "How AI Interview Prep works", steps: [
    { icon: FileText, title: "Upload resume", body: "Your projects become the question source.", screen: ["3 projects found", "Stack: MERN", "Role: SDE"] },
    { icon: MessageSquare, title: "Questions generated", body: "Technical, project and HR questions per company.", screen: ["Why MongoDB?", "Scale to 1M users?", "Tell me about a conflict"] },
    { icon: ListChecks, title: "Model answers", body: "Structured answers you can rehearse.", screen: ["STAR format ✓", "Key points: 4", "Pitfalls: 2"] },
    { icon: BarChart3, title: "Prep plan", body: "A day-wise plan until your interview.", screen: ["Day 1: Projects", "Day 2: DSA", "Day 3: HR"] },
  ]},
};

export function HowItWorks3D({ kind = "interview" }: { kind?: string }) {
  const flow = FLOWS[kind] ?? FLOWS.interview;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setActive((a) => (a + 1) % flow.steps.length), 2800);
    return () => window.clearInterval(t);
  }, [paused, flow.steps.length]);
  const step = flow.steps[active];
  return (
    <section className="hiw" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <p className="hiw-eyebrow">Live walkthrough</p>
      <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">{flow.title}</h2>
      <div className="hiw-grid">
        <ol className="hiw-steps">
          {flow.steps.map((s, i) => (
            <li key={s.title}>
              <button type="button" onClick={() => setActive(i)} className={`hiw-step ${i === active ? "is-active" : ""}`}>
                <span className="hiw-num">{i + 1}</span>
                <span><strong>{s.title}</strong><small>{s.body}</small></span>
              </button>
            </li>
          ))}
        </ol>
        <div className="hiw-stage" aria-hidden="true">
          <div className="hiw-scene">
            {flow.steps.map((s, i) => {
              const off = (i - active + flow.steps.length) % flow.steps.length;
              const Icon = s.icon;
              return (
                <div key={s.title} className="hiw-card" style={{ transform: `translateZ(${-off * 70}px) translateY(${-off * 26}px) rotateX(10deg)`, opacity: off === 0 ? 1 : 0.55 - off * 0.12, zIndex: 10 - off }}>
                  <div className="hiw-card-bar"><span /><span /><span /><em>Step {i + 1}</em></div>
                  <div className="hiw-card-body">
                    <Icon className="h-6 w-6 text-primary" />
                    <strong>{s.title}</strong>
                    {s.screen.map((line, j) => <div key={line} className="hiw-line" style={{ animationDelay: `${j * 0.25}s` }}>{line}</div>)}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="hiw-floor" />
        </div>
      </div>
      <div className="hiw-note"><strong>Note</strong> {step.body}</div>
    </section>
  );
}
