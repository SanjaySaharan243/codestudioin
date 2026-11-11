import { useEffect, useRef, useState } from "react";
import { createBrowserInterviewVoice, initialBrowserVoiceState, type InterviewTurn, type Recognition } from "@/lib/browser-interview-voice";
import type { Caption } from "@/lib/interview-live";

export function useBrowserInterviewVoice(options: {
  requestTurn: (messages: InterviewTurn[], signal: AbortSignal) => Promise<string>;
  onCaption: (caption: Caption) => void;
  onConnected: () => void;
  onClosed: () => void;
}) {
  const latest = useRef(options);
  latest.current = options;
  const controller = useRef<ReturnType<typeof createBrowserInterviewVoice> | null>(null);
  const [state, setState] = useState(initialBrowserVoiceState);
  useEffect(() => () => { controller.current?.stop(); controller.current = null; }, []);

  function start() {
    controller.current?.stop();
    const browser = window as typeof window & {
      SpeechRecognition?: new () => Recognition;
      webkitSpeechRecognition?: new () => Recognition;
    };
    const RecognitionClass = browser.SpeechRecognition ?? browser.webkitSpeechRecognition;
    const synthesis = window.speechSynthesis;
    controller.current = createBrowserInterviewVoice({
      recognition: RecognitionClass ? () => new RecognitionClass() : undefined,
      speak: synthesis && typeof SpeechSynthesisUtterance !== "undefined" ? (text, done, failed) => {
        // SpeechSynthesis speaks plain text, not Markdown decorations.
        const utterance = new SpeechSynthesisUtterance(text.replace(/```[\s\S]*?```/g, " Refer to the code shown in the question. ").replace(/[*#`]/g, ""));
        const voices = synthesis.getVoices();
        utterance.voice = voices.find(voice => voice.lang === "en-IN") ?? voices.find(voice => voice.lang.startsWith("en")) ?? null;
        utterance.lang = utterance.voice?.lang ?? "en-IN";
        utterance.rate = 1;
        utterance.onend = done;
        utterance.onerror = failed;
        synthesis.speak(utterance);
      } : undefined,
      cancelSpeech: () => synthesis?.cancel(),
      requestTurn: (messages, signal) => latest.current.requestTurn(messages, signal),
      onState: setState,
      onCaption: (role, text, start, end) => latest.current.onCaption({ role, text, start, end }),
      onConnected: () => latest.current.onConnected(),
      onClosed: () => latest.current.onClosed(),
    });
    controller.current.start();
  }
  useEffect(() => {
    const stop = () => controller.current?.stop();
    window.addEventListener("pagehide", stop);
    return () => window.removeEventListener("pagehide", stop);
  }, []);
  return {
    ...state, start,
    stop: () => controller.current?.stop(),
    setMuted: (value: boolean) => controller.current?.setMuted(value),
    setDraft: (value: string) => controller.current?.setDraft(value),
    submit: () => controller.current?.submit(),
    interrupt: () => controller.current?.interrupt(),
    replay: () => controller.current?.replay(),
    retry: () => controller.current?.retry(),
  };
}