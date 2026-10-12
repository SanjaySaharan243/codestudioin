import { describe, expect, it } from "vitest";
import { cCourseModules } from "./cCourseData";
import { cInterviewQuestions, cLearningModules, cQaParts } from "./cLearningCatalog";

describe("C learning and Q&A organization", () => {
  it("keeps modules 1–13 followed by original module 16 displayed as 14", () => {
    expect(cLearningModules.map(m => m.number)).toEqual(Array.from({ length: 14 }, (_, i) => i + 1));
    expect(cLearningModules[13]?.id).toBe("c-m16");
    expect(cLearningModules.slice(0, 13)).toEqual(cCourseModules.slice(0, 13));
  });
  it("provides exactly questions 1 through 40 separately", () => {
    expect(cInterviewQuestions.map(q => q.number)).toEqual(Array.from({ length: 40 }, (_, i) => i + 1));
  });
  it.each([14, 15])("retains every byte of original Q&A module %s and its exercises", number => {
    const original = cCourseModules.find(m => m.number === number);
    const part = cQaParts.find(p => p.module.number === number);
    expect(original).toBeDefined();
    expect(part).toBeDefined();
    expect((part?.intro ?? "") + (part?.questions.map(q => q.content).join("") ?? "") + (part?.recap ?? "")).toBe(original?.content);
    expect(part?.module.quiz).toEqual(original?.quiz);
    expect(part?.module.drill).toEqual(original?.drill);
  });
});