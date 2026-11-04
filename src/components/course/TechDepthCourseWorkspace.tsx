import { Link } from "@tanstack/react-router";
import { useAuth } from "@/contexts/AuthContext";
import { FREE_TECHDEPTH_SLUGS } from "@/config/subscriptions";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Check, Maximize2, MessageCircle, Minimize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CourseIntroduction } from "./CourseIntroduction";
import { MarkdownContent } from "./LanguageCoursePage";
import type { TechDepthCourseData } from "@/data/techdepth/types";
import { PricingSection } from "@/components/PricingSection";
import { ReactFlashcard, ReactFreePreview, ReactLessonStepper } from "./react/ReactInteractive";

export function TechDepthCourseWorkspace({ course }: { course: TechDepthCourseData }) {
  const { hasPremiumCoursesAccess } = useAuth();
  const free = FREE_TECHDEPTH_SLUGS.has(course.slug);
  // Strips "Module 1: " from sidebar and header labels
  const cleanTitle = (title: string) => title.replace(/^Module \d+\s*[:–—-]\s*/i, "").trim();

  // Strips any leading top-level module markdown heading so it doesn't repeat under the header
  const stripDuplicateHeading = (content: string) =>
    content.replace(/^#+\s*Module\s*\d+[:–—-][^\n]*\n+/i, "").trimStart();
  const interactive = course.slug === "react" || course.slug === "react-js";
  const locked = !free && !hasPremiumCoursesAccess;
  const [active, setActive] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [mode, setMode] = useState<"learning" | "qa">("learning");
  const [focus, setFocus] = useState(false);
  const [progress, setProgress] = useState<Record<string, boolean>>({});
  const [ready, setReady] = useState(false);
  const storageKey = `techdepth-${course.slug}-progress`;
  const available = course.questions.length > 0;
  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "{}");
      if (saved && typeof saved === "object" && !Array.isArray(saved)) {
        setProgress(Object.fromEntries(Object.entries(saved).filter(([, value]) => typeof value === "boolean")));
      }
    } catch {
      /* Keep corrupt browser data from blocking lessons. */
    }
    setReady(true);
  }, [storageKey]);
  useEffect(() => {
    if (ready) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(progress));
      } catch {
        /* Lessons remain usable when storage is unavailable. */
      }
    }
  }, [progress, ready, storageKey]);
  useEffect(() => {
    if (!focus) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const exit = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFocus(false);
    };
    document.addEventListener("keydown", exit);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", exit);
    };
  }, [focus]);
  const begin = (next: "learning" | "qa") => {
    setMode(next);
    document.getElementById("technology-room")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };
  const module = course.modules[active];
  const question = course.questions[questionIndex];
  const index = mode === "learning" ? active : questionIndex;
  const count = mode === "learning" ? course.modules.length : course.questions.length;
  const id = mode === "learning" ? `module-${module?.number}` : `question-${question?.number}`;
  const completed =
    mode === "learning"
      ? course.modules.filter((item) => progress[`module-${item.number}`]).length
      : course.questions.filter((item) => progress[`question-${item.number}`]).length;
  const percent = count ? Math.round((completed / count) * 100) : 0;
  const select = (next: number) => {
    if (mode === "learning") setActive(next);
    else setQuestionIndex(next);
  };
  const heading =
    mode === "learning"
      ? (module?.title ?? `${course.name} foundations`)
      : (question?.question ?? `${course.name} questions`);
  if (locked) {
    return (
      <div className="td-c-course min-h-screen bg-background text-foreground">
        <Navbar />
        <CourseIntroduction
          techDepth
          locked
          title={course.name}
          subtitle={course.subtitle ?? "Understand the concepts. Build real technical depth."}
          description={course.description ?? `Go beyond tutorials with ${course.name}. Unlock the complete learning path with Yearly or Lifetime access.`}
          badge="PREMIUM COURSE"
          facts={["Complete premium learning path", "Yearly or Lifetime access", "Instant access after payment"]}
          onStart={() => document.getElementById("pricing")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}
          onQuestions={() => undefined}
        />
        {interactive && <ReactFreePreview modules={course.modules} />}
        <PricingSection showVaultCTA={false} />
        <Footer />
      </div>
    );
  }
  return (
    <div className="td-c-course min-h-screen bg-background text-foreground">
      <Navbar />
      <CourseIntroduction
        techDepth
        title={course.name}
        subtitle={course.subtitle ?? "Understand the concepts. Build real technical depth."}
        description={
          course.description ??
          `Go beyond tutorials with ${course.name}. A dedicated path for technical understanding and interview preparation.`
        }
        badge={available ? (free ? "FREE COURSE" : "PREMIUM COURSE") : "COMING SOON"}
        facts={
          available
            ? [
                `${course.modules.length} learning modules`,
                `${course.questions.length} interview questions`,
                free ? "Self-paced · Free" : "Yearly / Lifetime",
              ]
            : ["1 showcase module", "Content coming soon", "Interview Q&A planned"]
        }
        onStart={() => begin("learning")}
        onQuestions={() => begin("qa")}
      />
      <main id="technology-room" className={`td-course-room cs-container ${focus ? "td-course-focus" : ""}`}>
        <div className="td-room-top">
          <div>
            <span className="cs-eyebrow">
              {course.name} / {mode === "learning" ? "learning workspace" : "interview Q&A"}
            </span>
            <h2>{mode === "learning" ? "Your technical depth starts here." : "Know it. Explain it. Own it."}</h2>
          </div>
          <Button variant="outline" onClick={() => setFocus((value) => !value)}>
            {focus ? <Minimize2 /> : <Maximize2 />}
            {focus ? "Exit focus" : "Focus mode"}
          </Button>
        </div>
        <div className="td-workspace-switch" role="tablist" aria-label="Course section">
          <Button variant="ghost" role="tab" aria-selected={mode === "learning"} onClick={() => setMode("learning")}>
            <BookOpen />
            Learning<span>{course.modules.length} modules</span>
          </Button>
          <Button variant="ghost" role="tab" aria-selected={mode === "qa"} onClick={() => setMode("qa")}>
            <MessageCircle />
            Explore Q&amp;A<span>{course.questions.length} questions</span>
          </Button>
        </div>
        <div className="td-learning-layout">
          <aside className="td-course-sidebar">
            {available && (
              <div className="td-course-progress">
                <div>
                  <strong>{mode === "qa" ? "Questions reviewed" : "Your progress"}</strong>
                  <span>{percent}%</span>
                </div>
                <Progress value={percent} />
                <small>
                  {completed} / {count} {mode === "qa" ? "questions reviewed" : "modules complete"}
                </small>
              </div>
            )}
            <nav aria-label={mode === "learning" ? "Course modules" : "Interview questions"}>
              {mode === "learning"
                ? course.modules.map((item, i) => (
                    <Button
                      key={item.number}
                      variant="ghost"
                      className="td-module-button"
                      aria-current={i === active ? "step" : undefined}
                      onClick={() => setActive(i)}
                    >
                      <span className="td-module-number">
                        {progress[`module-${item.number}`] ? <Check /> : String(item.number).padStart(2, "0")}
                      </span>
                      <span>
                        <small>MODULE {item.number}</small>
                        {cleanTitle(item.title)}
                      </span>
                    </Button>
                  ))
                : course.questions.map((item, i) => (
                    <Button
                      key={item.number}
                      variant="ghost"
                      className="td-module-button"
                      aria-current={i === questionIndex ? "step" : undefined}
                      onClick={() => setQuestionIndex(i)}
                    >
                      <span className="td-module-number">
                        {progress[`question-${item.number}`] ? <Check /> : String(item.number).padStart(2, "0")}
                      </span>
                      <span>
                        <small>QUESTION {item.number}</small>
                        {item.question}
                      </span>
                    </Button>
                  ))}
            </nav>
          </aside>
          <section className="td-course-lesson" aria-label="Selected lesson">
            <div className="td-lesson-heading">
              <span className="cs-eyebrow">
                {mode === "learning"
                  ? `MODULE ${module?.number ?? 1}`
                  : question
                    ? `QUESTION ${question.number} / ${count}`
                    : "INTERVIEW Q&A"}
              </span>
              <h2>{mode === "learning" ? cleanTitle(heading) : heading}</h2>
            </div>
            <div className="td-lesson-content" key={`${mode}-${index}`}>
              {mode === "learning" && active === 0 && course.introduction && !locked && (
                <details className="td-qa-context">
                  <summary>Course overview &amp; learning outcomes</summary>
                  <MarkdownContent syntaxColors content={course.introduction} />
                </details>
              )}
              {locked ? (
                <div className="py-10">
                  <p className="mb-4 text-muted-foreground">
                    {available
                      ? "This course is included with Yearly and Lifetime."
                      : "Course content is Coming Soon. Full access is included with Yearly and Lifetime."}
                  </p>
                  <Button asChild>
                    <Link to="/premium-vault">Compare plans — ₹499/year or ₹999 lifetime</Link>
                  </Button>
                </div>
              ) : interactive && mode === "learning" && module ? (
                <ReactLessonStepper content={stripDuplicateHeading(module.content)} moduleNumber={module.number} />
              ) : interactive && mode === "qa" && question ? (
                <ReactFlashcard question={question.question} answer={question.answer} number={question.number} />
              ) : (
                <MarkdownContent
                  syntaxColors
                  content={
                    mode === "learning"
                      ? stripDuplicateHeading(module?.content ?? "This module is empty. Course content is coming soon.")
                      : (question?.answer ?? "Interview questions and answers are coming soon.")
                  }
                />
              )}
              {!locked && course.revision && (
                <details className="td-qa-context">
                  <summary>Quick revision</summary>
                  <MarkdownContent syntaxColors content={course.revision} />
                </details>
              )}
              {!locked && course.resources && (
                <details className="td-qa-context">
                  <summary>Resume readiness, projects &amp; study notes</summary>
                  <MarkdownContent syntaxColors content={course.resources} />
                </details>
              )}
            </div>
            {count > 0 && (
              <div className="td-lesson-bottom">
                {available ? (
                  <Button
                    variant={progress[id] ? "outline" : "default"}
                    onClick={() => setProgress((previous) => ({ ...previous, [id]: !previous[id] }))}
                  >
                    <Check />
                    {progress[id]
                      ? "Marked as complete"
                      : mode === "qa"
                        ? "Mark question reviewed"
                        : "Mark module complete"}
                  </Button>
                ) : (
                  <span />
                )}
                <div>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={mode === "qa" ? "Previous question" : "Previous module"}
                    disabled={index === 0}
                    onClick={() => select(index - 1)}
                  >
                    <ArrowLeft />
                  </Button>
                  <Button variant="outline" disabled={index >= count - 1} onClick={() => select(index + 1)}>
                    Next {mode === "qa" ? "question" : "module"}
                    <ArrowRight />
                  </Button>
                </div>
              </div>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
