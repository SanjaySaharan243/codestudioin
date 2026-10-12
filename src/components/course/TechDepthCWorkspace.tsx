import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowDown, BookOpen, Check, Code2, Layers, ListChecks, Maximize2, Minimize2, Terminal, Trophy, MessageCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { MarkdownContent, ModuleQuiz } from "./LanguageCoursePage";
import { cLearningModules, cInterviewQuestions, cQaParts } from "@/data/cLearningCatalog";
import { cCourseModules } from "@/data/cCourseData";
import atmosphere from "@/assets/launch-atmosphere.jpg";

const cleanTitle = (title: string) => title.replace(/^Module \d+\s*[:–—-]\s*/, "").replace(/`/g, "");
const previews = [
  { name: "Fundamentals", index: 0, code: '#include <stdio.h>\n\nint main(void) {\n    printf("Your technical depth starts here.\\n");\n    return 0;\n}' },
  { name: "Pointers & memory", index: 6, code: 'int value = 42;\nint *address = &value;\n\nprintf("Value: %d\\n", *address);\n/* Understand the value. Understand its address. */' },
  { name: "Interview practice", index: 0, code: 'int add(int, int);       /* Declaration */\n\nint add(int a, int b) {  /* Definition */\n    return a + b;\n}' },
];

export function TechDepthCWorkspace() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [mode, setMode] = useState<"learning" | "qa">("learning");
  const [preview, setPreview] = useState(0);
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
  const question = cInterviewQuestions[questionIndex];
  const part = cQaParts.find(p => p.module.id === question?.partId);
  const module = mode === "learning" ? cLearningModules[activeIndex] : part?.module;
  const scene = previews[preview];
  if (!module || !question || !scene) return null;
  const completed = cLearningModules.filter(m => progress[m.id]).length;
  const drills = cCourseModules.flatMap(m => m.drill.map((_, i) => `${m.id}-drill-${i}`));
  const doneDrills = drills.filter(key => checklist[key]).length;
  const doneQuestions = cInterviewQuestions.filter(q => progress[q.id]).length;
  const completedOriginal = cCourseModules.filter(m => progress[m.id]).length;
  const pct = Math.round((completedOriginal + doneDrills) / (cCourseModules.length + drills.length) * 100);
  const selectModule = (index: number) => { setActiveIndex(index); setTab("concepts"); };
  const selectQuestion = (index: number) => { setQuestionIndex(index); setTab("concepts"); };
  const switchMode = (next: "learning" | "qa") => { setMode(next); setTab("concepts"); };
  const begin = (next: "learning" | "qa") => {
    switchMode(next);
    document.getElementById("c-learning-room")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };
  const itemId = mode === "learning" ? module.id : question.id;
  const currentIndex = mode === "learning" ? activeIndex : questionIndex;
  const count = mode === "learning" ? cLearningModules.length : cInterviewQuestions.length;
  const selectItem = mode === "learning" ? selectModule : selectQuestion;
  return <div className="td-c-course bg-background text-foreground min-h-screen">
    <Navbar />
    <header className="td-course-intro launch-hero">
      <img className="launch-hero-image" src={atmosphere} alt="" aria-hidden="true" />
      <div className="cs-container td-course-intro-inner">
        <Link to="/techdepth" className="td-course-back"><ArrowLeft />Back to TechDepth</Link>
        <div className="launch-announcement"><Layers /><span>TechDepth / C foundations</span><span className="td-free-label">FREE COURSE</span></div>
        <p className="launch-brand-label">CODESTUDIO / GO BEYOND SYNTAX</p>
        <h1>C Programming<span>Understand the language.<br />Think closer to the machine.</span></h1>
        <p className="td-course-description">From your first line of C to confident technical explanations. Build real depth in syntax, pointers, memory and systems — one concept at a time.</p>
        <div className="launch-hero-actions"><Button size="lg" className="launch-primary-action" onClick={() => begin("learning")}><BookOpen />Start learning<ArrowRight /></Button><Button size="lg" variant="outline" className="launch-secondary-action" onClick={() => begin("qa")}><MessageCircle />Explore Q&amp;A</Button></div>
        <div className="td-course-facts"><span><BookOpen />14 learning modules</span><span><MessageCircle />40 interview questions</span><span><Code2 />{drills.length} practice drills</span><span><Trophy />Self-paced · Free</span></div>
        <div className="td-intro-live">
          <div className="td-intro-topics" role="tablist" aria-label="C course preview">{previews.map((p, index) => <Button key={p.name} variant="ghost" role="tab" aria-selected={preview === index} aria-controls="c-preview-code" onClick={() => setPreview(index)}><span>0{index + 1}</span>{p.name}{preview === index && <ArrowRight />}</Button>)}</div>
          <div id="c-preview-code" role="tabpanel" aria-label={scene.name} className="td-intro-code"><Terminal /><MarkdownContent syntaxColors content={`\`\`\`c\n${scene.code}\n\`\`\``} /><Button variant="ghost" size="icon" aria-label={`Open ${scene.name}`} onClick={() => { if (preview === 2) { setQuestionIndex(2); begin("qa"); } else { selectModule(scene.index); begin("learning"); } }}><ArrowDown /></Button></div>
        </div>
      </div>
    </header>
    <main id="c-learning-room" className={`td-course-room cs-container ${focus ? "td-course-focus" : ""}`}>
      <div className="td-room-top"><div><span className="cs-eyebrow">C / {mode === "learning" ? "learning workspace" : "interview Q&A"}</span><h2>{mode === "learning" ? "Your technical depth starts here." : "Know it. Explain it. Own it."}</h2></div><Button variant="outline" size="sm" onClick={() => setFocus(v => !v)}>{focus ? <Minimize2 /> : <Maximize2 />}{focus ? "Exit focus" : "Focus mode"}</Button></div>
      <div className="td-workspace-switch" role="tablist" aria-label="Course section"><Button variant="ghost" role="tab" aria-selected={mode === "learning"} onClick={() => switchMode("learning")}><BookOpen />Learning<span>14 modules</span></Button><Button variant="ghost" role="tab" aria-selected={mode === "qa"} onClick={() => switchMode("qa")}><MessageCircle />Explore Q&amp;A<span>40 questions</span></Button></div>
      <div className="td-learning-layout">
        <aside className="td-course-sidebar">
          <div className="td-course-progress"><div><strong>{mode === "qa" ? "Questions reviewed" : "Your progress"}</strong><span>{mode === "qa" ? Math.round(doneQuestions / 40 * 100) : pct}%</span></div><Progress value={mode === "qa" ? doneQuestions / 40 * 100 : pct} /><small>{mode === "qa" ? `${doneQuestions} / 40 questions reviewed` : `${completed} / 14 modules · ${doneDrills} drills complete`}</small></div>
          <nav aria-label={mode === "learning" ? "C course modules" : "C interview questions"}>{mode === "learning" ? cLearningModules.map((m, index) => <Button key={m.id} variant="ghost" className="td-module-button" aria-current={index === activeIndex ? "step" : undefined} onClick={() => selectModule(index)}><span className="td-module-number">{progress[m.id] ? <Check /> : String(m.number).padStart(2, "0")}</span><span><small>MODULE {m.number}</small>{cleanTitle(m.title)}</span></Button>) : cInterviewQuestions.map((q, index) => <Button key={q.id} variant="ghost" className="td-module-button" aria-current={index === questionIndex ? "step" : undefined} onClick={() => selectQuestion(index)}><span className="td-module-number">{progress[q.id] ? <Check /> : String(q.number).padStart(2, "0")}</span><span><small>QUESTION {q.number}</small>{q.title.replace(/`/g, "")}</span></Button>)}</nav>
          <Link to="/techdepth" className="td-course-back"><ArrowLeft />Technology library</Link>
        </aside>
        <section className="td-course-lesson" aria-label="Selected module">
          <div className="td-lesson-heading"><span className="cs-eyebrow">{mode === "learning" ? `MODULE ${module.number} / 14` : `QUESTION ${question.number} / 40`}</span><h2>{mode === "learning" ? cleanTitle(module.title) : question.title.replace(/`/g, "")}</h2><div className="td-lesson-tabs" role="tablist" aria-label="Learning mode">{[{id:"concepts",label:mode === "qa" ? "Answer" : "Concepts",icon:BookOpen},{id:"practice",label:"Practice",icon:Code2},{id:"quiz",label:"Quiz",icon:Trophy}].map(({id,label,icon:Icon}) => <Button key={id} id={`c-tab-${id}`} variant="ghost" role="tab" aria-selected={tab === id} aria-controls={`c-panel-${id}`} onClick={() => setTab(id)}><Icon />{label}</Button>)}</div></div>
          <div className="td-lesson-content" role="tabpanel" id={`c-panel-${tab}`} aria-labelledby={`c-tab-${tab}`} key={`${itemId}-${tab}`}>
            {tab === "concepts" && <><MarkdownContent syntaxColors content={mode === "learning" ? module.content : question.content} />{mode === "qa" && part && <details className="td-qa-context"><summary>Study guide &amp; recap — {question.number <= 20 ? "Part 1" : "Part 2"}</summary><MarkdownContent syntaxColors content={part.intro + "\n" + part.recap} /></details>}</>}
            {tab === "practice" && <div className="td-course-drills"><ListChecks /><h3>{mode === "qa" ? `Interview practice · Part ${question.number <= 20 ? 1 : 2}` : "Put the concepts into practice."}</h3><p>{module.drill.length} exercises</p>{module.drill.map((drill, i) => { const key = `${module.id}-drill-${i}`; return <label key={key}><Checkbox checked={Boolean(checklist[key])} onCheckedChange={value => setChecklist(prev => ({...prev,[key]: value === true}))} /><span className={checklist[key] ? "line-through text-muted-foreground" : ""}>{drill}</span></label>; })}</div>}
            {tab === "quiz" && <ModuleQuiz moduleNum={module.number} questions={module.quiz} />}
          </div>
          <div className="td-lesson-bottom"><Button variant={progress[itemId] ? "outline" : "default"} onClick={() => setProgress(prev => ({...prev,[itemId]: !prev[itemId]}))}><Check />{progress[itemId] ? "Marked as complete" : mode === "qa" ? "Mark question reviewed" : "Mark module complete"}</Button><div><Button variant="ghost" size="icon" aria-label={mode === "qa" ? "Previous question" : "Previous module"} disabled={currentIndex === 0} onClick={() => selectItem(currentIndex - 1)}><ArrowLeft /></Button><Button variant="outline" disabled={currentIndex === count - 1} onClick={() => selectItem(currentIndex + 1)}>Next {mode === "qa" ? "question" : "module"}<ArrowRight /></Button></div></div>
          {mode === "qa" && <div className="td-qa-part-complete"><Button variant="ghost" size="sm" onClick={() => setProgress(prev => ({...prev,[module.id]: !prev[module.id]}))}><Check />{progress[module.id] ? "Interview practice part completed" : `Complete interview practice part ${question.number <= 20 ? 1 : 2}`}</Button></div>}
        </section>
      </div>
    </main>
    <Footer />
  </div>;
}
