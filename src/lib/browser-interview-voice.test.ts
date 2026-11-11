import { afterEach, describe, expect, it, vi } from "vitest";
import { createBrowserInterviewVoice, type BrowserVoiceState, type InterviewTurn, type Recognition } from "./browser-interview-voice";

function fixture() {
  const recognitions: Recognition[] = [];
  const captions: InterviewTurn[] = [];
  let state: BrowserVoiceState | undefined;
  let done: (() => void) | undefined;
  const requestTurn = vi.fn(async (_messages: InterviewTurn[], _signal: AbortSignal) => "Explain the architecture of your React project.");
  const cancelSpeech = vi.fn();
  const voice = createBrowserInterviewVoice({
    recognition: () => {
      const recognition: Recognition = { lang: "", continuous: false, interimResults: false, onresult: null, onerror: null, onend: null, start: vi.fn(), stop: vi.fn(), abort: vi.fn() };
      recognitions.push(recognition); return recognition;
    },
    speak: vi.fn((_text, callback) => { done = callback; }), cancelSpeech, requestTurn,
    onState: value => { state = value; },
    onCaption: (role, content) => captions.push({ role, content }),
    onConnected: vi.fn(), onClosed: vi.fn(),
  });
  return { voice, requestTurn, cancelSpeech, recognitions, captions, state: () => state, done: () => done?.() };
}
const flush = async () => { await Promise.resolve(); await Promise.resolve(); };
afterEach(() => vi.useRealTimers());
describe("Browser interview speech", () => {
  it("opens with a question then listens, without recording its own question", async () => {
    const f = fixture(); f.voice.start(); await flush();
    expect(f.requestTurn).toHaveBeenCalledOnce();
    expect(f.requestTurn.mock.calls[0]?.[0]).toEqual([]);
    expect(f.state()?.phase).toBe("speaking"); expect(f.recognitions).toHaveLength(0);
    f.done(); expect(f.recognitions).toHaveLength(1); expect(f.state()?.phase).toBe("listening");
    f.voice.stop();
  });
  it("evaluates each answer with the complete transcript and supports typed corrections", async () => {
    const f = fixture(); f.voice.start(); await flush(); f.done();
    f.voice.setDraft("I used React state and added error boundaries."); f.voice.submit(); await flush();
    expect(f.requestTurn.mock.calls[1]?.[0]).toEqual([
      { role: "assistant", content: "Explain the architecture of your React project." },
      { role: "user", content: "I used React state and added error boundaries." },
    ]);
    expect(f.captions.filter(c => c.role === "user")).toHaveLength(1);
    f.voice.stop();
  });
  it("waits four seconds after final speech and never sends interim guesses", async () => {
    vi.useFakeTimers(); const f = fixture(); f.voice.start(); await flush(); f.done();
    const recognition = f.recognitions[0];
    recognition?.onresult?.({ resultIndex: 0, results: [{ isFinal: false, 0: { transcript: "I think" } }] });
    await vi.advanceTimersByTimeAsync(5000); expect(f.requestTurn).toHaveBeenCalledTimes(1);
    recognition?.onresult?.({ resultIndex: 0, results: [{ isFinal: true, 0: { transcript: "I used React." } }] });
    await vi.advanceTimersByTimeAsync(3999); expect(f.requestTurn).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(1); expect(f.requestTurn).toHaveBeenCalledTimes(2);
    f.voice.stop();
  });
  it("preserves the unsent answer on Finish for full-transcript evaluation", async () => {
    const f = fixture(); f.voice.start(); await flush(); f.done(); f.voice.setDraft("My final answer.");
    f.voice.stop(); expect(f.captions.at(-1)).toEqual({ role: "user", content: "My final answer." });
    expect(f.state()?.status).toBe("closed"); expect(f.recognitions[0]?.abort).toHaveBeenCalled();
  });
  it("stops pending AI work and ignores late playback on Leave", async () => {
    const f = fixture(); f.voice.start(); await flush(); f.done();
    f.voice.setDraft("My project used React."); f.voice.submit(); f.voice.stop(); await flush(); f.done();
    expect(f.requestTurn.mock.calls[1]?.[1].aborted).toBe(true);
    expect(f.state()?.status).toBe("closed"); expect(f.cancelSpeech).toHaveBeenCalled();
    expect(f.captions.filter(c => c.role === "assistant")).toHaveLength(1);
  });
  it("exposes microphone denial without starting a paid fallback", async () => {
    const f = fixture(); f.voice.start(); await flush(); f.done();
    f.recognitions[0]?.onerror?.({ error: "not-allowed" });
    expect(f.state()?.recognitionAvailable).toBe(false); expect(f.state()?.status).toBe("connected");
    f.voice.setDraft("A typed answer."); f.voice.submit(); await flush();
    expect(f.requestTurn).toHaveBeenCalledTimes(2); f.voice.stop();
  });
  it("requires an explicit retry after a question failure", async () => {
    const f = fixture(); f.requestTurn.mockRejectedValueOnce(new Error("Account needs funding."));
    f.voice.start(); await flush();
    expect(f.state()?.error).toBe("Account needs funding."); expect(f.requestTurn).toHaveBeenCalledTimes(1);
    f.voice.retry(); await flush(); expect(f.requestTurn).toHaveBeenCalledTimes(2); f.voice.stop();
  });
  it("interrupts playback before opening the microphone", async () => {
    const f = fixture(); f.voice.start(); await flush(); f.voice.interrupt();
    expect(f.state()?.phase).toBe("listening"); expect(f.recognitions).toHaveLength(1);
    f.done(); expect(f.recognitions).toHaveLength(1); f.voice.stop();
  });
  it("allows typed answers when playback ends with the microphone muted", async () => {
    const f = fixture(); f.voice.start(); await flush(); f.voice.setMuted(true); f.done();
    expect(f.state()?.phase).toBe("listening"); expect(f.recognitions).toHaveLength(0);
    f.voice.setDraft("I prefer a typed answer."); f.voice.submit(); await flush();
    expect(f.requestTurn).toHaveBeenCalledTimes(2); f.voice.stop();
  });
});