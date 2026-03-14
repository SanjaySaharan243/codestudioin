import type { Course } from "./courseData";
import { rawDsaQRModules } from "./dsaQuickRevisionContent";

export const dsaQuickRevisionCourse: Course = {
  id: "dsa-quick-revision",
  title: "DSA Quick Revision",
  category: "DSA",
  categoryColor: "amber",
  stats: ["12 Modules", "70+ Rapid Topics", "12 Practice Tests"],
  syllabusLink: "https://docs.google.com/document/d/1Y4YcXIUsFqID1kbNgNh95iTLLNURz0gv/edit",
  modules: rawDsaQRModules.map((mod: any) => ({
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
