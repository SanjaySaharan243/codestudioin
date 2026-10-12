export interface TechDepthModule {
  number: number;
  title: string;
  summary: string;
  /** Write lesson content here (Markdown supported). */
  content: string;
}

export interface TechDepthQA {
  number: number;
  question: string;
  answer: string;
}

export interface TechDepthCourseData {
  slug: string;
  name: string;
  category: string;
  modules: TechDepthModule[];
  questions: TechDepthQA[];
  /** Optional course overview and supporting material, written in Markdown. */
  introduction?: string;
  revision?: string;
  resources?: string;
  subtitle?: string;
  description?: string;
}
