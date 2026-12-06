import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { createUIMessageStream, createUIMessageStreamResponse, streamText } from "ai";
import { interviewInstructions } from "../interviewPolicy";

const inputSchema = z.object({
  candidateName: z.string().max(120), resumeText: z.string().max(40000), role: z.string().max(200),
  category: z.string(), elapsedSeconds: z.number().nonnegative(), final: z.boolean(),
  previousMessages: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().max(30000) })).max(400),
});

export async function handleInterview(request: Request) {
  const url = process.env['SUPABASE_URL'];
  const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
  const apiKey = process.env['GEMINI_API_KEY'];
  if (!url || !key || !apiKey) return Response.json({ error: "Interview AI is not configured." }, { status: 500 });
  const authorization = request.headers.get("authorization");
  if (!authorization?.startsWith("Bearer ")) return Response.json({ error: "Please sign in." }, { status: 401 });
  const db = createClient(url, key, { global: { headers: { Authorization: authorization } }, auth: { persistSession: false, autoRefreshToken: false } });
  const { data, error } = await db.auth.getClaims(authorization.slice(7));
  if (error || !data?.claims.sub) return Response.json({ error: "Your session has expired." }, { status: 401 });
  const {data: permitted, error: accessError} = await db.rpc('has_feature_access', {_feature: 'mock-interview'});
  if (accessError) throw new Error('Could not verify interview access.');
  if (!permitted) return Response.json({ error: "Unlock AI Mock Interviews to start this interview." }, { status: 403 });
  const parsed = inputSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Invalid interview input." }, { status: 400 });
  const messages = parsed.data.previousMessages.length ? parsed.data.previousMessages : [{ role: "user" as const, content: "Begin the interview: briefly welcome me by my confirmed name and ask for a short introduction." }];
  try {
    const google = createGoogleGenerativeAI({ apiKey });
    const providerSignal = AbortSignal.any([request.signal, AbortSignal.timeout(45_000)]);
    const result = streamText({ model: google("gemini-2.5-flash"), instructions: interviewInstructions(parsed.data), messages, abortSignal: providerSignal, maxRetries: 0 });
    // Wait until text starts so a provider failure can fall back instead of hanging the room.
    const reader = result.fullStream.getReader();
    let textStarted = false;
    while (true) {
      const item = await reader.read();
      if (item.done) break;
      if (item.value.type === "error") throw item.value.error;
      if (item.value.type === "text-start") { textStarted = true; break; }
    }
    reader.releaseLock();
    if (!textStarted) throw new Error("empty response");
    return result.toUIMessageStreamResponse();
  } catch (error) {
    if (request.signal.aborted) return new Response(null, { status: 499 });
    console.error("interview provider failed", error instanceof Error ? error.message : error);
    return fallbackResponse(fallbackText(parsed.data.final, messages.length, parsed.data.category));
  }
}

const FALLBACK_QUESTIONS: Record<string, string[]> = {
  technical: [
    "Pick one project from your resume and walk me through its architecture end to end.",
    "What is the difference between a process and a thread, and when would you use each?",
    "How does a hash map work internally, and what happens on a collision?",
    "Explain how you would design an API to handle a sudden spike in traffic.",
    "What is a deadlock, and how would you prevent one?",
    "Explain indexing in databases. When can an index make performance worse?",
  ],
  behavioral: [
    "Tell me about a time you faced a difficult bug. How did you approach it?",
    "Describe a situation where you disagreed with a teammate. What happened?",
    "Tell me about a project you are most proud of and your exact contribution.",
    "Describe a time you had to learn something new very quickly.",
  ],
};

export function fallbackText(final: boolean, turn: number, category: string) {
  if (final) return "Thank you for completing the interview. Detailed AI scoring is temporarily unavailable, so please review your transcript and try another session shortly for a full scorecard.";
  const bank = FALLBACK_QUESTIONS[category.toLowerCase().includes("behav") ? "behavioral" : "technical"]!;
  const question = bank[Math.floor(turn / 2) % bank.length];
  return turn <= 1
    ? `Welcome to your CodeStudio mock interview. The live AI connection is temporarily unavailable, so let's continue with practice questions. Please give me a short introduction about yourself. After that: ${question}`
    : `The live AI connection is temporarily unavailable, so here is another practice question. ${question}`;
}

function fallbackResponse(text: string) {
  const stream = createUIMessageStream({
    execute: ({ writer }) => {
      writer.write({ type: "text-start", id: "fallback" });
      writer.write({ type: "text-delta", id: "fallback", delta: text });
      writer.write({ type: "text-end", id: "fallback" });
    },
  });
  return createUIMessageStreamResponse({ stream });
}
