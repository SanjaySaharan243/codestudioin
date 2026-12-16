import { describe, expect, it } from "vitest";
import { techDepthCourses } from "./index";
import { availableTechDepthSlugs } from "./available";

describe("TechDepth availability list", () => {
  it("lists exactly the courses that have Q&A", () => {
    const withQuestions = Object.entries(techDepthCourses)
      .filter(([, course]) => course.questions.length > 0)
      .map(([slug]) => slug)
      .sort();
    expect([...availableTechDepthSlugs].sort()).toEqual(withQuestions);
  });
});
