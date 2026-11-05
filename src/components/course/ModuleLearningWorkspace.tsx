import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Check, Code2, Maximize2, Minimize2, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { MarkdownContent, ModuleQuiz } from "./LanguageCoursePage";
import { CourseIntroduction } from "./CourseIntroduction";
import type { CourseModule } from "@/data/courseModuleTypes";

export function ModuleLearningWorkspace({ modules, storageKey, title, subtitle, description, badge }: { modules: CourseModule[]; storageKey: string; title: string; subtitle: string; description: string; badge: string }) {
  const [index, setIndex] = useState(0);
  const [tab, setTab] = useState("concepts");
  const [focus, setFocus] = useState(false);
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState<Record<string, boolean>>({});
  const [checks, setChecks] = useState<Record<string, boolean>>({});
  useEffect(() => {
    try { setProgress(JSON.parse(localStorage.getItem(`${storageKey}-progress`) || "{}")); setChecks(JSON.parse(localStorage.getItem(`${storageKey}-checklist`) || "{}")); } catch { /* Keep damaged storage isolated. */ }
    setReady(true);
  }, [storageKey]);
  useEffect(() => { if (ready) localStorage.setItem(`${storageKey}-progress`, JSON.stringify(progress)); }, [ready, storageKey, progress]);
  useEffect(() => { if (ready) localStorage.setItem(`${storageKey}-checklist`, JSON.stringify(checks)); }, [ready, storageKey, checks]);
  useEffect(() => { if (!focus) return; const exit = (e: KeyboardEvent) => { if (e.key === "Escape") setFocus(false); }; document.addEventListener("keydown", exit); const old = document.body.style.overflow; document.body.style.overflow = "hidden"; return () => { document.removeEventListener("keydown", exit); document.body.style.overflow = old; }; }, [focus]);
  const module = modules[index];
  if (!module) return null;
  const drillKeys = modules.flatMap(m => m.drill.map((_, i) => `${m.id}-drill-${i}`));
  const done = modules.filter(m => progress[m.id]).length + drillKeys.filter(key => checks[key]).length;
  const pct = Math.round(done / (modules.length + drillKeys.length) * 100);
  const begin = (questions: boolean) => { setTab(questions ? "quiz" : "concepts"); document.getElementById("module-learning-room")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); };
  const select = (next: number) => { setIndex(next); setTab("concepts"); };
  return <>
    <CourseIntroduction title={title} subtitle={subtitle} description={description} badge={badge} facts={[`${modules.length} learning modules`, `${modules.reduce((sum, m) => sum + m.quiz.length, 0)} review questions`, `${drillKeys.length} practice drills`, "Self-paced learning"]} onStart={() => begin(false)} onQuestions={() => begin(true)} outline={modules.map(m => m.title)} />
    <main id="module-learning-room" className={`td-course-room cs-container ${focus ? "td-course-focus" : ""}`}>
      <div className="td-room-top"><div><span className="cs-eyebrow">{title} / learning workspace</span><h2>Your technical depth starts here.</h2></div><Button variant="outline" onClick={() => setFocus(v => !v)}>{focus ? <Minimize2 /> : <Maximize2 />}{focus ? "Exit focus" : "Focus mode"}</Button></div>
      <div className="td-learning-layout"><aside className="td-course-sidebar"><div className="td-course-progress"><div><strong>Your progress</strong><span>{pct}%</span></div><Progress value={pct} /><small>{modules.filter(m => progress[m.id]).length} / {modules.length} modules complete</small></div><nav aria-label="Course modules">{modules.map((m, i) => <Button key={m.id} variant="ghost" className="td-module-button" aria-current={index === i ? "step" : undefined} onClick={() => select(i)}><span className="td-module-number">{progress[m.id] ? <Check /> : String(m.number).padStart(2, "0")}</span><span><small>MODULE {m.number}</small>{m.title}<small>{m.summary}</small></span></Button>)}</nav></aside>
      <section className="td-course-lesson"><div className="td-lesson-heading"><span className="cs-eyebrow">MODULE {module.number} / {modules.length}</span><h2>{module.title}</h2><div className="td-lesson-tabs" role="tablist" aria-label="Learning mode">{[{ id: "concepts", label: "Concepts", Icon: BookOpen }, { id: "practice", label: "Practice", Icon: Code2 }, { id: "quiz", label: "Q&A / Quiz", Icon: Trophy }].map(({ id, label, Icon }) => <Button key={id} variant="ghost" role="tab" aria-selected={tab === id} onClick={() => setTab(id)}><Icon />{label}</Button>)}</div></div>
      <div className="td-lesson-content" key={`${module.id}-${tab}`}>
        {tab === "concepts" && <MarkdownContent syntaxColors content={module.content} />}
        {tab === "practice" && <div className="td-course-drills"><h3>Put the concepts into practice.</h3>{module.drill.map((drill, i) => { const key = `${module.id}-drill-${i}`; return <label key={key}><Checkbox checked={Boolean(checks[key])} onCheckedChange={v => setChecks(p => ({ ...p, [key]: v === true }))} /><span className={checks[key] ? "line-through text-muted-foreground" : ""}>{drill}</span></label>; })}</div>}
        {tab === "quiz" && <ModuleQuiz key={module.id} moduleNum={module.number} questions={module.quiz} />}
      </div>
      <div className="td-lesson-bottom"><Button variant={progress[module.id] ? "outline" : "default"} onClick={() => setProgress(p => ({ ...p, [module.id]: !p[module.id] }))}><Check />{progress[module.id] ? "Marked as complete" : "Mark module complete"}</Button><div><Button variant="ghost" size="icon" aria-label="Previous module" disabled={index === 0} onClick={() => select(index - 1)}><ArrowLeft /></Button><Button variant="outline" disabled={index === modules.length - 1} onClick={() => select(index + 1)}>Next module<ArrowRight /></Button></div></div></section></div>
    </main>
  </>;
}