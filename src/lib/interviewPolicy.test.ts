import { describe, expect, it } from "vitest";
import { INTERVIEW_SECONDS, interviewPhase, shouldFinishInterview, interviewInstructions } from "./interviewPolicy";
describe("30-minute interview", () => {
  it("lasts exactly thirty minutes rather than seven turns", () => {
    expect(INTERVIEW_SECONDS).toBe(1800);
    expect(shouldFinishInterview(1799, false)).toBe(false);
    expect(shouldFinishInterview(1800, false)).toBe(true);
  });
  it("waits for an ongoing response before scoring", () => {
    expect(shouldFinishInterview(1800, true)).toBe(false);
  });
  it("uses time-based technical and project phases", () => {
    expect(interviewPhase(300)).toBe("technical depth");
    expect(interviewPhase(1000)).toBe("projects and trade-offs");
    expect(interviewPhase(1800)).toBe("feedback");
  });
  it("carries the confirmed identity separately from resume metadata", () => {
    const prompt = interviewInstructions({ candidateName: "Sanjay", resumeText: "Gaurav Bali C++", role: "Engineer", category: "mixed", elapsedSeconds: 600, final: false });
    expect(prompt).toContain("Confirmed candidate name: Sanjay.");
    expect(prompt).toContain("final=false");
  });
});