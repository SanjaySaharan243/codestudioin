export const SHEET_TYPES = ["30-days", "3-months", "6-months", "6-months-plus", "all"] as const;
export type SheetType = (typeof SHEET_TYPES)[number];

export const SHEET_LABELS: Record<SheetType, string> = {
  "30-days": "Last 30 Days",
  "3-months": "Last 3 Months",
  "6-months": "Last 6 Months",
  "6-months-plus": "More than 6 Months",
  all: "All Time",
};

export const SHEET_SHORT: Record<SheetType, string> = {
  "30-days": "30 Days",
  "3-months": "3 Months",
  "6-months": "6 Months",
  "6-months-plus": "6 Months+",
  all: "All Time",
};

/** The one sheet that is fully free for everyone. */
export const FREE_SHEET: SheetType = "30-days";
/** Rows visible for free on gated sheets. */
export const FREE_ROW_LIMIT = 10;

export interface CompanyProblem {
  id: string;
  problem_id: string;
  title: string;
  url: string | null;
  difficulty: string | null;
  acceptance_pct: string | null;
  frequency_pct: string | null;
}

export function pctToNumber(value: string | null | undefined): number {
  if (!value) return 0;
  const n = parseFloat(value.replace("%", ""));
  return Number.isFinite(n) ? n : 0;
}

export function companyLabel(slug: string): string {
  return slug
    .split("-")
    .map((w) => (w.length <= 3 && w === w.toLowerCase() && ["com", "inc", "llc", "ibm"].includes(w) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");
}

export function difficultyClasses(difficulty: string | null | undefined): string {
  const d = (difficulty || "").toLowerCase();
  if (d === "easy") return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30";
  if (d === "medium") return "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30";
  if (d === "hard") return "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/30";
  return "bg-muted text-muted-foreground border-border";
}
