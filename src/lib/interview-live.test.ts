import { describe, expect, it } from "vitest";
import { INTERVIEW_MODES, captionMessages } from "./interview-live";
describe("Full voice interview", () => {
  it("offers only the full interview", () => { expect(INTERVIEW_MODES).toEqual(["mixed"]); });
  it("retains late spoken fragments in chronological transcript order", () => {
    expect(captionMessages([
      { role: "assistant", text: "What is virtual dispatch?", start: 0, end: 1000 },
      { role: "user", text: "Runtime ", start: 1100, end: 1400 },
      { role: "assistant", text: "And destructors?", start: 2000, end: 2500 },
      { role: "user", text: "polymorphism.", start: 1400, end: 1800 },
    ])).toEqual([{ role: "assistant", content: "What is virtual dispatch?" }, { role: "user", content: "Runtime polymorphism." }, { role: "assistant", content: "And destructors?" }]);
  });
});