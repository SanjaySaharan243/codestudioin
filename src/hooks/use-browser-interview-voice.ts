import { useEffect, useRef, useState } from "react";
import { createBrowserInterviewVoice, initialBrowserVoiceState, type InterviewTurn, type Recognition } from "@/lib/browser-interview-voice";
import { useInterviewerSpeech } from "@/hooks/useInterviewerSpeech";
import type { Caption } from "@/lib/interview-live";

export function useBrowserInterviewVoice(options: {
  requestTurn: (messages: InterviewTurn[], signal: AbortSignal, onText?: (textSoFar: string) => void) => Promise<string>;
  onCaption: (caption: Caption) => void;
  onConnected: () => void;
  onClosed: () => void;
}) {
  const latest = useRef(options);
  latest.current = options;
  const controller = useRef<ReturnType<typeof createBrowserInterviewVoice> | null>(null);
  const [state, setState] = useState(initialBrowserVoiceState);
  const speech = useInterviewerSpeech();
  useEffect(() => () => { controller.current?.stop(); controller.current = null; }, []);

  function start() {
    controller.current?.stop();
    const browser = window as typeof window & {
      SpeechRecognition?: new () => Recognition;
      webkitSpeechRecognition?: new () => Recognition;
    };
    const RecognitionClass = browser.SpeechRecognition ?? browser.webkitSpeechRecognition;
    controller.current = createBrowserInterviewVoice({
      recognition: RecognitionClass ? () => new RecognitionClass() : undefined,
      speak: speech.available ? (text, done, failed) => speech.speakText(text, done, failed) : undefined,
      stream: speech.available ? speech : undefined,
      cancelSpeech: () => speech.cancel(),
      requestTurn: (messages, signal, onText) => latest.current.requestTurn(messages, signal, onText),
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
    interviewerSpeaking: speech.speaking,
    interviewerMuted: speech.muted,
    setInterviewerMuted: speech.setMuted,
    stop: () => controller.current?.stop(),
    setMuted: (value: boolean) => controller.current?.setMuted(value),
    setDraft: (value: string) => controller.current?.setDraft(value),
    submit: () => controller.current?.submit(),
    interrupt: () => controller.current?.interrupt(),
    replay: () => controller.current?.replay(),
    retry: () => controller.current?.retry(),
  };
}