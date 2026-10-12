import { describe, expect, it } from "vitest";
import { normalizeProject, type R2IProject } from "./schema";
const project = (count: number): R2IProject => ({ name: "Resume project", explanation: "", architecture: "", tradeoffs: "", verificationGaps: [], questions: Array.from({ length: count }, (_, i) => ({ question: `Question ${i}`, answer: "Detailed answer", explanation: "Technical explanation" })) });
describe("R2I project question policy", () => {
  it("requires at least 20 questions", () => { expect(() => normalizeProject(project(19))).toThrow("fewer than 20"); expect(normalizeProject(project(20)).questions).toHaveLength(20); });
  it("limits each project to 30 questions", () => { expect(normalizeProject(project(35)).questions).toHaveLength(30); });
  it("keeps detailed answers and explanations", () => { expect(normalizeProject(project(25)).questions[0]).toEqual({ question: "Question 0", answer: "Detailed answer", explanation: "Technical explanation" }); });
});