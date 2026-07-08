export interface CourseQuizQuestion {
  q: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface CourseModule {
  id: string;
  number: number;
  title: string;
  emoji: string;
  summary: string;
  content: string; // markdown
  quiz: CourseQuizQuestion[];
  drill: string[];
}
