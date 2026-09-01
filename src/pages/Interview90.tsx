import { useEffect, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Building2,
  CalendarClock,
  Flame,
  Gauge,
  ListChecks,
  Shuffle,
  Sparkles,
  Target,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { cn } from "@/lib/utils";
import { ALL_COMPANIES, PLAYLISTS, patternsFor, problemsFor, type Problem, type Sheet } from "@/data/interview90";
import { useInterview90 } from "@/hooks/useInterview90";
import { ProgressRing } from "@/components/interview90/ProgressRing";
import { SheetTable } from "@/components/interview90/SheetTable";
import { PatternCard } from "@/components/interview90/PatternCard";
import { PlaylistCard } from "@/components/interview90/PlaylistCard";
import { RevisionHub } from "@/components/interview90/RevisionHub";
import { DifficultyBadge, PatternChip } from "@/components/interview90/shared";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "array", label: "Array Sheet" },
  { id: "string", label: "String Sheet" },
  { id: "roadmap", label: "Pattern Roadmap" },
  { id: "playlists", label: "Playlists" },
  { id: "revision", label: "Revision Hub" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const HERO_CHIPS = [
  "144 Curated Problems",
  "19 Core Patterns",
  "C++ + Java",
  "Brute Force to Optimal",
  "Progress Tracking",
];

const WATCHED_KEY = "cs-interview90-playlists-v1";

export default function Interview90() {
  const api = useInterview90();
  const navigate = useNavigate();
  const [tab, setTab] = useState<TabId>("overview");
  const [watched, setWatched] = useState<string[]>([]);

  useEffect(() => {
    try {
      setWatched(JSON.parse(window.localStorage.getItem(WATCHED_KEY) || "[]"));
    } catch {
      /* ignore */
    }
  }, []);

  const toggleWatched = (id: string) => {
    const next = watched.includes(id) ? watched.filter((w) => w !== id) : [...watched, id];
    setWatched(next);
    try {
      window.localStorage.setItem(WATCHED_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  const open = (p: Problem) =>
    navigate({
      to: "/practice/interview-90/$sheet/$slug",
      params: { sheet: p.sheet === "array" ? "arrays" : "strings", slug: p.slug },
    });

  const pickRandom = () => {
    const p = api.randomUnsolved();
    if (p) open(p);
  };

  const { stats } = api;
  const recommended = [...problemsFor("array"), ...problemsFor("string")]
    .filter((p) => api.get(p.id).status !== "completed")
    .slice(0, 6);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <header className="relative overflow-hidden border-b border-border">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-primary/20 blur-[130px]" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse at 50% 0%, black 40%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse at 50% 0%, black 40%, transparent 75%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-24 sm:pb-14 sm:pt-28">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary">
            <Sparkles className="h-3.5 w-3.5" /> Practice → Interview 90
          </div>
          <h1 className="mt-5 max-w-3xl font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl md:text-5xl">
            Interview 90: <span className="gradient-text">Array &amp; String Pattern Sheet</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
            Master 144 high-yield Array and String problems through the patterns repeatedly used in coding assessments
            and technical interviews.
          </p>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Learn the pattern, understand brute force, optimize confidently, dry-run edge cases, and write
            interview-ready C++ and Java.
          </p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {HERO_CHIPS.map((c) => (
              <li
                key={c}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 px-3 py-1.5 text-xs font-medium text-foreground backdrop-blur"
              >
                {c}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              onClick={() => open(api.continueProblem)}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              <BookOpen className="h-4 w-4" /> Start Learning
            </button>
            <button
              onClick={pickRandom}
              className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold text-foreground hover:border-primary"
            >
              <Shuffle className="h-4 w-4" /> Pick Random Unsolved
            </button>
          </div>

          {/* Stat strip */}
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { label: "Arrays completed", value: `${stats.arrayDone} / ${stats.arrayTotal}` },
              { label: "Strings completed", value: `${stats.stringDone} / ${stats.stringTotal}` },
              { label: "Overall solved", value: `${stats.done} / ${stats.total}` },
              { label: "Current streak", value: `${stats.streak} days` },
              { label: "Estimated completion", value: "8–12 weeks" },
            ].map((s) => (
              <div key={s.label} className="rounded-xl border border-border bg-card/70 p-3 backdrop-blur">
                <p className="font-display text-lg font-bold text-foreground">{s.value}</p>
                <p className="text-[11px] text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Tabs */}
      <nav className="sticky top-16 z-30 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4" role="tablist" aria-label="Interview 90 sections">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                "whitespace-nowrap px-3.5 py-3 text-sm font-semibold transition-colors",
                tab === t.id ? "border-b-2 border-primary text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-4 py-10">
        {!api.hydrated ? (
          <div className="space-y-4" aria-busy="true" aria-live="polite">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-28 animate-pulse rounded-2xl border border-border bg-card/60" />
            ))}
          </div>
        ) : (
          <>
            {tab === "overview" && (
              <div className="space-y-8">
                <div className="grid gap-5 lg:grid-cols-3">
                  <div className="flex items-center gap-5 rounded-2xl border border-border bg-card/80 p-6">
                    <ProgressRing value={stats.done} total={stats.total} label="Overall progress" />
                    <div>
                      <h2 className="font-display text-base font-bold text-foreground">Overall progress</h2>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {stats.done} of {stats.total} problems completed across both sheets.
                      </p>
                      <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Flame className="h-3.5 w-3.5 text-orange-500" /> {stats.streak}-day streak
                      </p>
                    </div>
                  </div>

                  {([
                    { sheet: "array" as Sheet, done: stats.arrayDone, total: stats.arrayTotal, label: "Array Sheet" },
                    { sheet: "string" as Sheet, done: stats.stringDone, total: stats.stringTotal, label: "String Sheet" },
                  ]).map((s) => {
                    const pct = s.total ? Math.round((s.done / s.total) * 100) : 0;
                    return (
                      <div key={s.label} className="rounded-2xl border border-border bg-card/80 p-6">
                        <h2 className="font-display text-base font-bold text-foreground">{s.label}</h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {s.done} / {s.total} solved · {pct}% complete
                        </p>
                        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-secondary">
                          <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
                        </div>
                        <button
                          onClick={() => setTab(s.sheet)}
                          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                        >
                          Open {s.label} <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>

                <div className="grid gap-5 lg:grid-cols-2">
                  <div className="rounded-2xl border border-border bg-card/80 p-6">
                    <h2 className="font-display text-base font-bold text-foreground">Continue Practicing</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Resuming: <span className="font-medium text-foreground">{api.continueProblem.title}</span>
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <PatternChip id={api.continueProblem.pattern} />
                      <DifficultyBadge difficulty={api.continueProblem.difficulty} />
                    </div>
                    <button
                      onClick={() => open(api.continueProblem)}
                      className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
                    >
                      Resume <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="rounded-2xl border border-border bg-card/80 p-6">
                    <div className="flex items-center gap-2">
                      <Target className="h-4 w-4 text-primary" />
                      <h2 className="font-display text-base font-bold text-foreground">Today&apos;s Goal</h2>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">Target: 2 problems</p>
                    <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                      <li>• Solve 1 new problem</li>
                      <li>• Revise 1 previously solved problem</li>
                      <li>• Complete one dry-run note</li>
                    </ul>
                    <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                      <CalendarClock className="h-3.5 w-3.5 text-orange-500" /> {stats.dueToday.length} revisions due today
                    </p>
                  </div>
                </div>

                <section className="rounded-2xl border border-border bg-card/80 p-6">
                  <h2 className="font-display text-base font-bold text-foreground">How to Use This Sheet</h2>
                  <ol className="mt-3 space-y-2 text-sm text-muted-foreground">
                    {[
                      "Learn one pattern at a time from the Pattern Roadmap.",
                      "Attempt the problem yourself, without opening the solution.",
                      "Compare the brute force and the optimal approach line by line.",
                      "Write a dry run for your own custom example.",
                      "Revisit the question using the spaced revision schedule.",
                    ].map((s, i) => (
                      <li key={s} className="flex gap-2">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[11px] font-bold text-primary">
                          {i + 1}
                        </span>
                        {s}
                      </li>
                    ))}
                  </ol>
                </section>

                <section className="rounded-2xl border border-border bg-card/80 p-6">
                  <div className="flex items-center gap-2">
                    <Gauge className="h-4 w-4 text-primary" />
                    <h2 className="font-display text-base font-bold text-foreground">Interview Readiness Meter</h2>
                  </div>
                  <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-emerald-500 transition-[width]"
                      style={{ width: `${stats.readiness}%` }}
                    />
                  </div>
                  <p className="mt-2 text-sm font-semibold text-foreground">{stats.readiness}% ready</p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                    {[
                      { label: "Completion", value: `${Math.round((stats.done / stats.total) * 100)}%` },
                      { label: "Medium solved", value: stats.mediumSolved },
                      { label: "Hard solved", value: stats.hardSolved },
                      { label: "Revisions done", value: stats.revisedAtLeastOnce },
                      { label: "Mock score", value: "self-tracked" },
                    ].map((m) => (
                      <div key={m.label} className="rounded-xl border border-border bg-secondary/40 p-3">
                        <p className="font-display text-base font-bold text-foreground">{m.value}</p>
                        <p className="text-[11px] text-muted-foreground">{m.label}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h2 className="mb-4 font-display text-lg font-bold text-foreground">Recommended Next Problems</h2>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {recommended.map((p) => (
                      <Link
                        key={p.id}
                        to="/practice/interview-90/$sheet/$slug"
                        params={{ sheet: p.sheet === "array" ? "arrays" : "strings", slug: p.slug }}
                        className="rounded-2xl border border-border bg-card/80 p-4 transition-shadow hover:shadow-xl"
                      >
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                          {p.sheet === "array" ? "Array" : "String"} · #{p.number}
                        </p>
                        <h3 className="mt-1 font-semibold text-foreground">{p.title}</h3>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          <PatternChip id={p.pattern} />
                          <DifficultyBadge difficulty={p.difficulty} />
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>

                <section className="rounded-2xl border border-border bg-card/80 p-6">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-primary" />
                    <h2 className="font-display text-base font-bold text-foreground">Company Focus</h2>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Covers the most reusable Array and String patterns for a wide range of campus and product-company
                    coding rounds.
                  </p>
                  <div className="mt-4 space-y-3">
                    {[
                      { label: "Service companies", list: ALL_COMPANIES.service },
                      { label: "Product companies", list: ALL_COMPANIES.product },
                    ].map((g) => (
                      <div key={g.label}>
                        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                          {g.label}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {g.list.map((c) => (
                            <button
                              key={c}
                              onClick={() => setTab("array")}
                              className="rounded-full border border-border bg-secondary/70 px-3 py-1.5 text-xs font-medium text-foreground hover:border-primary"
                            >
                              {c}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {tab === "array" && <SheetTable sheet="array" api={api} />}
            {tab === "string" && <SheetTable sheet="string" api={api} />}

            {tab === "roadmap" && (
              <div className="space-y-10">
                {(["array", "string"] as Sheet[]).map((s) => (
                  <section key={s}>
                    <div className="mb-4 flex items-center gap-2">
                      <ListChecks className="h-4 w-4 text-primary" />
                      <h2 className="font-display text-lg font-bold text-foreground">
                        {s === "array" ? "Array Pattern Roadmap" : "String Pattern Roadmap"}
                      </h2>
                    </div>
                    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                      {patternsFor(s).map((pt) => (
                        <PatternCard
                          key={pt.id}
                          pattern={pt}
                          problems={problemsFor(s).filter(
                            (p) => p.pattern === pt.id || p.alsoAppearsIn?.includes(pt.id),
                          )}
                          progressOf={api.get}
                          onStart={open}
                        />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            )}

            {tab === "playlists" && (
              <section>
                <h2 className="mb-2 font-display text-lg font-bold text-foreground">Recommended Video Playlists</h2>
                <p className="mb-6 text-sm text-muted-foreground">
                  Use videos to build intuition, then come back to the editorial for implementation and edge cases.
                </p>
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {PLAYLISTS.map((pl) => (
                    <PlaylistCard
                      key={pl.id}
                      playlist={pl}
                      watched={watched.includes(pl.id)}
                      onToggleWatched={() => toggleWatched(pl.id)}
                    />
                  ))}
                </div>
              </section>
            )}

            {tab === "revision" && <RevisionHub api={api} />}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
