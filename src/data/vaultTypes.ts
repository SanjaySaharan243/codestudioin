export type CourseTier = "free" | "premium";

export interface QaItem {
  id: string;
  question: string;
  answer: string;
}

export interface PointItem {
  id: string;
  point: string;
}

export interface FreeVaultBlock {
  id: string;
  label: string;
  kind: "markdown" | "qa" | "points";
  markdown?: string;
  items?: QaItem[] | PointItem[];
}

export interface FreeVaultCourse {
  slug: string;
  title: string;
  category: string;
  categoryColor: string;
  icon: string;
  blurb: string;
  intro: string;
  blocks: FreeVaultBlock[];
}
