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
  const apiKey = process.env['LOVABLE_API_KEY'];
  if (!url || !key || !apiKey) return Response.json({ error: "Interview AI is not configured." }, { status: 500 });
  const authorization = request.headers.get("authorization");
  if (!authorization?.startsWith("Bearer ")) return Response.json({ error: "Please sign in." }, { status: 401 });
  const db = createClient(url, key, { global: { headers: { Authorization: authorization } }, auth: { persistSession: false, autoRefreshToken: false } });
  const { data, error } = await db.auth.getClaims(authorization.slice(7));
  if (error || !data?.claims.sub) return Response.json({ error: "Your session has expired." }, { status: 401 });
  const userId = data.claims.sub;
  const email = String(data.claims.email ?? "").toLowerCase();
  const [roles, subscriptions, addons] = await Promise.all([
    db.from("user_roles").select("role").eq("user_id", userId),
    db.from("subscriptions").select("plan,plan_id,amount,status,expires_at").eq("firebase_uid", userId).eq("status", "active"),
    db.from("addon_subscriptions").select("addon_type,status,expires_at").or(`firebase_uid.eq.${userId},user_id.eq.${userId}`).eq("status", "active"),
  ]);
  const active = (expires: string | null) => !expires || new Date(expires).getTime() > Date.now();
  const permitted = ["sanjaysaharan243@gmail.com", "shauryasinha096@gmail.com"].includes(email)
    || roles.data?.some(row => row.role === "admin" || row.role === "premium")
    || subscriptions.data?.some(row => active(row.expires_at) && (["pro-lifetime", "elite-lifetime", "yearly", "lifetime", "both"].includes((row.plan_id || row.plan || "").toLowerCase()) || row.amount >= 999))
    || addons.data?.some(row => active(row.expires_at) && (["both", "ai_suite"].includes(row.addon_type) || row.addon_type.toLowerCase().replace(/_/g, "-").includes("mock-interview")));
  if (!permitted) return Response.json({ error: "Unlock AI Mock Interviews to start this interview." }, { status: 403 });
  const { data: blocked } = await db.from("interview_ai_access_state").select("blocked_status,message").eq("user_id", userId).maybeSingle();
  if (blocked) return Response.json({ error: blocked.message }, { status: blocked.blocked_status });
  const parsed = inputSchema.safeParse(await request.json());
  if (!parsed.success) return Response.json({ error: "Invalid interview input." }, { status: 400 });
  try {
    const call = createResponsesCall(request, { baseURL: "https://ai.gateway.lovable.dev/v1", apiKey, model: "openai/gpt-6-astra" }, parsed.data.previousMessages, interviewInstructions(parsed.data));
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
    if (status === 402 || status === 403) {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      await supabaseAdmin.from("interview_ai_access_state").upsert({ user_id: userId, blocked_status: status, message });
    }
    return Response.json({ error: message }, { status });
  }
}