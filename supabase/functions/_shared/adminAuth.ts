// Shared gate for automation / admin-only edge functions.
// Accepts either the scheduled-task secret header, or a signed-in site-owner JWT.

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const OWNER_EMAILS = new Set(["sanjaysaharan243@gmail.com"]);

export const adminCorsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-admin-secret, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

export interface AdminAuthResult {
  ok: boolean;
  actor?: "cron" | "owner";
  response?: Response;
}

function deny(message: string, status: number): Response {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: { ...adminCorsHeaders, "Content-Type": "application/json" },
  });
}

/**
 * Returns { ok: true } for a valid scheduled invocation or the site owner.
 * Otherwise returns a ready-to-send 401/403 response.
 */
export async function requireAdmin(req: Request): Promise<AdminAuthResult> {
  const taskSecret = Deno.env.get("ADMIN_TASK_SECRET");
  const provided = req.headers.get("x-admin-secret");
  if (taskSecret && provided && provided === taskSecret) {
    return { ok: true, actor: "cron" };
  }

  const authHeader = req.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return { ok: false, response: deny("Authentication required", 401) };
  }

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_ANON_KEY")!,
    { global: { headers: { Authorization: authHeader } } },
  );

  const token = authHeader.replace("Bearer ", "");
  const { data, error } = await supabase.auth.getClaims(token);
  if (error || !data?.claims) {
    return { ok: false, response: deny("Invalid session", 401) };
  }

  const email = String((data.claims as Record<string, unknown>).email ?? "").toLowerCase();
  if (!OWNER_EMAILS.has(email)) {
    return { ok: false, response: deny("Administrator access required", 403) };
  }

  return { ok: true, actor: "owner" };
}
