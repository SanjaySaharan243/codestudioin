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
  const id = claims.claims.sub;
  const [roles, subscriptions, addons] = await Promise.all([
    db.from("user_roles").select("role").eq("user_id", id),
    db.from("subscriptions").select("plan,plan_id,amount,status,expires_at").eq("firebase_uid", id).eq("status", "active"),
    db.from("addon_subscriptions").select("addon_type,status,expires_at").or(`firebase_uid.eq.${id},user_id.eq.${id}`).eq("status", "active"),
  ]);
  const active = (expires: string | null) => !expires || new Date(expires).getTime() > Date.now();
  const permitted = ["sanjaysaharan243@gmail.com", "shauryasinha096@gmail.com"].includes(String(claims.claims.email ?? "").toLowerCase())
    || roles.data?.some(r => r.role === "admin" || r.role === "premium")
    || subscriptions.data?.some(r => active(r.expires_at) && (["pro-lifetime", "elite-lifetime", "yearly", "lifetime", "both"].includes((r.plan_id || r.plan || "").toLowerCase()) || r.amount >= 999))
    || addons.data?.some(r => active(r.expires_at) && (["both", "ai_suite"].includes(r.addon_type) || r.addon_type.toLowerCase().replace(/_/g, "-").includes("mock-interview")));
  if (!permitted) throw new Error("Unlock AI Mock Interviews to start this interview.");
  return interviewInstructions({ ...data, category: "mixed", elapsedSeconds: 0, final: false });
}