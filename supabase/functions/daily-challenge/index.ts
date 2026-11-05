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
    const lcRes = await fetch("https://leetcode-api-pied.vercel.app/daily");
    if (!lcRes.ok) throw new Error(`LeetCode API ${lcRes.status}`);
    const lc = await lcRes.json();

    const q = lc?.question ?? lc;
    const title: string = q?.title || lc?.title || "Daily Problem";
    const difficulty: string = q?.difficulty || lc?.difficulty || "Medium";
    const slug: string = q?.titleSlug || lc?.titleSlug || "";
    const link = slug
      ? `https://leetcode.com/problems/${slug}/`
      : lc?.link || "https://leetcode.com/problemset/";
    const tags: string[] = (q?.topicTags || lc?.topicTags || []).map(
      (t: any) => (typeof t === "string" ? t : t.name),
    );

    const lovableKey = Deno.env.get("GEMINI_API_KEY");
    let aiSummary = "";
    if (lovableKey) {
      const prompt = `Given this LeetCode problem: ${title}, tags: ${tags.join(", ")}, difficulty: ${difficulty}\n\nWrite: 1) A 2-line explanation of what the problem tests. 2) Which DSA pattern to use (in bold using **markdown**). 3) One hint (not the solution). Keep it under 80 words.`;
      const aiRes = await fetch("https://generativelanguage.googleapis.com/v1beta/openai/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${lovableKey}`,
        },
        body: JSON.stringify({
          model: "gemini-2.5-flash",
          messages: [{ role: "user", content: prompt }],
        }),
      });
      if (aiRes.ok) {
        const aiJson = await aiRes.json();
        aiSummary = aiJson?.choices?.[0]?.message?.content || "";
      } else {
        console.error("AI gateway error", aiRes.status, await aiRes.text());
      }
    }

    const today = new Date().toISOString().slice(0, 10);
    const { error } = await supabase
      .from("daily_challenge_ai")
      .upsert(
        { challenge_date: today, title, difficulty, link, tags, ai_summary: aiSummary },
        { onConflict: "challenge_date" },
      );
    if (error) throw error;

    await supabase.from("automation_logs").insert({
      function_name: "daily-challenge",
      started_at: startedAt,
      finished_at: new Date().toISOString(),
      success: true,
      result: { title, difficulty },
    });

    return new Response(
      JSON.stringify({ title, difficulty, link, tags, ai_summary: aiSummary }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    await supabase.from("automation_logs").insert({
      function_name: "daily-challenge",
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
