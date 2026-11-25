import { describe, expect, it } from "vitest";
import { pickInterviewerVoice, speakableText, takeSentences } from "./interviewer-speech";

describe("interviewer speech", () => {
  it("emits complete sentences and keeps the unfinished tail", () => {
    const r = takeSentences("Hi Sanjay. Tell me about your project? It uses Re");
    expect(r.sentences).toEqual(["Hi Sanjay.", "Tell me about your project?"]);
    expect("Hi Sanjay. Tell me about your project? It uses Re".slice(r.consumed).trim()).toBe("It uses Re");
  });
  it("treats newline as a sentence end", () => {
    expect(takeSentences("First line\nmore").sentences).toEqual(["First line"]);
  });
  it("never reads an unclosed code block aloud", () => {
    expect(speakableText("Look at this:\n```js\nconst a = 1;")).toBe("Look at this:\n");
  });
  it("prefers Google UK English Male over others", () => {
    const voices = [{ name: "Samantha", lang: "en-US" }, { name: "Google UK English Male", lang: "en-GB" }];
    expect(pickInterviewerVoice(voices)?.name).toBe("Google UK English Male");
  });
  it("falls back to en-US then en-IN", () => {
    expect(pickInterviewerVoice([{ name: "X", lang: "en-IN" }, { name: "Y", lang: "en-US" }])?.name).toBe("Y");
    expect(pickInterviewerVoice([{ name: "X", lang: "en-IN" }])?.name).toBe("X");
  });
});
