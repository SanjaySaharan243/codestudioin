import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { interviewInstructions } from "./interviewPolicy";
const input = z.object({ token: z.string().min(1), candidateName: z.string().min(1).max(120), resumeText: z.string().min(1).max(40000), role: z.string().min(1).max(200) });
export async function authorizeLiveInterview(value: unknown) {
  const data = input.parse(value);
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Interview access is not configured.");
  const db = createClient(url, key, { global: { headers: { Authorization: `Bearer ${data.token}` } }, auth: { persistSession: false, autoRefreshToken: false } });
  const { data: claims, error } = await db.auth.getClaims(data.token);
  if (error || !claims?.claims.sub) throw new Error("Please sign in again.");
  const {data: permitted, error: accessError} = await db.rpc('has_feature_access', {_feature: 'mock-interview'});
  if (accessError) throw new Error('Could not verify interview access.');
  if (!permitted) throw new Error("Unlock AI Mock Interviews to start this interview.");
  return interviewInstructions({ ...data, category: "mixed", elapsedSeconds: 0, final: false });
}