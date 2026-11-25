/** Pure helpers for streamed interviewer speech (browser speechSynthesis only, no metered TTS). */
const CODE_NOTE = " Refer to the code shown in the question. ";

/** Converts streamed Markdown into speakable text. An unclosed code fence stops the text so code is never read aloud. */
export function speakableText(raw: string) {
  const open = (raw.match(/```/g)?.length ?? 0) % 2 === 1;
  const text = open ? raw.slice(0, raw.lastIndexOf("```")) : raw;
  return text.replace(/```[\s\S]*?```/g, CODE_NOTE).replace(/[*#`_>]/g, "");
}

/** Splits complete sentences (ending in . ? ! or newline) from the start of `text`. */
export function takeSentences(text: string): { sentences: string[]; consumed: number } {
  const sentences: string[] = [];
  const pattern = /[^.?!\n]*(?:[.?!]+(?=\s|$)|\n)/g;
  let consumed = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text)) && match[0].length) {
    const end = match.index + match[0].length;
    // A final "." with nothing after it may be a decimal like "3." still streaming; wait for whitespace.
    if (end === text.length && !/\n$/.test(match[0])) break;
    const sentence = match[0].trim();
    if (sentence) sentences.push(sentence);
    consumed = end;
  }
  return { sentences, consumed };
}

export const PREFERRED_VOICES = ["Google UK English Male", "Google US English", "Daniel", "Samantha", "Microsoft Aria"];

export function pickInterviewerVoice<V extends { name: string; lang: string; default?: boolean }>(voices: V[]): V | null {
  for (const name of PREFERRED_VOICES) {
    const voice = voices.find(v => v.name.includes(name));
    if (voice) return voice;
  }
  return voices.find(v => /natural|neural/i.test(v.name) && v.lang.startsWith("en"))
    ?? voices.find(v => v.lang === "en-US" || v.lang === "en_US")
    ?? voices.find(v => v.lang === "en-IN" || v.lang === "en_IN")
    ?? voices.find(v => v.lang.startsWith("en"))
    ?? null;
}
