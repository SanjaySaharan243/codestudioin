export type Sheet = "array" | "string";
export type Difficulty = "easy" | "medium" | "hard";
export type ProblemStatus = "not-started" | "in-progress" | "completed";
export type Confidence = "low" | "medium" | "high";

export interface DryRunRow {
  step: number;
  pointers: string;
  value: string;
  state: string;
  answer: string;
  explanation: string;
}

export interface Editorial {
  intuition: string;
  algorithmSteps: string[];
  pseudocode: string;
  cppCode: string;
  javaCode: string;
  explanation?: string[];
  timeComplexity: string;
  spaceComplexity: string;
  edgeCases?: string[];
  correctnessIdea?: string;
  whyItFails?: string;
}

export interface ProblemExample {
  input: string;
  output: string;
  reasoning?: string;
}

export interface Problem {
  id: string;
  sheet: Sheet;
  number: number;
  slug: string;
  title: string;
  officialUrl: string;
  platform: "LeetCode" | "GeeksforGeeks";
  pattern: string;
  /** Same problem taught under other lenses — rendered as "Also appears in" chips. */
  alsoAppearsIn?: string[];
  difficulty: Difficulty;
  companyTags: string[];
  estimatedMinutes: [number, number];
  statementSummary?: string;
  plainEnglish?: string;
  constraints?: string[];
  examples?: ProblemExample[];
  recognitionClues?: string[];
  interviewerHint?: string;
  beforeYouCode?: string[];
  bruteForce?: Editorial;
  optimal?: Editorial;
  dryRun?: { input: string; rows: DryRunRow[] };
  commonMistakes?: string[];
  interviewFollowUps?: string[];
  relatedProblemIds?: string[];
}

/** Locally persisted, per-problem learner state. */
export interface ProblemProgress {
  status: ProblemStatus;
  bookmarked?: boolean;
  note?: string;
  mistake?: string;
  confidence?: Confidence;
  revisionStage?: number;
  revisionDueDate?: string;
  lastAttemptedAt?: string;
}

export const ESTIMATE_BY_DIFFICULTY: Record<Difficulty, [number, number]> = {
  easy: [15, 20],
  medium: [25, 35],
  hard: [40, 60],
};

/** Spaced repetition ladder in days. */
export const REVISION_LADDER = [1, 3, 7, 21, 45];

export function hasEditorial(p: Problem) {
  return Boolean(p.optimal && p.bruteForce);
}
