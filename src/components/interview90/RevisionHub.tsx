import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { AlertTriangle, BookmarkCheck, CalendarClock, ClipboardList, Target } from "lucide-react";
import { cn } from "@/lib/utils";
import { REVISION_LADDER, patternName, type Problem } from "@/data/interview90";
import type { Interview90Api } from "@/hooks/useInterview90";
import { DifficultyBadge, PatternChip } from "./shared";

const TABS = [
  { id: "due-today", label: "Due Today" },
  { id: "due-week", label: "Due This Week" },
  { id: "mistakes", label: "Mistake Book" },
  { id: "bookmarks", label: "Bookmarks" },
  { id: "mock", label: "Mock Tests" },
] as const;

type TabId = (typeof TABS)[number]["id"];

function ProblemRow({ p, api }: { p: Problem; api: Interview90Api }) {
  const st = api.get(p.id);
  return (
    <div className="rounded-xl border border-border bg-card/70 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          to="/practice/interview-90/$sheet/$slug"
          params={{ sheet: p.sheet === "array" ? "arrays" : "strings", slug: p.slug }}
          className="font-semibold text-foreground hover:text-primary"
        >
          #{p.number} {p.title}
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <PatternChip id={p.pattern} />
          <DifficultyBadge difficulty={p.difficulty} />
        </div>
      </div>
      {st.revisionDueDate && (
        <p className="mt-2 text-xs text-muted-foreground">
          Revision {(st.revisionStage ?? 0) + 1} of {REVISION_LADDER.length} · due {st.revisionDueDate}
        </p>
      )}
      {st.mistake && (
        <p className="mt-2 rounded-lg border border-amber-500/30 bg-amber-500/10 p-2 text-xs text-foreground">
          <strong>Mistake:</strong> {st.mistake}
        </p>
      )}
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          onClick={() => api.completeRevision(p.id)}
          className="rounded-lg border border-border px-2.5 py-1.5 text-xs font-semibold text-foreground hover:border-primary"
        >
          Mark revision complete
        </button>
        {(["low", "medium", "high"] as const).map((c) => (
          <button
            key={c}
            onClick={() => api.setConfidence(p.id, c)}
            aria-pressed={st.confidence === c}
            className={cn(
              "rounded-lg border px-2.5 py-1.5 text-xs font-semibold capitalize",
              st.confidence === c ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground",
            )}
          >
            {c} confidence
          </button>
        ))}
      </div>
    </div>
  );
}

function Empty({ text }: { text: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
      {text}
    </div>
  );
}

export function RevisionHub({ api }: { api: Interview90Api }) {
  const [tab, setTab] = useState<TabId>("due-today");
  const { stats, weakPatterns } = api;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-border bg-card/80 p-5">
        <h2 className="font-display text-lg font-bold text-foreground">Revision Hub</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Spaced repetition schedule: revise 1, 3, 7, 21 and 45 days after you complete a problem.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {REVISION_LADDER.map((d, i) => (
            <span key={d} className="rounded-full border border-border bg-secondary/70 px-2.5 py-1 text-xs font-medium text-muted-foreground">
              Revision {i + 1}: +{d}d
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Revision hub sections">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              "rounded-xl border px-3.5 py-2 text-sm font-semibold transition-colors",
              tab === t.id ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:text-foreground",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "due-today" && (
        <div className="space-y-3">
          {stats.dueToday.length === 0 ? (
            <Empty text="Nothing is due today. Complete a problem to start its revision schedule." />
          ) : (
            stats.dueToday.map((p) => <ProblemRow key={p.id} p={p} api={api} />)
          )}
        </div>
      )}

      {tab === "due-week" && (
        <div className="space-y-3">
          {stats.dueThisWeek.length === 0 ? (
            <Empty text="No revisions scheduled for the next 7 days." />
          ) : (
            stats.dueThisWeek.map((p) => <ProblemRow key={p.id} p={p} api={api} />)
          )}
        </div>
      )}

      {tab === "mistakes" && (
        <div className="space-y-3">
          {stats.mistakes.length === 0 ? (
            <Empty text="Your mistake book is empty. Add a mistake note from any problem page." />
          ) : (
            stats.mistakes.map((p) => <ProblemRow key={p.id} p={p} api={api} />)
          )}
        </div>
      )}

      {tab === "bookmarks" && (
        <div className="space-y-3">
          {stats.bookmarks.length === 0 ? (
            <Empty text="No bookmarks yet. Use the bookmark icon in the sheet tables." />
          ) : (
            stats.bookmarks.map((p) => <ProblemRow key={p.id} p={p} api={api} />)
          )}
        </div>
      )}

      {tab === "mock" && (
        <div className="grid gap-4 md:grid-cols-2">
          {[
            { title: "Array Pattern Mock — 3 problems", detail: "Pick one hashing, one two-pointer and one binary-search question. 90 minutes." },
            { title: "String Pattern Mock — 3 problems", detail: "One frequency map, one sliding window, one parsing question. 90 minutes." },
            { title: "Mixed Revision Mock — 5 problems", detail: "Only questions you have already solved. 120 minutes, no editorial." },
            { title: "Hard Set — 2 problems", detail: "Two hard questions from your weakest pattern. 90 minutes." },
          ].map((m) => (
            <div key={m.title} className="rounded-2xl border border-border bg-card/70 p-5">
              <div className="mb-2 flex items-center gap-2">
                <ClipboardList className="h-4 w-4 text-primary" />
                <h3 className="font-semibold text-foreground">{m.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground">{m.detail}</p>
              <p className="mt-3 text-xs text-muted-foreground">
                Self-timed format — track your score in your own notes for now.
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Pattern weakness report */}
      <div className="rounded-2xl border border-border bg-card/80 p-5">
        <div className="mb-3 flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-amber-500" />
          <h3 className="font-display text-base font-bold text-foreground">Pattern Weakness Report</h3>
        </div>
        {weakPatterns.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No weak patterns detected yet. Rate your confidence after solving to build this report.
          </p>
        ) : (
          <ul className="space-y-3">
            {weakPatterns.map((w) => (
              <li key={w.pattern} className="rounded-xl border border-border bg-secondary/40 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-foreground">{patternName(w.pattern)}</span>
                  <span className="text-xs text-muted-foreground">
                    {w.low} low-confidence · {w.overdue} overdue · {w.done}/{w.total} solved
                  </span>
                </div>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Target className="h-3.5 w-3.5 text-primary" />
                  Suggested action: revise the concept notes, then solve 2 similar problems from this pattern.
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { icon: CalendarClock, label: "Due today", value: stats.dueToday.length },
          { icon: BookmarkCheck, label: "Bookmarked", value: stats.bookmarks.length },
          { icon: ClipboardList, label: "Mistake notes", value: stats.mistakes.length },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card/70 p-4">
            <s.icon className="mb-2 h-4 w-4 text-primary" />
            <p className="font-display text-xl font-bold text-foreground">{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RevisionHub;
