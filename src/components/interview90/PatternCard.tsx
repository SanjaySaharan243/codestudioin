import { useState } from "react";
import { ChevronDown, Play, StickyNote } from "lucide-react";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import type { PatternMeta, Problem, ProblemProgress } from "@/data/interview90";
import { DifficultyBadge } from "./shared";

export function PatternCard({
  pattern,
  problems,
  progressOf,
  onStart,
}: {
  pattern: PatternMeta;
  problems: Problem[];
  progressOf: (id: string) => ProblemProgress;
  onStart: (p: Problem) => void;
}) {
  const [openNotes, setOpenNotes] = useState(false);
  const done = problems.filter((p) => progressOf(p.id).status === "completed").length;
  const pct = problems.length ? Math.round((done / problems.length) * 100) : 0;
  const dist = {
    easy: problems.filter((p) => p.difficulty === "easy").length,
    medium: problems.filter((p) => p.difficulty === "medium").length,
    hard: problems.filter((p) => p.difficulty === "hard").length,
  };
  const featured = problems.slice(0, 2);

  return (
    <div className="flex h-full flex-col rounded-2xl border border-border bg-card/80 p-5 backdrop-blur transition-shadow hover:shadow-xl">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            Step {pattern.order}
          </p>
          <h3 className="font-display text-base font-bold text-foreground">{pattern.name}</h3>
        </div>
        <span className={cn("rounded-full border px-2 py-0.5 text-[11px] font-semibold", pattern.chip)}>
          {problems.length} questions
        </span>
      </div>

      <p className="mb-4 text-sm text-muted-foreground">{pattern.whenToUse}</p>

      <div className="mb-3">
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="font-medium text-foreground">
            {done} / {problems.length} solved
          </span>
          <span className="text-muted-foreground">{pct}%</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
          <div className="h-full rounded-full bg-primary transition-[width]" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-1.5">
        {dist.easy > 0 && <DifficultyBadge difficulty="easy" className="!text-[10px]" />}
        {dist.medium > 0 && <DifficultyBadge difficulty="medium" className="!text-[10px]" />}
        {dist.hard > 0 && <DifficultyBadge difficulty="hard" className="!text-[10px]" />}
        <span className="rounded-full border border-border bg-secondary/70 px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
          {dist.easy}E · {dist.medium}M · {dist.hard}H
        </span>
      </div>

      <div className="mb-4">
        <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          Interview clues
        </p>
        <ul className="space-y-1 text-xs text-muted-foreground">
          {pattern.clues.map((c) => (
            <li key={c} className="flex gap-1.5">
              <span className="text-primary">•</span> {c}
            </li>
          ))}
        </ul>
      </div>

      {featured.length > 0 && (
        <div className="mb-4 space-y-1.5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Featured</p>
          {featured.map((p) => (
            <Link
              key={p.id}
              to="/practice/interview-90/$sheet/$slug"
              params={{ sheet: p.sheet === "array" ? "arrays" : "strings", slug: p.slug }}
              className="block truncate text-xs font-medium text-foreground hover:text-primary"
            >
              #{p.number} {p.title}
            </Link>
          ))}
        </div>
      )}

      {openNotes && (
        <div className="mb-4 rounded-xl border border-border bg-secondary/40 p-3">
          <ul className="space-y-1.5 text-xs text-muted-foreground">
            {pattern.notes.map((n) => (
              <li key={n}>— {n}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-auto flex gap-2">
        <button
          onClick={() => featured[0] && onStart(featured[0])}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-primary py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          <Play className="h-3.5 w-3.5" /> Start Pattern
        </button>
        <button
          onClick={() => setOpenNotes((v) => !v)}
          aria-expanded={openNotes}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border px-3 py-2 text-sm font-semibold text-foreground"
        >
          <StickyNote className="h-3.5 w-3.5" /> Quick Notes
          <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", openNotes && "rotate-180")} />
        </button>
      </div>
    </div>
  );
}

export default PatternCard;
