import { ARRAY_PROBLEMS } from "./arrayProblems";
import { STRING_PROBLEMS } from "./stringProblems";
import { ARRAY_PATTERNS, STRING_PATTERNS } from "./patterns";
import type { Problem, Sheet } from "./types";

export * from "./types";
export * from "./patterns";
export { PLAYLISTS } from "./playlists";
export type { Playlist } from "./playlists";

export const ALL_PROBLEMS: Problem[] = [...ARRAY_PROBLEMS, ...STRING_PROBLEMS];

export const SHEET_META: Record<Sheet, { label: string; total: number; patterns: typeof ARRAY_PATTERNS }> = {
  array: { label: "Array Sheet", total: ARRAY_PROBLEMS.length, patterns: ARRAY_PATTERNS },
  string: { label: "String Sheet", total: STRING_PROBLEMS.length, patterns: STRING_PATTERNS },
};

export { ARRAY_PROBLEMS, STRING_PROBLEMS };

export function problemsFor(sheet: Sheet) {
  return sheet === "array" ? ARRAY_PROBLEMS : STRING_PROBLEMS;
}

export function findProblem(sheet: Sheet, slug: string) {
  return problemsFor(sheet).find((p) => p.slug === slug);
}

export function problemById(id: string) {
  return ALL_PROBLEMS.find((p) => p.id === id);
}

/** Problems belonging to a pattern, including "also appears in" cross-listings. */
export function problemsByPattern(patternId: string) {
  return ALL_PROBLEMS.filter(
    (p) => p.pattern === patternId || p.alsoAppearsIn?.includes(patternId),
  );
}

export const ALL_COMPANIES = {
  service: ["TCS", "Infosys", "Accenture", "Wipro", "Cognizant"],
  product: ["Zoho", "Paytm", "Flipkart", "Adobe", "Amazon", "Microsoft", "Google"],
};

export const ALL_PLATFORMS = ["LeetCode", "GeeksforGeeks"] as const;

export function patternsFor(sheet: Sheet) {
  return sheet === "array" ? ARRAY_PATTERNS : STRING_PATTERNS;
}

export function patternById(id: string) {
  return [...ARRAY_PATTERNS, ...STRING_PATTERNS].find((p) => p.id === id);
}
