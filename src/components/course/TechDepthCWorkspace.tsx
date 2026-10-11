import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BookOpen, Check, Code2, Layers, ListChecks, Maximize2, Minimize2, Terminal, Trophy } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { MarkdownContent, ModuleQuiz } from "./LanguageCoursePage";
import { cCourseModules } from "@/data/cCourseData";

const cleanTitle = (title: string) => title.replace(/^Module \d+\s*[–—-]\s*/, "");
export function TechDepthCWorkspace() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [tab, setTab] = useState("concepts");
  const [focus, setFocus] = useState(false);
  const [progress, setProgress] = useState<Record<string, boolean>>({});
  const [checklist, setChecklist] = useState<Record<string, boolean>>({});
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      setProgress(JSON.parse(localStorage.getItem("c-free-course-progress") || "{}"));
      setChecklist(JSON.parse(localStorage.getItem("c-free-course-checklist") || "{}"));
    } catch { /* Malformed saved data falls back to empty progress. */ }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem("c-free-course-progress", JSON.stringify(progress)); }, [ready, progress]);
  useEffect(() => { if (ready) localStorage.setItem("c-free-course-checklist", JSON.stringify(checklist)); }, [ready, checklist]);
  useEffect(() => {
    if (!focus) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setFocus(false); };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = previous; };
  }, [focus]);
  const module = cCourseModules[activeIndex];
  if (!module) return null;
  const completed = cCourseModules.filter(m => progress[m.id]).length;
  const drills = cCourseModules.flatMap(m => m.drill.map((_, i) => `${m.id}-drill-${i}`));
  const doneDrills = drills.filter(key => checklist[key]).length;
  const pct = Math.round((completed + doneDrills) / (cCourseModules.length + drills.length) * 100);
  const selectModule = (index: number) => { setActiveIndex(index); setTab("concepts"); };
  const begin = () => document.getElementById("c-learning-room")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  return <div className="td-c-course bg-background text-foreground min-h-screen">
    <Navbar />
    <header className="td-course-intro">
      <div className="cs-container">
        <Link to="/techdepth" className="td-course-back"><ArrowLeft />Back to TechDepth</Link>
        <div className="td-course-brand"><Layers />TechDepth <span>PROGRAMMING LANGUAGES</span></div>
        <h1>C Programming<span>Understand the language.<br />Think closer to the machine.</span></h1>
        <p>From language fundamentals to confident technical explanations. Explore syntax, pointers, memory and systems programming — one concept at a time.</p>
        <div className="td-course-actions"><Button size="lg" onClick={begin}><BookOpen />{completed || doneDrills ? "Continue learning" : "Start learning"}<ArrowRight /></Button><span>Free C foundations · Self-paced</span></div>
        <div className="td-course-facts"><span><BookOpen />{cCourseModules.length} modules</span><span><Code2 />{drills.length} practice drills</span><span><Trophy />Module quizzes</span><span><Terminal />Concepts · Revision · Interview practice</span></div>
      </div>
    </header>
    <main id="c-learning-room" className={`td-course-room cs-container ${focus ? "td-course-focus" : ""}`}>
      <div className="td-room-top"><div><span className="cs-eyebrow">C / learning workspace</span><h2>Your technical depth starts here.</h2></div><Button variant="outline" size="sm" onClick={() => setFocus(v => !v)}>{focus ? <Minimize2 /> : <Maximize2 />}{focus ? "Exit focus" : "Focus mode"}</Button></div>
      <div className="td-learning-layout">
        <aside className="td-course-sidebar">
          <div className="td-course-progress"><div><strong>Your progress</strong><span>{pct}%</span></div><Progress value={pct} /><small>{completed} / {cCourseModules.length} modules · {doneDrills} drills complete</small></div>
          <nav aria-label="C course modules">{cCourseModules.map((m, index) => <Button key={m.id} variant="ghost" className="td-module-button" aria-current={index === activeIndex ? "step" : undefined} onClick={() => selectModule(index)}><span className="td-module-number">{progress[m.id] ? <Check /> : String(index + 1).padStart(2, "0")}</span><span><small>MODULE {m.number}</small>{cleanTitle(m.title)}</span></Button>)}</nav>
          <Link to="/techdepth" className="td-course-back"><ArrowLeft />Technology library</Link>
        </aside>
        <section className="td-course-lesson" aria-label="Selected module">
          <div className="td-lesson-heading"><span className="cs-eyebrow">MODULE {module.number} / {cCourseModules.length}</span><h2>{cleanTitle(module.title)}</h2><div className="td-lesson-tabs" role="tablist" aria-label="Learning mode">{[{id:"concepts",label:"Concepts",icon:BookOpen},{id:"practice",label:"Practice",icon:Code2},{id:"quiz",label:"Quiz",icon:Trophy}].map(({id,label,icon:Icon}) => <Button key={id} id={`c-tab-${id}`} variant="ghost" role="tab" aria-selected={tab === id} aria-controls={`c-panel-${id}`} onClick={() => setTab(id)}><Icon />{label}</Button>)}</div></div>
          <div className="td-lesson-content" role="tabpanel" id={`c-panel-${tab}`} aria-labelledby={`c-tab-${tab}`} key={`${module.id}-${tab}`}>
            {tab === "concepts" && <MarkdownContent content={module.content} />}
            {tab === "practice" && <div className="td-course-drills"><ListChecks /><h3>Put the concepts into practice.</h3><p>{module.drill.length} exercises for this module</p>{module.drill.map((drill, i) => { const key = `${module.id}-drill-${i}`; return <label key={key}><Checkbox checked={Boolean(checklist[key])} onCheckedChange={value => setChecklist(prev => ({...prev,[key]: value === true}))} /><span className={checklist[key] ? "line-through text-muted-foreground" : ""}>{drill}</span></label>; })}</div>}
            {tab === "quiz" && <ModuleQuiz moduleNum={module.number} questions={module.quiz} />}
          </div>
          <div className="td-lesson-bottom"><Button variant={progress[module.id] ? "outline" : "default"} onClick={() => setProgress(prev => ({...prev,[module.id]: !prev[module.id]}))}><Check />{progress[module.id] ? "Marked as complete" : "Mark module complete"}</Button><div><Button variant="ghost" size="icon" aria-label="Previous module" disabled={activeIndex === 0} onClick={() => selectModule(activeIndex - 1)}><ArrowLeft /></Button><Button variant="outline" disabled={activeIndex === cCourseModules.length - 1} onClick={() => selectModule(activeIndex + 1)}>Next module<ArrowRight /></Button></div></div>
        </section>
      </div>
    </main>
    <Footer />
  </div>;
}