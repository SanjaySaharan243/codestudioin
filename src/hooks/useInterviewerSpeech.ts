import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { pickInterviewerVoice, speakableText, takeSentences } from "@/lib/interviewer-speech";

export const INTERVIEWER_RATE = 0.96;
export const INTERVIEWER_PITCH = 1.0;

/**
 * Speaks AI interviewer text with the browser's built-in speechSynthesis.
 * Streamed text is split sentence by sentence into a FIFO queue so speech starts while the AI is still generating.
 */
export function useInterviewerSpeech() {
  const [speaking, setSpeaking] = useState(false);
  const [muted, setMutedState] = useState(false);
  const [available, setAvailable] = useState(false);
  const voice = useRef<SpeechSynthesisVoice | null>(null);
  const queue = useRef<string[]>([]);
  const raw = useRef("");
  const consumed = useRef(0);
  const busy = useRef(false);
  const ended = useRef(false);
  const session = useRef(0);
  const pending = useRef<{ done: () => void; failed: () => void } | null>(null);
  const mutedRef = useRef(false);

  useEffect(() => {
    const synth = typeof window !== "undefined" ? window.speechSynthesis : undefined;
    if (!synth || typeof SpeechSynthesisUtterance === "undefined") return;
    setAvailable(true);
    const load = () => { const voices = synth.getVoices(); if (voices.length) voice.current = pickInterviewerVoice(voices); };
    load();
    synth.addEventListener?.("voiceschanged", load);
    return () => { synth.removeEventListener?.("voiceschanged", load); synth.cancel(); };
  }, []);

  const settle = useCallback((ok: boolean) => {
    const callbacks = pending.current;
    pending.current = null;
    if (callbacks) (ok ? callbacks.done : callbacks.failed)();
  }, []);

  const pump = useCallback(() => {
    const synth = window.speechSynthesis;
    if (busy.current) return;
    const next = queue.current.shift();
    if (!next) { if (ended.current) settle(true); return; }
    const id = session.current;
    const utterance = new SpeechSynthesisUtterance(next);
    if (!voice.current) voice.current = pickInterviewerVoice(synth.getVoices());
    utterance.voice = voice.current;
    utterance.lang = voice.current?.lang ?? "en-US";
    utterance.rate = INTERVIEWER_RATE;
    utterance.pitch = INTERVIEWER_PITCH;
    utterance.onstart = () => { if (id === session.current) setSpeaking(true); };
    utterance.onend = () => {
      if (id !== session.current) return;
      busy.current = false; setSpeaking(false); pump();
    };
    utterance.onerror = event => {
      if (id !== session.current) return;
      busy.current = false; setSpeaking(false);
      if (event.error === "interrupted" || event.error === "canceled") return;
      queue.current = []; settle(false);
    };
    busy.current = true;
    synth.speak(utterance);
  }, [settle]);

  /** Stops speech and clears the queue. Pending completion callbacks are dropped. */
  const cancel = useCallback(() => {
    session.current++;
    queue.current = []; raw.current = ""; consumed.current = 0; busy.current = false; ended.current = false;
    pending.current = null;
    if (typeof window !== "undefined") window.speechSynthesis?.cancel();
    setSpeaking(false);
  }, []);

  const enqueueReady = useCallback((final: boolean) => {
    const text = speakableText(raw.current);
    const rest = text.slice(consumed.current);
    const { sentences, consumed: used } = takeSentences(rest);
    consumed.current += used;
    if (final) { const tail = text.slice(consumed.current).trim(); if (tail) sentences.push(tail); consumed.current = text.length; }
    if (!mutedRef.current && sentences.length) { queue.current.push(...sentences); pump(); }
  }, [pump]);

  /** Starts a new streamed utterance; cancels anything still speaking. */
  const begin = useCallback(() => { cancel(); }, [cancel]);
  /** Receives the full text streamed so far. */
  const feed = useCallback((fullText: string) => { raw.current = fullText; enqueueReady(false); }, [enqueueReady]);
  /** Marks the stream complete; `done` fires once every queued sentence has been spoken. */
  const finish = useCallback((fullText: string, done: () => void, failed: () => void) => {
    raw.current = fullText; ended.current = true; pending.current = { done, failed };
    enqueueReady(true);
    if (mutedRef.current || (!busy.current && !queue.current.length)) settle(true);
  }, [enqueueReady, settle]);
  /** Speaks a complete text from the start (used for Replay question). */
  const speakText = useCallback((text: string, done: () => void, failed: () => void) => {
    begin(); finish(text, done, failed);
  }, [begin, finish]);

  const setMuted = useCallback((value: boolean) => {
    mutedRef.current = value; setMutedState(value);
    if (!value) return;
    const callbacks = pending.current;
    const wasEnded = ended.current;
    session.current++;
    queue.current = []; busy.current = false;
    window.speechSynthesis?.cancel(); setSpeaking(false);
    // Muting mid-question lets the interview move on to listening.
    if (callbacks && wasEnded) { pending.current = null; callbacks.done(); }
  }, []);

  return useMemo(() => ({ speaking, muted, available, setMuted, begin, feed, finish, speakText, cancel }),
    [speaking, muted, available, setMuted, begin, feed, finish, speakText, cancel]);
}
