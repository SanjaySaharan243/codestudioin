import type { Course } from "./courseData";
import { rawDsaPlacementModules } from "./dsaPlacementContent";
import { dsaDeepDiveModules } from "./dsaDeepDiveContent";

const allModules = [...rawDsaPlacementModules, ...dsaDeepDiveModules];

const totalTopics = allModules.reduce((sum: number, m: any) => sum + m.topics.length, 0);
const totalQuizzes = allModules.reduce(
  (sum: number, m: any) => sum + m.topics.filter((t: any) => (t.quiz?.length ?? 0) > 0).length,
  0
);

export const dsaCourse: Course = {
  id: "dsa",
  title: "DSA — Complete Placement Preparation",
  category: "DSA",
  categoryColor: "amber",
  stats: [
    `${allModules.length} Modules`,
    `${totalTopics} Topics`,
    `${totalQuizzes} Quizzes`,
    "Full Long-Form Notes",
  ],
  syllabusLink:
    "https://docs.google.com/document/d/117cyLh1-oQvOyCM8dkdS5qaWih4XEDWY4RIJuDUNPrY/edit?usp=sharing",
  modules: allModules.map((mod: any) => ({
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
