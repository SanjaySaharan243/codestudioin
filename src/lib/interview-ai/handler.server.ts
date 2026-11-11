import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { APICallError } from "ai";
import { createResponsesCall } from "./responses.server.ts";
import { interviewInstructions } from "../interviewPolicy";

const inputSchema = z.object({
  candidateName: z.string().max(120), resumeText: z.string().max(40000), role: z.string().max(200),
  category: z.string(), elapsedSeconds: z.number().nonnegative(), final: z.boolean(),
  previousMessages: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().max(30000) })).max(400),
});

export async function handleInterview(request: Request) {
  const url = process.env['SUPABASE_URL'];
  const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
  const apiKey = process.env['OPENAI_API_KEY'];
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
  try {
    const messages = parsed.data.previousMessages.length ? parsed.data.previousMessages : [{ role: "user" as const, content: "Begin the interview: briefly welcome me by my confirmed name and ask for a short introduction." }];
    const call = createResponsesCall(request, { baseURL: "https://api.openai.com/v1", apiKey, model: "gpt-5-mini" }, messages, interviewInstructions(parsed.data));
    // Wait only until text starts so upstream terminal failures retain their HTTP status.
    const reader = call.result.fullStream.getReader();
    let textStarted = false;
    while (true) {
      const item = await reader.read();
      if (item.done) break;
      if (item.value.type === "error") throw item.value.error;
      if (item.value.type === "text-start") { textStarted = true; break; }
    }
    reader.releaseLock();
    if (!textStarted) return Response.json({ error: "The AI did not return an interview response. This request has ended." }, { status: 422 });
    return await call.response();
  } catch (error) {
    if (request.signal.aborted) return new Response(null, { status: 499 });
    const status = APICallError.isInstance(error) ? error.statusCode ?? 500 : 500;
    let message = "Interview AI could not complete this request.";
    if (APICallError.isInstance(error)) {
      try {
        const body = JSON.parse(error.responseBody ?? "{}");
        message = body.message || body.error?.message || (typeof body.error === "string" ? body.error : message);
      } catch { /* Do not expose raw upstream bodies. */ }
    }
    return Response.json({ error: message }, { status });
  }
}