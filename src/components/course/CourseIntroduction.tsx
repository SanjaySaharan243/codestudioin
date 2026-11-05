import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BookOpen, Layers, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const STAGES = ["Concepts", "Internals", "Practice", "Interview Q&A"];

export function CourseIntroduction({ title, subtitle, description, badge, facts, onStart, onQuestions, techDepth = false, locked = false, outline = [] }: { title: string; subtitle: string; description: string; badge: string; facts: string[]; onStart: () => void; onQuestions: () => void; techDepth?: boolean; locked?: boolean; outline?: string[] }) {
  const items = outline.length ? outline.slice(0, 7) : facts;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || items.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive(a => (a + 1) % items.length), 3000);
    return () => clearInterval(t);
  }, [paused, items.length]);
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return <header className="dw-hero dw-course-hero">
    <div className="dw-grid-bg" aria-hidden />
    <div className="cs-container dw-inner">
      <div className="dw-copy">
        <Link to={techDepth ? "/techdepth" : "/premium-vault"} className="td-course-back mb-4 flex w-fit"><ArrowLeft />Back to {techDepth ? "TechDepth" : "Premium Vault"}</Link>
        <div className="dw-crumb"><Layers /><span>{techDepth ? "TechDepth" : "Premium Vault"} / {title}</span><b>{badge}</b></div>
        <h1>{title}<span>{subtitle}</span></h1>
        <p className="dw-lead">{description}</p>
        <div className="dw-actions"><Button size="lg" onClick={onStart}><BookOpen />{locked ? "View plans" : "Start learning"}<ArrowRight /></Button>{!locked && <Button size="lg" variant="outline" onClick={onQuestions}><MessageCircle />Explore Q&amp;A</Button>}</div>
        <ul className="dw-facts">{facts.map(f => <li key={f}>{f}</li>)}</ul>
      </div>
      <div className="dw-bench" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="dw-bench-bar"><span /><span /><span /><em>{techDepth ? "techdepth" : "vault"} / {slug || "course"}</em></div>
        <div className="dw-bench-body [grid-template-columns:minmax(0,210px)_minmax(0,1fr)]">
          <ul className="dw-tracks" role="tablist" aria-label={outline.length ? "Course modules" : "Course highlights"}>
            {items.map((m, i) => <li key={m + i} className="min-w-0"><button role="tab" aria-selected={i === active} className={`min-w-0 ${i === active ? "is-active" : ""}`} onClick={() => setActive(i)} onFocus={() => setPaused(true)}><span className="block min-w-0 truncate">{outline.length ? `${String(i + 1).padStart(2, "0")} · ` : ""}{m}</span></button></li>)}
          </ul>
          <div className="dw-panel" key={active}>
            <p className="dw-panel-label">{outline.length ? `Module ${active + 1}` : "Highlight"}</p>
            <h3 className="dw-panel-title">{items[active]}</h3>
            <div className="dw-path">{STAGES.map((s, i) => <div key={s} className="dw-step" style={{ animationDelay: `${150 + i * 110}ms` }}><i>{i + 1}</i><span>{s}</span></div>)}</div>
            <button className="dw-panel-link" onClick={onStart}>{locked ? "Unlock this course" : "Open in focus mode"} <ArrowRight className="h-4 w-4" /></button>
          </div>
        </div>
      </div>
    </div>
  </header>;
}
