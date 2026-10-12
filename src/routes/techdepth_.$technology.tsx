import { createFileRoute, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { BookOpen, Maximize2, Minimize2, MessageCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CourseIntroduction } from "@/components/course/CourseIntroduction";
import { findTechnology } from "@/data/techDepthCatalog";

export const Route = createFileRoute("/techdepth_/$technology")({
  loader: ({ params }) => { const course = findTechnology(params.technology); if (!course) throw notFound(); return course; },
  head: ({ loaderData }) => { const name = loaderData?.name ?? "Technology"; const title = `${name} — TechDepth Learning Preview | CodeStudio`; const description = `Explore the upcoming ${name} learning path and interview Q&A on CodeStudio TechDepth.`; return { meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }; },
  component: TechnologyCourse,
});
function TechnologyCourse() {
  const course = Route.useLoaderData();
  const [tab, setTab] = useState("learning");
  const [focus, setFocus] = useState(false);
  useEffect(() => { if (!focus) return; const previous = document.body.style.overflow; document.body.style.overflow = "hidden"; const exit = (event: KeyboardEvent) => { if (event.key === "Escape") setFocus(false); }; document.addEventListener("keydown", exit); return () => { document.body.style.overflow = previous; document.removeEventListener("keydown", exit); }; }, [focus]);
  const begin = (next: string) => { setTab(next); document.getElementById("technology-room")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); };
  return <div className="td-c-course min-h-screen bg-background text-foreground"><Navbar /><CourseIntroduction techDepth title={course.name} subtitle="Understand the concepts. Build real technical depth." description={`Go beyond tutorials with ${course.name}. A dedicated path for ${course.category.toLowerCase()}, technical understanding and interview preparation.`} badge="COMING SOON" facts={["1 showcase module", "Content coming soon", "Interview Q&A planned"]} onStart={() => begin("learning")} onQuestions={() => begin("qa")} /><main id="technology-room" className={`td-course-room cs-container ${focus ? "td-course-focus" : ""}`}><div className="td-room-top"><div><span className="cs-eyebrow">{course.name} / learning workspace</span><h2>Your technical depth starts here.</h2></div><Button variant="outline" onClick={() => setFocus(v => !v)}>{focus ? <Minimize2 /> : <Maximize2 />}{focus ? "Exit focus" : "Focus mode"}</Button></div><div className="td-learning-layout"><aside className="td-course-sidebar"><nav aria-label="Course modules"><Button variant="ghost" className="td-module-button" aria-current="step" onClick={() => setTab("learning")}><span className="td-module-number">01</span><span><small>MODULE 1</small>{course.name} foundations<small>Coming soon</small></span></Button></nav></aside><section className="td-course-lesson"><div className="td-lesson-heading"><span className="cs-eyebrow">{tab === "learning" ? "MODULE 1" : "INTERVIEW Q&A"}</span><h2>{course.name} {tab === "learning" ? "foundations" : "questions"}</h2><div className="td-lesson-tabs" role="tablist" aria-label="Course section"><Button variant="ghost" role="tab" aria-selected={tab === "learning"} onClick={() => setTab("learning")}><BookOpen />Learning</Button><Button variant="ghost" role="tab" aria-selected={tab === "qa"} onClick={() => setTab("qa")}><MessageCircle />Explore Q&amp;A</Button></div></div><div className="td-lesson-content"><p className="text-muted-foreground">{tab === "learning" ? "This module is empty. Course content is coming soon." : "Interview questions and answers are coming soon."}</p></div></section></div></main><Footer /></div>;
}