import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { requireAdmin, adminCorsHeaders } from "../_shared/adminAuth.ts";

const corsHeaders = adminCorsHeaders;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  const gate = await requireAdmin(req);
  if (!gate.ok) return gate.response!;



  const startedAt = new Date().toISOString();
  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  );

  try {
    const key = Deno.env.get("RAPIDAPI_JSEARCH_KEY");
    if (!key) throw new Error("RAPIDAPI_JSEARCH_KEY not configured");

    const url =
      "https://jsearch.p.rapidapi.com/search?query=software%20engineer%20fresher%20India&num_pages=3";
    const res = await fetch(url, {
      headers: {
        "x-rapidapi-key": key,
        "x-rapidapi-host": "jsearch.p.rapidapi.com",
      },
    });
    if (!res.ok) throw new Error(`JSearch ${res.status}: ${await res.text()}`);
    const data = await res.json();
    const items: any[] = data?.data ?? [];

    let added = 0;
    for (const j of items) {
      const job_id = j.job_id || j.job_apply_link;
      if (!job_id) continue;

      const { data: existing } = await supabase
        .from("jobs")
        .select("id")
        .eq("job_id", job_id)
        .maybeSingle();
      if (existing) continue;

      const skills: string[] =
        j.job_required_skills ||
        j.job_highlights?.Qualifications?.slice(0, 5) ||
        [];

      const { error } = await supabase.from("jobs").insert({
        job_id,
        job_title: j.job_title || "Untitled",
        company_name: j.employer_name,
        location:
          [j.job_city, j.job_state, j.job_country].filter(Boolean).join(", ") ||
          "Remote",
        description: (j.job_description || "").slice(0, 4000),
        apply_url: j.job_apply_link,
        skills,
        posted_date: j.job_posted_at_datetime_utc || new Date().toISOString(),
        source: "jsearch",
        category: j.job_employment_type || null,
      });
      if (!error) added++;
    }

    await supabase.from("automation_logs").insert({
      function_name: "fetch-jobs",
      started_at: startedAt,
      finished_at: new Date().toISOString(),
      success: true,
      result: { added, fetched: items.length },
    });

    return new Response(JSON.stringify({ added, fetched: items.length }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    await supabase.from("automation_logs").insert({
      function_name: "fetch-jobs",
      started_at: startedAt,
      finished_at: new Date().toISOString(),
      success: false,
      error: msg,
    });
    return new Response(JSON.stringify({ error: msg }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
