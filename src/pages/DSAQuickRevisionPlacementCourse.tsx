import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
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
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { dsaQRModules } from "@/data/dsaQuickRevisionPlacementContent";

const STORAGE_KEY = "dsa-qr-premium-progress-v1";
const CHECKLIST_KEY = "dsa-qr-premium-checklist-v1";

type ProgressMap = Record<string, boolean>;
type ChecklistMap = Record<string, boolean>;

const totalModules = dsaQRModules.length;
const totalDrills = dsaQRModules.reduce((n, m) => n + m.drill.length, 0);

export default function DSAQuickRevisionPlacementCourse() {
  const [progress, setProgress] = useState<ProgressMap>({});
  const [checklist, setChecklist] = useState<ChecklistMap>({});
  const [openModule, setOpenModule] = useState<string>(dsaQRModules[0].id);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  // SEO
  useEffect(() => {
    const prevTitle = document.title;
    document.title = "DSA Quick Revision — Premium Placement Sprint | CodeStudio";
    const setMeta = (name: string, content: string, attr: "name" | "property" = "name") => {
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    setMeta(
      "description",
      "Premium DSA Quick Revision — a 7-module rapid-fire placement sprint covering complexity, arrays, linked lists, trees, DP, backtracking, and exam strategy."
    );
    setMeta("og:title", "DSA Quick Revision — Premium Placement Sprint", "property");
    setMeta("og:description", "Rapid revision cheatsheets, drills & quizzes for placement DSA.", "property");
    setMeta("og:type", "article", "property");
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
    [progress]
  );
  const completedDrills = useMemo(
    () => Object.values(checklist).filter(Boolean).length,
    [checklist]
  );

  const modulePct = Math.round((completedModules / totalModules) * 100);
  const drillPct = Math.round((completedDrills / totalDrills) * 100);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-28 pb-10 relative overflow-hidden">
        <div className="absolute top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/15 blur-[150px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link
            to="/premium-vault"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Premium Vault
          </Link>
          <div className="flex items-center gap-2 mb-3">
            <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0">
              <Sparkles className="w-3 h-3 mr-1" /> Premium Course
            </Badge>
            <Badge variant="outline" className="border-amber-500/30 text-amber-400">
              DSA · Rapid Revision
            </Badge>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-4">
            DSA Quick Revision —{" "}
            <span className="gradient-text">Placement Sprint</span>
          </h1>
          <p className="text-muted-foreground max-w-3xl text-base sm:text-lg">
            Seven power-packed modules covering complexity, arrays &amp; strings, linked lists / stacks / queues,
            trees / heaps / graphs, backtracking &amp; divide-and-conquer, dynamic programming, and final exam strategy.
            Ideal for the last-mile sprint before coding rounds.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            { icon: BookOpen, label: "Modules", value: "7" },
            { icon: ListChecks, label: "Topics", value: "28" },
            { icon: Award, label: "Quizzes", value: "7" },
            { icon: Trophy, label: "Practice Drills", value: "7" },
            { icon: Timer, label: "Self-paced", value: "3h" },
          ].map((s) => (
            <Card key={s.label} className="text-center hover:shadow-md transition-all hover:-translate-y-0.5">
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
        <div className="grid md:grid-cols-2 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <ListChecks className="w-4 h-4 text-primary" /> Module Progress
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  {completedModules} / {totalModules} modules complete
                </span>
                <span className="font-semibold text-primary">{modulePct}%</span>
              </div>
              <Progress value={modulePct} className="h-2" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-500" /> Practice Drill Checklist
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  {completedDrills} / {totalDrills} drills done
                </span>
                <span className="font-semibold text-amber-500">{drillPct}%</span>
              </div>
              <Progress value={drillPct} className="h-2" />
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Sticky module nav + content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid lg:grid-cols-[240px_1fr] gap-8">
          {/* Sidebar */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Modules</CardTitle>
              </CardHeader>
              <CardContent className="p-2">
                <ul className="space-y-1">
                  {dsaQRModules.map((m) => {
                    const done = !!progress[m.id];
                    const active = openModule === m.id;
                    return (
                      <li key={m.id}>
                        <button
                          onClick={() => {
                            setOpenModule(m.id);
                            const el = document.getElementById(m.id);
                            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                          }}
                          className={`w-full text-left px-3 py-2 rounded-md text-sm flex items-start gap-2 transition-colors ${
                            active
                              ? "bg-primary/10 text-primary border border-primary/30"
                              : "text-foreground hover:bg-secondary"
                          }`}
                        >
                          <span className="text-lg leading-none">{m.emoji}</span>
                          <span className="flex-1">
                            <span className="block text-xs text-muted-foreground">Module {m.number}</span>
                            <span className="block leading-tight">{m.title}</span>
                          </span>
                          {done && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </CardContent>
            </Card>
          </aside>

          {/* Content */}
          <div className="min-w-0">
            <Accordion
              type="single"
              collapsible
              value={openModule}
              onValueChange={(v) => setOpenModule(v)}
              className="space-y-3"
            >
              {dsaQRModules.map((m) => (
                <AccordionItem
                  id={m.id}
                  key={m.id}
                  value={m.id}
                  className="border border-border rounded-xl bg-card overflow-hidden scroll-mt-24"
                >
                  <AccordionTrigger className="px-4 py-3 hover:no-underline">
                    <div className="flex items-center gap-3 text-left">
                      <span className="text-2xl">{m.emoji}</span>
                      <div className="min-w-0">
                        <div className="text-xs text-muted-foreground">Module {m.number}</div>
                        <div className="font-semibold text-foreground text-sm sm:text-base">
                          {m.title}
                        </div>
                        <div className="text-xs text-muted-foreground mt-0.5 hidden sm:block">
                          {m.summary}
                        </div>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-4 pb-6">
                    {/* Markdown content */}
                    <article className="prose prose-invert max-w-none prose-headings:font-display prose-h2:text-2xl prose-h3:text-lg prose-h3:mt-6 prose-h4:text-base prose-pre:bg-secondary/60 prose-pre:border prose-pre:border-border prose-pre:rounded-lg prose-code:text-primary prose-code:before:hidden prose-code:after:hidden prose-table:text-sm">
                      <ReactMarkdown>{m.content}</ReactMarkdown>
                    </article>

                    {/* Practice drill */}
                    <Card className="mt-8 border-amber-500/20 bg-amber-500/5">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base flex items-center gap-2">
                          <Zap className="w-4 h-4 text-amber-500" /> Practice Drill
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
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
                                  setChecklist((prev) => ({ ...prev, [key]: !!v }))
                                }
                              />
                              <span
                                className={`text-sm ${
                                  checklist[key]
                                    ? "line-through text-muted-foreground"
                                    : "text-foreground"
                                }`}
                              >
                                {item}
                              </span>
                            </label>
                          );
                        })}
                      </CardContent>
                    </Card>

                    {/* Quiz */}
                    <Card className="mt-6 border-primary/20 bg-primary/5">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base flex items-center gap-2">
                          <Award className="w-4 h-4 text-primary" /> Module Quiz
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        {m.quiz.map((q, qi) => {
                          const key = `${m.id}-q-${qi}`;
                          const picked = quizAnswers[key];
                          return (
                            <div key={key} className="space-y-2">
                              <p className="font-medium text-sm text-foreground">
                                {qi + 1}. {q.q}
                              </p>
                              <div className="grid gap-2">
                                {q.options.map((opt, oi) => {
                                  const isPicked = picked === oi;
                                  const isCorrect = q.answer === oi;
                                  const answered = picked !== undefined;
                                  return (
                                    <button
                                      key={oi}
                                      onClick={() =>
                                        setQuizAnswers((prev) => ({ ...prev, [key]: oi }))
                                      }
                                      className={`text-left text-sm px-3 py-2 rounded-md border transition-all ${
                                        !answered
                                          ? "border-border hover:border-primary/50 bg-background"
                                          : isCorrect
                                          ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-500"
                                          : isPicked
                                          ? "border-red-500/40 bg-red-500/10 text-red-500"
                                          : "border-border bg-background opacity-60"
                                      }`}
                                    >
                                      <span className="inline-flex items-center gap-2">
                                        {answered && isCorrect && (
                                          <CheckCircle2 className="w-4 h-4" />
                                        )}
                                        {answered && !isCorrect && isPicked && (
                                          <XCircle className="w-4 h-4" />
                                        )}
                                        {opt}
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>
                              {picked !== undefined && (
                                <p className="text-xs text-muted-foreground italic pl-1">
                                  {q.explanation}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </CardContent>
                    </Card>

                    {/* Complete toggle */}
                    <div className="mt-6 flex flex-wrap gap-3">
                      <Button
                        onClick={() =>
                          setProgress((prev) => ({ ...prev, [m.id]: !prev[m.id] }))
                        }
                        variant={progress[m.id] ? "outline" : "default"}
                      >
                        {progress[m.id] ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 mr-2" /> Marked as Complete
                          </>
                        ) : (
                          <>
                            <Play className="w-4 h-4 mr-2" /> Mark Module Complete
                          </>
                        )}
                      </Button>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            {/* Bottom CTA */}
            <Card className="mt-10 border-primary/30 bg-gradient-to-br from-primary/10 via-blue-600/5 to-purple-600/10">
              <CardContent className="p-6 text-center">
                <Sparkles className="w-8 h-8 text-primary mx-auto mb-2" />
                <h3 className="text-xl font-display font-bold mb-2">
                  Sprint finished? Keep the momentum going.
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Head back to the Premium Vault and pick your next course.
                </p>
                <Link to="/premium-vault">
                  <Button className="btn-neon neon-glow">
                    <BookOpen className="w-4 h-4 mr-2" /> Explore Premium Vault
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
