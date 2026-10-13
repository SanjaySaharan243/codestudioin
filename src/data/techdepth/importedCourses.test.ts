import { describe, expect, it } from "vitest";
import { cppCourse } from "./cpp";
import { javaCourse } from "./java";
import { javascriptCourse } from "./javascript";
import { typescriptCourse } from "./typescript";
import { pythonCourse } from "./python";
import type { TechDepthCourseData } from "./types";

const courses: ReadonlyArray<readonly [TechDepthCourseData, number, number]> = [
  [cppCourse, 17, 45], [javaCourse, 18, 50], [javascriptCourse, 16, 50],
  [typescriptCourse, 15, 45], [pythonCourse, 15, 50],
];

describe("uploaded TechDepth courses", () => {
  for (const [course, modules, questions] of courses) {
    it(`${course.name} has complete, separate lessons and interview answers`, () => {
      expect(course.modules).toHaveLength(modules);
      expect(course.questions).toHaveLength(questions);
      expect(course.modules.map(module => module.number)).toEqual(Array.from({ length: modules }, (_, i) => i + 1));
      expect(course.questions.map(question => question.number)).toEqual(Array.from({ length: questions }, (_, i) => i + 1));
      for (const module of course.modules) {
        expect(module.content.length).toBeGreaterThan(200);
        expect(module.content).not.toMatch(/^Q\d+\./m);
      }
      for (const question of course.questions) expect(question.answer.length).toBeGreaterThan(30);
      // Supporting sections are optional in the shared course schema.
      const supportingContent = [course.introduction, course.revision, course.resources]
        .filter((content): content is string => content !== undefined);
      for (const content of [...supportingContent, ...course.modules.map(module => module.content), ...course.questions.map(question => question.answer)]) {
        expect(content).toBeTruthy();
        expect(content.split("\n").filter(line => line.startsWith("```")).length % 2).toBe(0);
      }
      expect(course.modules.some(module => module.content.includes("```"))).toBe(true);
      if (course.resources !== undefined) {
        expect(course.resources).toContain("Resume Readiness Checklist");
        expect(course.resources).toMatch(/project ideas/i);
      }
    });
  }
});