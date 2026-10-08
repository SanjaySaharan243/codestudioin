export const INTERVIEW_MODES = ["mixed"] as const;
export type InterviewContext = { candidateName: string; resumeText: string; role: string };
export type Caption = { role: "user" | "assistant"; text: string; start: number; end: number };

export function captionMessages(captions: Caption[]) {
  const sorted = captions.map((caption, order) => ({ ...caption, order })).sort((a, b) => a.start - b.start || a.order - b.order);
  const messages: { role: "user" | "assistant"; content: string }[] = [];
  for (const caption of sorted) {
    const last = messages.at(-1);
    if (last?.role === caption.role) last.content += caption.text;
    else messages.push({ role: caption.role, content: caption.text });
  }
  return messages;
}