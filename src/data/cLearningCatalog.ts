import { cCourseModules } from "./cCourseData";

// Keep original IDs: existing completion and drill keys remain valid.
export const cLearningModules = cCourseModules.filter(m => m.number !== 14 && m.number !== 15).map(m => m.number === 16 ? {
  ...m, number: 14,
  title: m.title.replace("Module 16", "Module 14"),
  summary: m.summary.replace("Module 16", "Module 14"),
  content: m.content.replace(/Module 16/g, "Module 14").replace(/^(### )16\./gm, (_, heading: string) => `${heading}14.`),
} : m);

export const cQaParts = cCourseModules.filter(m => m.number === 14 || m.number === 15).map(module => {
  const boundaries = [...module.content.matchAll(/^### Q(\d+)\. (.+)$/gm)];
  const recapStart = module.content.search(/^### (?:14|15)\.2 /m);
  const questions = boundaries.map((match, index) => {
    const start = match.index ?? 0;
    const end = boundaries[index + 1]?.index ?? (recapStart < 0 ? module.content.length : recapStart);
    return { id: `c-q${match[1]}`, number: Number(match[1]), title: match[2], content: module.content.slice(start, end), partId: module.id };
  });
  return { module, intro: module.content.slice(0, boundaries[0]?.index ?? 0), recap: recapStart < 0 ? "" : module.content.slice(recapStart), questions };
});

export const cInterviewQuestions = cQaParts.flatMap(part => part.questions);