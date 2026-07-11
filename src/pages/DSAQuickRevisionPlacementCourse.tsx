import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { RecommendedNext } from "@/components/RecommendedNext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Zap,
  BookOpen,
  ListChecks,
  Timer,
  Award,
  Trophy,
  Play,
  ArrowLeft,
  Sparkles,
  ChevronRight,
  Copy,
  Check,
  Code2,
  GraduationCap,
} from "lucide-react";
import { dsaQRModules } from "@/data/dsaQuickRevisionPlacementContent";

const STORAGE_KEY = "dsa-qr-premium-progress-v2";
const CHECKLIST_KEY = "dsa-qr-premium-checklist-v2";

const totalModules = dsaQRModules.length;
const totalDrills = dsaQRModules.reduce((n, m) => n + m.drill.length, 0);

/* -------------------------------------------------------------------------- */
/*  Code block with copy                                                      */
/* -------------------------------------------------------------------------- */

function CodeBlock({ code, lang }: { code: string; lang?: string }) {
  const [copied, setCopied] = useState(false);
  const lines = code.replace(/\n$/, "").split("\n");
  return (
    <div className="my-5 rounded-lg border border-border bg-muted/40 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-muted/60">
        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
          <Code2 className="w-3.5 h-3.5" /> {lang || "code"}
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="h-7 px-2 text-xs"
          onClick={() => {
            navigator.clipboard.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          <span className="ml-1">{copied ? "Copied" : "Copy"}</span>
        </Button>
      </div>
      <pre className="p-4 text-xs md:text-sm overflow-x-auto font-mono leading-relaxed bg-background/40">
        <code className="text-foreground">
          {lines.map((ln, idx) => (
            <div key={idx} className="flex">
              <span className="select-none text-muted-foreground/50 pr-4 text-right w-8 shrink-0">
                {idx + 1}
              </span>
              <span className="whitespace-pre">{ln || " "}</span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Markdown renderer with custom components                                  */
/* -------------------------------------------------------------------------- */

function MarkdownContent({ content }: { content: string }) {
  return (
    <div className="text-foreground/90">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }) => (
            <h3 className="text-xl md:text-2xl font-display font-semibold text-foreground mt-8 mb-3 first:mt-0">
              {children}
            </h3>
          ),
          h3: ({ children }) => (
            <h4 className="text-base md:text-lg font-semibold text-foreground mt-6 mb-2">
              {children}
            </h4>
          ),
          h4: ({ children }) => (
            <h5 className="text-sm md:text-base font-semibold text-foreground/90 mt-4 mb-1.5">
              {children}
            </h5>
          ),
          p: ({ children }) => (
            <p className="text-sm md:text-[15px] leading-relaxed my-3 text-foreground/85">
              {children}
            </p>
          ),
          ul: ({ children }) => (
            <ul className="list-disc pl-6 my-3 space-y-1.5 text-sm md:text-[15px] text-foreground/85">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal pl-6 my-3 space-y-1.5 text-sm md:text-[15px] text-foreground/85">
              {children}
            </ol>
          ),
          li: ({ children }) => <li className="leading-relaxed">{children}</li>,
          strong: ({ children }) => (
            <strong className="font-semibold text-foreground">{children}</strong>
          ),
          em: ({ children }) => <em className="italic text-foreground/90">{children}</em>,
          hr: () => <hr className="my-6 border-border/70" />,
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-primary/40 bg-primary/5 pl-4 pr-3 py-2 my-4 text-sm italic text-foreground/85 rounded-r">
              {children}
            </blockquote>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-2 hover:text-primary/80"
            >
              {children}
            </a>
          ),
          table: ({ children }) => (
            <div className="my-5 overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-sm border-collapse">{children}</table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="bg-muted/60 text-foreground">{children}</thead>
          ),
          tr: ({ children }) => (
            <tr className="border-b border-border last:border-0">{children}</tr>
          ),
          th: ({ children }) => (
            <th className="text-left font-semibold px-3 py-2 border-r border-border last:border-0">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="px-3 py-2 align-top border-r border-border last:border-0 text-foreground/85">
              {children}
            </td>
          ),
          code: ({ inline, className, children }: any) => {
            const text = String(children ?? "").replace(/\n$/, "");
            if (inline) {
              return (
                <code className="px-1.5 py-0.5 rounded bg-muted text-primary font-mono text-[0.85em]">
                  {text}
                </code>
              );
            }
            const langMatch = /language-(\w+)/.exec(className || "");
            return <CodeBlock code={text} lang={langMatch?.[1]} />;
          },
          pre: ({ children }) => <>{children}</>,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Module quiz component                                                     */
/* -------------------------------------------------------------------------- */

function ModuleQuiz({
  moduleNum,
  questions,
}: {
  moduleNum: number;
  questions: { q: string; options: string[]; answer: number; explanation: string }[];
}) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const score = Object.entries(answers).filter(
    ([i, a]) => questions[Number(i)]?.answer === a,
  ).length;

  return (
    <div className="mt-6 rounded-lg border border-primary/20 bg-primary/5 p-5">
      <div className="flex items-center gap-2 mb-4">
        <Award className="w-4 h-4 text-primary" />
        <h4 className="font-semibold text-foreground">Module {moduleNum} Quiz</h4>
      </div>
      <div className="space-y-5">
        {questions.map((q, i) => (
          <div key={i}>
            <div className="text-sm font-medium mb-2 text-foreground">
              {i + 1}. {q.q}
            </div>
            <div className="grid sm:grid-cols-2 gap-2">
              {q.options.map((opt, oi) => {
                const picked = answers[i] === oi;
                const correct = submitted && q.answer === oi;
                const wrong = submitted && picked && q.answer !== oi;
                return (
                  <button
                    key={oi}
                    onClick={() =>
                      !submitted && setAnswers({ ...answers, [i]: oi })
                    }
                    className={`text-left text-sm px-3 py-2 rounded-md border transition-colors ${
                      correct
                        ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                        : wrong
                          ? "border-red-500/40 bg-red-500/10 text-red-700 dark:text-red-300"
                          : picked
                            ? "border-primary bg-primary/10 text-foreground"
                            : "border-border hover:border-primary/50 text-foreground/80"
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {submitted && (
              <div className="mt-2 text-xs text-muted-foreground">
                <span className="font-medium text-primary">Explanation:</span>{" "}
                {q.explanation}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-3 items-center">
        {!submitted ? (
          <Button
            size="sm"
            onClick={() => setSubmitted(true)}
            disabled={Object.keys(answers).length !== questions.length}
          >
            Submit Quiz
          </Button>
        ) : (
          <>
            <Badge variant="secondary">
              Score: {score} / {questions.length}
            </Badge>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setAnswers({});
                setSubmitted(false);
              }}
            >
              Retry
            </Button>
          </>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

const MODULE_META: Record<number, { topics: number; time: string; difficulty: string }> = {
  1: { topics: 5, time: "25 min", difficulty: "Foundations" },
  2: { topics: 4, time: "30 min", difficulty: "Beginner → Intermediate" },
  3: { topics: 4, time: "30 min", difficulty: "Intermediate" },
  4: { topics: 5, time: "35 min", difficulty: "Intermediate" },
  5: { topics: 4, time: "25 min", difficulty: "Intermediate" },
  6: { topics: 5, time: "30 min", difficulty: "Advanced" },
  7: { topics: 6, time: "20 min", difficulty: "Strategy" },
};

export default function DSAQuickRevisionPlacementCourse() {
  const [checklist, setChecklist] = useState<Record<string, boolean>>({});
  const [progress, setProgress] = useState<Record<string, boolean>>({});
  const [activeSection, setActiveSection] = useState<string>("hero");

  // SEO
  useEffect(() => {
    const prevTitle = document.title;
    document.title = "DSA Quick Revision — Placement Sprint | CodeStudio Premium";
    const setMeta = (name: string, content: string, attr: "name" | "property" = "name") => {
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    const desc =
      "Premium DSA Quick Revision — a 7-module rapid-fire placement sprint covering complexity, arrays, linked lists, trees, DP, backtracking, and exam strategy.";
    setMeta("description", desc);
    setMeta("og:title", "DSA Quick Revision — CodeStudio Premium", "property");
    setMeta("og:description", desc, "property");
    setMeta("og:type", "website", "property");
    setMeta("twitter:card", "summary_large_image");
    return () => {
      document.title = prevTitle;
    };
  }, []);

  useEffect(() => {
    try {
      const p = localStorage.getItem(STORAGE_KEY);
      const c = localStorage.getItem(CHECKLIST_KEY);
      if (p) setProgress(JSON.parse(p));
      if (c) setChecklist(JSON.parse(c));
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);
  useEffect(() => {
    localStorage.setItem(CHECKLIST_KEY, JSON.stringify(checklist));
  }, [checklist]);

  const completedModules = useMemo(
    () => dsaQRModules.filter((m) => progress[m.id]).length,
    [progress],
  );
  const completedDrills = useMemo(
    () => Object.values(checklist).filter(Boolean).length,
    [checklist],
  );
  const totalItems = totalModules + totalDrills;
  const doneItems = completedModules + completedDrills;
  const progressPct = totalItems ? Math.round((doneItems / totalItems) * 100) : 0;

  const navSections = [
    { id: "hero", label: "Introduction" },
    ...dsaQRModules.map((m) => ({ id: m.id, label: `Module ${m.number}` })),
    { id: "interview", label: "Practice Drills" },
    { id: "checklist", label: "Revision Checklist" },
    { id: "final", label: "Final CTA" },
  ];

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    navSections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 pt-20">
        {/* Hero */}
        <section
          id="hero"
          className="relative overflow-hidden border-b border-border bg-gradient-to-br from-amber-500/10 via-primary/5 to-transparent"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--primary)/0.12),transparent_60%)]" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
            <Link
              to="/premium-vault"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Premium Vault
            </Link>
            <div className="grid md:grid-cols-[1fr_auto] gap-8 items-center">
              <div>
                <Badge className="mb-4" variant="secondary">
                  <Sparkles className="w-3 h-3 mr-1" /> Premium DSA Course
                </Badge>
                <h1 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4 leading-tight">
                  DSA Quick Revision
                  <span className="block text-primary">Placement Sprint Playbook</span>
                </h1>
                <p className="text-base md:text-lg text-muted-foreground max-w-2xl mb-6">
                  Seven power-packed modules covering complexity, arrays &amp;
                  strings, linked lists / stacks / queues, trees / heaps /
                  graphs, backtracking, dynamic programming, and final exam
                  strategy — the last-mile sprint before coding rounds.
                </p>
                <div className="flex flex-wrap gap-3 mb-6 text-sm">
                  <Badge variant="outline" className="gap-1">
                    <Timer className="w-3.5 h-3.5" /> ~3 hrs self-paced
                  </Badge>
                  <Badge variant="outline" className="gap-1">
                    <GraduationCap className="w-3.5 h-3.5" /> Beginner → Advanced
                  </Badge>
                  <Badge variant="outline" className="gap-1">
                    <Award className="w-3.5 h-3.5" /> Interview Ready
                  </Badge>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button
                    size="lg"
                    onClick={() =>
                      document
                        .getElementById(dsaQRModules[0]?.id)
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                  >
                    <Play className="w-4 h-4" /> Start Learning
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() =>
                      document
                        .getElementById("modules")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                  >
                    View Modules
                  </Button>
                </div>
              </div>
              <div className="hidden md:flex justify-center">
                <div className="w-48 h-48 rounded-3xl bg-gradient-to-br from-primary/20 to-amber-500/20 border border-primary/20 flex items-center justify-center backdrop-blur-sm">
                  <Zap className="w-24 h-24 text-primary" strokeWidth={1.5} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {[
              { icon: BookOpen, label: "Modules", value: "7" },
              { icon: ListChecks, label: "Topics", value: "28" },
              { icon: Award, label: "Quizzes", value: "7" },
              { icon: Trophy, label: "Practice Drills", value: String(totalDrills) },
              { icon: Timer, label: "Self-paced", value: "3h" },
            ].map((s) => (
              <Card
                key={s.label}
                className="text-center hover:shadow-md transition-all hover:-translate-y-0.5 animate-fade-in"
              >
                <CardContent className="p-4">
                  <s.icon className="w-5 h-5 mx-auto mb-2 text-primary" />
                  <div className="text-xl font-bold text-foreground">{s.value}</div>
                  <div className="text-xs text-muted-foreground">{s.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Progress */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <ListChecks className="w-4 h-4 text-primary" /> Your Learning Progress
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Progress value={progressPct} />
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                <div>
                  <div className="text-muted-foreground">Modules complete</div>
                  <div className="font-semibold text-foreground">
                    {completedModules} / {totalModules}
                  </div>
                </div>
                <div>
                  <div className="text-muted-foreground">Drills done</div>
                  <div className="font-semibold text-foreground">
                    {completedDrills} / {totalDrills}
                  </div>
                </div>
                <div>
                  <div className="text-muted-foreground">Remaining items</div>
                  <div className="font-semibold text-foreground">{totalItems - doneItems}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Completion</div>
                  <div className="font-semibold text-primary">{progressPct}%</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Body with sticky nav */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="grid lg:grid-cols-[220px_1fr] gap-8">
            {/* Sticky Sidebar */}
            <aside className="hidden lg:block">
              <nav className="sticky top-24 space-y-1">
                <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 px-3">
                  On this page
                </div>
                {navSections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors ${
                      activeSection === s.id
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    }`}
                  >
                    <ChevronRight className="w-3.5 h-3.5" /> {s.label}
                  </a>
                ))}
              </nav>
            </aside>

            {/* Content */}
            <div id="modules" className="min-w-0 space-y-6">
              {dsaQRModules.map((m) => {
                const meta = MODULE_META[m.number];
                return (
                  <Card key={m.id} id={m.id} className="scroll-mt-24 overflow-hidden">
                    <Accordion
                      type="single"
                      collapsible
                      defaultValue={m.number === 1 ? m.id : undefined}
                    >
                      <AccordionItem value={m.id} className="border-0">
                        <AccordionTrigger className="px-6 hover:no-underline">
                          <div className="flex-1 flex items-start gap-4 text-left">
                            <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-xl shrink-0">
                              {m.emoji}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1 flex-wrap">
                                <Badge variant="secondary" className="text-[10px]">
                                  Module {m.number}
                                </Badge>
                                {meta && (
                                  <>
                                    <Badge variant="outline" className="text-[10px]">
                                      {meta.topics} topics
                                    </Badge>
                                    <Badge variant="outline" className="text-[10px]">
                                      <Timer className="w-3 h-3 mr-1" />
                                      {meta.time}
                                    </Badge>
                                    <Badge variant="outline" className="text-[10px]">
                                      {meta.difficulty}
                                    </Badge>
                                  </>
                                )}
                              </div>
                              <div className="text-base md:text-lg font-display font-semibold text-foreground">
                                {m.title}
                              </div>
                              <div className="text-xs text-muted-foreground mt-1">
                                {m.summary}
                              </div>
                            </div>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-6">
                          <MarkdownContent content={m.content} />

                          {/* Practice Drill */}
                          <div className="mt-8 rounded-lg border border-amber-500/20 bg-amber-500/5 p-5">
                            <div className="flex items-center gap-2 mb-3">
                              <Zap className="w-4 h-4 text-amber-500" />
                              <h4 className="font-semibold text-foreground">
                                Practice Drill
                              </h4>
                            </div>
                            <div className="space-y-2">
                              {m.drill.map((item, i) => {
                                const key = `${m.id}-drill-${i}`;
                                return (
                                  <label
                                    key={key}
                                    className="flex items-start gap-3 cursor-pointer group"
                                  >
                                    <Checkbox
                                      checked={!!checklist[key]}
                                      onCheckedChange={(v) =>
                                        setChecklist((prev) => ({
                                          ...prev,
                                          [key]: !!v,
                                        }))
                                      }
                                      className="mt-0.5"
                                    />
                                    <span
                                      className={`text-sm ${
                                        checklist[key]
                                          ? "line-through text-muted-foreground"
                                          : "text-foreground/90"
                                      }`}
                                    >
                                      {item}
                                    </span>
                                  </label>
                                );
                              })}
                            </div>
                          </div>

                          {/* Quiz */}
                          <ModuleQuiz moduleNum={m.number} questions={m.quiz} />

                          {/* Complete toggle */}
                          <div className="mt-6 flex flex-wrap gap-3">
                            <Button
                              onClick={() =>
                                setProgress((prev) => ({
                                  ...prev,
                                  [m.id]: !prev[m.id],
                                }))
                              }
                              variant={progress[m.id] ? "outline" : "default"}
                              size="sm"
                            >
                              {progress[m.id] ? (
                                <>
                                  <Check className="w-4 h-4" /> Marked as Complete
                                </>
                              ) : (
                                <>
                                  <Play className="w-4 h-4" /> Mark Module Complete
                                </>
                              )}
                            </Button>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </Card>
                );
              })}

              {/* Practice Drill Bank */}
              <section id="interview" className="scroll-mt-24 pt-6">
                <div className="flex items-center gap-2 mb-4">
                  <Trophy className="w-5 h-5 text-primary" />
                  <h2 className="text-2xl font-display font-bold text-foreground">
                    Practice Drill Bank
                  </h2>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Every practice drill from the sprint, organised by module.
                  Rehearse these out loud until they feel automatic.
                </p>
                <Accordion type="multiple" className="space-y-3">
                  {dsaQRModules.map((m, i) => (
                    <Card key={m.id}>
                      <AccordionItem value={`bank-${i}`} className="border-0">
                        <AccordionTrigger className="px-5 hover:no-underline">
                          <div className="flex items-center gap-3 flex-1 text-left">
                            <Badge variant="secondary" className="text-[10px]">
                              Module {m.number}
                            </Badge>
                            <span className="font-semibold text-foreground">
                              {m.title}
                            </span>
                            <span className="text-xs text-muted-foreground ml-auto pr-2">
                              {m.drill.length} drills
                            </span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-5 pb-5">
                          <ol className="list-decimal pl-5 space-y-2 text-sm text-foreground/90">
                            {m.drill.map((q, qi) => (
                              <li key={qi}>{q}</li>
                            ))}
                          </ol>
                        </AccordionContent>
                      </AccordionItem>
                    </Card>
                  ))}
                </Accordion>
              </section>

              {/* Revision Checklist */}
              <section id="checklist" className="scroll-mt-24 pt-6">
                <div className="flex items-center gap-2 mb-4">
                  <ListChecks className="w-5 h-5 text-primary" />
                  <h2 className="text-2xl font-display font-bold text-foreground">
                    Final Revision Checklist
                  </h2>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Tick items as you master them — progress saves automatically.
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  {dsaQRModules.map((m) => (
                    <Card key={m.id}>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">
                          Module {m.number} – {m.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        {m.drill.map((item, ii) => {
                          const key = `${m.id}-drill-${ii}`;
                          return (
                            <label
                              key={key}
                              className="flex items-start gap-2 text-sm cursor-pointer group"
                            >
                              <Checkbox
                                checked={!!checklist[key]}
                                onCheckedChange={(v) =>
                                  setChecklist((prev) => ({
                                    ...prev,
                                    [key]: !!v,
                                  }))
                                }
                                className="mt-0.5"
                              />
                              <span
                                className={`transition-colors ${
                                  checklist[key]
                                    ? "line-through text-muted-foreground"
                                    : "text-foreground/90 group-hover:text-foreground"
                                }`}
                              >
                                {item}
                              </span>
                            </label>
                          );
                        })}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>

              {/* Final CTA */}
              <section id="final" className="scroll-mt-24 pt-6">
                <Card className="bg-gradient-to-br from-primary/10 via-amber-500/5 to-transparent border-primary/20 overflow-hidden">
                  <CardContent className="p-8 md:p-12 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-primary/15 border border-primary/20 flex items-center justify-center mx-auto mb-4">
                      <Trophy className="w-8 h-8 text-primary" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-display font-bold mb-2 text-foreground">
                      Congratulations!
                    </h2>
                    <p className="text-muted-foreground max-w-xl mx-auto mb-6">
                      You've finished the CodeStudio DSA Quick Revision Sprint.
                      Revise, drill, and walk into your placement round with
                      confidence.
                    </p>
                    <div className="flex flex-wrap gap-3 justify-center">
                      <Button
                        size="lg"
                        onClick={() =>
                          document
                            .getElementById("modules")
                            ?.scrollIntoView({ behavior: "smooth" })
                        }
                      >
                        <BookOpen className="w-4 h-4" /> Review Course
                      </Button>
                      <Button size="lg" variant="outline" asChild>
                        <Link to="/premium-vault">
                          <ArrowLeft className="w-4 h-4" /> Back to Courses
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </section>
            </div>
          </div>
        </section>
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <RecommendedNext currentId="dsa-quick-revision" />
      </section>
            </main>

      <Footer />
    </div>
  );
}
