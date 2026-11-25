export type InterviewTurn = { role: "user" | "assistant"; content: string };
export type BrowserVoiceState = {
  status: "idle" | "connecting" | "connected" | "closed";
  phase: "ready" | "thinking" | "speaking" | "listening";
  error: string | null;
  speechError: string | null;
  muted: boolean;
  draft: string;
  recognitionAvailable: boolean;
  synthesisAvailable: boolean;
};
export const initialBrowserVoiceState: BrowserVoiceState = {
  status: "idle", phase: "ready", error: null, speechError: null,
  muted: false, draft: "", recognitionAvailable: false, synthesisAvailable: false,
};

export interface Recognition {
  lang: string; continuous: boolean; interimResults: boolean;
  onresult: ((event: { resultIndex: number; results: ArrayLike<{ isFinal: boolean; [index: number]: { transcript: string } }> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void; stop(): void; abort(): void;
}
type Options = {
  recognition?: () => Recognition;
  speak?: (text: string, done: () => void, failed: () => void) => void;
  cancelSpeech: () => void;
  requestTurn: (messages: InterviewTurn[], signal: AbortSignal, onText?: (textSoFar: string) => void) => Promise<string>;
  /** Optional streamed speaker: speaks sentences while the question is still generating. */
  stream?: { begin(): void; feed(textSoFar: string): void; finish(text: string, done: () => void, failed: () => void): void };
  onState: (state: BrowserVoiceState) => void;
  onCaption: (role: InterviewTurn["role"], text: string, start: number, end: number) => void;
  onConnected: () => void;
  onClosed: () => void;
};

/** Browser-only controller. No sockets, audio uploads, or metered speech APIs. */
export function createBrowserInterviewVoice(options: Options) {
  let state = { ...initialBrowserVoiceState, recognitionAvailable: Boolean(options.recognition), synthesisAvailable: Boolean(options.speak) };
  let active = false;
  let generation = 0;
  let playbackRevision = 0;
  let startedAt = 0;
  let recognition: Recognition | undefined;
  let request: AbortController | undefined;
  let silence: ReturnType<typeof setTimeout> | undefined;
  let restart: ReturnType<typeof setTimeout> | undefined;
  let answerStarted = 0;
  let confirmed = "";
  let lastQuestion = "";
  let messages: InterviewTurn[] = [];

  function update(patch: Partial<BrowserVoiceState>) {
    state = { ...state, ...patch };
    options.onState(state);
  }
  function offset() { return Math.max(0, Date.now() - startedAt); }
  function stopRecognition() {
    clearTimeout(silence); clearTimeout(restart);
    const current = recognition;
    recognition = undefined;
    if (current) { current.onresult = null; current.onend = null; current.onerror = null; current.abort(); }
  }
  function saveAnswer() {
    const text = state.draft.trim();
    if (!text) return false;
    messages.push({ role: "user", content: text });
    options.onCaption("user", text, answerStarted, offset());
    confirmed = "";
    update({ draft: "" });
    return true;
  }
  function listen() {
    if (!active || state.error) return;
    update({ phase: "listening" });
    if (state.muted) return;
    if (!options.recognition || !state.recognitionAvailable) return;
    const current = options.recognition();
    recognition = current;
    current.lang = "en-IN";
    current.continuous = true;
    current.interimResults = true;
    current.onresult = event => {
      if (!active || recognition !== current) return;
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (!result) continue;
        const text = result[0]?.transcript.trim() ?? "";
        if (result.isFinal) confirmed = [confirmed, text].filter(Boolean).join(" ");
        else interim = [interim, text].filter(Boolean).join(" ");
      }
      update({ draft: [confirmed, interim].filter(Boolean).join(" ") });
      clearTimeout(silence);
      // Only final recognition results trigger an automatic turn; pauses do not send interim guesses.
      if (confirmed.trim() && !interim.trim()) silence = setTimeout(() => submit(), 4000);
    };
    current.onerror = event => {
      if (!active || recognition !== current) return;
      if (event.error === "no-speech") return;
      stopRecognition();
      const errors: Record<string, string> = {
        "not-allowed": "Microphone access was denied. You can type your answer below.",
        "service-not-allowed": "Your browser's speech service is unavailable. You can type your answer below.",
        "audio-capture": "No microphone was found. You can type your answer below.",
        network: "Browser speech recognition could not connect. You can type your answer below.",
      };
      update({ recognitionAvailable: false, speechError: errors[event.error] ?? "Speech recognition stopped. You can type your answer below." });
    };
    current.onend = () => {
      if (!active || recognition !== current) return;
      recognition = undefined;
      if (!state.muted && state.phase === "listening") restart = setTimeout(listen, 300);
    };
    try { current.start(); }
    catch { stopRecognition(); update({ recognitionAvailable: false, speechError: "Microphone could not start. You can type your answer below." }); }
  }
  function speak(text: string) {
    stopRecognition();
    const playback = ++playbackRevision;
    options.cancelSpeech();
    if (!options.speak) { listen(); return; }
    update({ phase: "speaking" });
    const revision = generation;
    options.speak(text, () => {
      if (!active || generation !== revision || playback !== playbackRevision || state.phase !== "speaking") return;
      answerStarted = offset(); listen();
    }, () => {
      if (!active || generation !== revision || playback !== playbackRevision || state.phase !== "speaking") return;
      update({ speechError: "Interviewer audio could not play. Read the question or select Replay question." });
      answerStarted = offset(); listen();
    });
  }
  async function nextQuestion() {
    stopRecognition();
    const revision = ++generation;
    const controller = new AbortController();
    request = controller;
    update({ phase: "thinking", error: null });
    const stream = options.stream;
    const playback = ++playbackRevision;
    if (stream) stream.begin();
    try {
      const text = await options.requestTurn([...messages], controller.signal, stream ? partial => {
        if (active && revision === generation && playback === playbackRevision) stream.feed(partial);
      } : undefined);
      if (!active || revision !== generation) return;
      if (!text.trim()) throw new Error("The interview AI returned no question. Select Retry question to try again.");
      if (state.status !== "connected") { update({ status: "connected" }); options.onConnected(); }
      lastQuestion = text.trim();
      messages.push({ role: "assistant", content: lastQuestion });
      const now = offset();
      options.onCaption("assistant", lastQuestion, now, now);
      answerStarted = now;
      if (!stream) { speak(lastQuestion); return; }
      if (playback !== playbackRevision) { listen(); return; } // interrupted while generating
      update({ phase: "speaking" });
      const finished = (failed: boolean) => {
        if (!active || generation !== revision || playback !== playbackRevision || state.phase !== "speaking") return;
        if (failed) update({ speechError: "Interviewer audio could not play. Read the question or select Replay question." });
        answerStarted = offset(); listen();
      };
      stream.finish(text, () => finished(false), () => finished(true));
    } catch (error) {
      if (!active || controller.signal.aborted || revision !== generation) return;
      update({ phase: "ready", error: error instanceof Error ? error.message : "The interview question could not complete." });
    } finally { if (request === controller) request = undefined; }
  }
  function submit() {
    if (!active || state.phase === "thinking" || state.phase === "speaking" || state.error || !state.draft.trim()) return;
    stopRecognition();
    if (saveAnswer()) void nextQuestion();
  }
  function stop() {
    if (!active) return;
    active = false; generation++; playbackRevision++;
    stopRecognition(); options.cancelSpeech(); request?.abort();
    saveAnswer();
    update({ status: "closed", phase: "ready", muted: false });
    options.onClosed();
  }
  return {
    start() {
      if (active) return;
      active = true; startedAt = Date.now(); messages = []; confirmed = "";
      update({ ...initialBrowserVoiceState, status: "connecting", recognitionAvailable: Boolean(options.recognition), synthesisAvailable: Boolean(options.speak) });
      void nextQuestion();
    },
    stop, submit,
    setDraft(text: string) {
      if (!active || state.phase === "thinking" || state.phase === "speaking") return;
      stopRecognition(); confirmed = text; update({ draft: text });
    },
    setMuted(muted: boolean) {
      if (!active) return;
      update({ muted });
      if (!muted && state.phase === "speaking") { this.interrupt(); return; }
      if (muted) stopRecognition();
      else if (state.phase === "listening") listen();
    },
    interrupt() {
      if (!active) return;
      if (state.phase === "thinking") { playbackRevision++; options.cancelSpeech(); return; }
      if (state.phase !== "speaking") return;
      playbackRevision++;
      update({ phase: "listening" }); options.cancelSpeech(); answerStarted = offset(); listen();
    },
    replay() {
      if (active && lastQuestion && state.phase !== "thinking" && !state.error) speak(lastQuestion);
    },
    retry() { if (active && state.error && !request) void nextQuestion(); },
  };
}