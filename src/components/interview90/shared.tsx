import { BookmarkCheck, Bookmark, CalendarClock, CheckCircle2, Circle, CircleDashed } from "lucide-react";
import { cn } from "@/lib/utils";
import { patternChip, patternName, type Difficulty, type ProblemStatus } from "@/data/interview90";

const DIFF_CLASS: Record<Difficulty, string> = {
  easy: "bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300",
  medium: "bg-amber-500/10 border-amber-500/30 text-amber-700 dark:text-amber-300",
  hard: "bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300",
};

export function DifficultyBadge({ difficulty, className }: { difficulty: Difficulty; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold capitalize",
        DIFF_CLASS[difficulty],
        className,
      )}
    >
      {difficulty}
    </span>
  );
}

export function PatternChip({ id, className }: { id: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium",
        patternChip(id),
        className,
      )}
    >
      {patternName(id)}
    </span>
  );
}

export function StatusIcon({
  status,
  revisionDue,
  className,
}: {
  status: ProblemStatus;
  revisionDue?: boolean;
  className?: string;
}) {
  if (revisionDue && status === "completed") {
    return <CalendarClock aria-hidden className={cn("h-4 w-4 text-orange-500", className)} />;
  }
  if (status === "completed") return <CheckCircle2 aria-hidden className={cn("h-4 w-4 text-emerald-500", className)} />;
  if (status === "in-progress") return <CircleDashed aria-hidden className={cn("h-4 w-4 text-sky-500", className)} />;
  return <Circle aria-hidden className={cn("h-4 w-4 text-muted-foreground", className)} />;
}

export function statusLabel(status: ProblemStatus, revisionDue?: boolean) {
  if (revisionDue && status === "completed") return "Revision Due";
  if (status === "completed") return "Completed";
  if (status === "in-progress") return "In Progress";
  return "Not Started";
}

export function BookmarkIcon({ active, className }: { active?: boolean; className?: string }) {
  return active ? (
    <BookmarkCheck aria-hidden className={cn("h-4 w-4 text-primary", className)} />
  ) : (
    <Bookmark aria-hidden className={cn("h-4 w-4 text-muted-foreground", className)} />
  );
}
