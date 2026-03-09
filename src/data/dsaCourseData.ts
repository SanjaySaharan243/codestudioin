import type { Course } from "./courseData";
import { rawDsaModules } from "./dsaRawContent";

export const dsaCourse: Course = {
  id: "dsa",
  title: "DSA (Data Structures & Algorithms)",
  category: "DSA",
  categoryColor: "amber",
  stats: ["18 Modules", "160+ Topics", "18 Quizzes", "400+ Problems"],
  syllabusLink: "https://docs.google.com/document/d/1bMJdIGb4oXgQm6VloMSfWvbr1Ww4a-3w/edit",
  modules: rawDsaModules.map((mod: any, mi: number) => ({
    id: mod.id,
    title: mod.title,
    emoji: mod.emoji,
    topics: mod.topics.map((t: any) => ({
      id: t.id,
      title: t.title,
      difficulty: t.difficulty,
      readTime: t.readTime,
      content: t.content,
      resources: t.resources,
      quiz: t.quiz,
    })),
  })),
};
