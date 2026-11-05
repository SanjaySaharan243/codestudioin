import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-request-id, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

type AIResult = { ok: boolean; status: number; text: string; provider: string };

const GEMINI_MODELS = ["gemini-2.0-flash", "gemini-flash-latest"];

async function generateWithGemini(systemPrompt: string, userPrompt: string, requestId: string): Promise<AIResult> {
  const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY");
  if (!GEMINI_API_KEY) return { ok: false, status: 503, text: "GEMINI_API_KEY is not configured", provider: "gemini" };

  let last: AIResult = { ok: false, status: 500, text: "no attempt", provider: "gemini" };

  for (const model of GEMINI_MODELS) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: [{ role: "user", parts: [{ text: userPrompt }] }],
            generationConfig: { temperature: 0.3, maxOutputTokens: 8192 },
          }),
        },
      );

      if (!response.ok) {
        const errText = await response.text().catch(() => "");
        console.error(`[${requestId}] Gemini ${model} error ${response.status}: ${errText.slice(0, 400)}`);
        last = { ok: false, status: response.status, text: errText, provider: `gemini:${model}` };
        // 400/404 usually means bad model id — try the next one. Others are terminal.
        if (response.status !== 400 && response.status !== 404) return last;
        continue;
      }

      const json = await response.json();
      const text =
        json?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? "").join("").trim() ?? "";
      const blocked = json?.promptFeedback?.blockReason;
      if (!text) {
        console.error(`[${requestId}] Gemini ${model} returned empty text (blockReason=${blocked ?? "none"})`);
        last = {
          ok: false,
          status: 502,
          text: blocked ? `Blocked by safety filter (${blocked})` : "Empty response from Gemini",
          provider: `gemini:${model}`,
        };
        continue;
      }
      return { ok: true, status: 200, text, provider: `gemini:${model}` };
    } catch (e) {
      console.error(`[${requestId}] Gemini ${model} threw:`, e);
      last = { ok: false, status: 502, text: e instanceof Error ? e.message : "network error", provider: `gemini:${model}` };
    }
  }

  return last;
}

async function generateWithLovable(systemPrompt: string, userPrompt: string, requestId: string): Promise<AIResult> {
  const LOVABLE_API_KEY = Deno.env.get("GEMINI_API_KEY");
  if (!LOVABLE_API_KEY) return { ok: false, status: 503, text: "GEMINI_API_KEY missing", provider: "gemini" };

  try {
    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/openai/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${LOVABLE_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
      }),
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => "");
      console.error(`[${requestId}] Lovable AI error ${response.status}: ${errText.slice(0, 400)}`);
      return { ok: false, status: response.status, text: errText, provider: "lovable" };
    }

    const json = await response.json();
    const text = json?.choices?.[0]?.message?.content?.trim() ?? "";
    if (!text) return { ok: false, status: 502, text: "Empty response from fallback model", provider: "lovable" };
    return { ok: true, status: 200, text, provider: "lovable" };
  } catch (e) {
    console.error(`[${requestId}] Lovable AI threw:`, e);
    return { ok: false, status: 502, text: e instanceof Error ? e.message : "network error", provider: "lovable" };
  }
}

serve(async (req) => {
  const requestId = req.headers.get("x-request-id") || crypto.randomUUID();
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  const json = (body: Record<string, unknown>, status = 200) =>
    new Response(JSON.stringify({ ...body, requestId }), {
      status,
      headers: { ...corsHeaders, "Content-Type": "application/json", "x-request-id": requestId },
    });

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) return json({ error: "Authentication required" }, 401);

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_ANON_KEY")!,
      { global: { headers: { Authorization: authHeader } } },
    );
    const token = authHeader.replace("Bearer ", "");
    const { data: claimsData, error: claimsError } = await supabase.auth.getClaims(token);
    if (claimsError || !claimsData?.claims) return json({ error: "Your session expired — please sign in again." }, 401);

    const access = await supabase.rpc('has_feature_access', { _feature: 'resume-review' });
    if (access.error || !access.data) return json({ error: 'AI Resume Review requires ₹299/month or Lifetime access.' }, 403);
    const { resumeText, action } = await req.json();

    if (!resumeText || typeof resumeText !== "string") return json({ error: "No resume text was received." }, 400);
    if (resumeText.length > 50000) return json({ error: "Resume is too long — trim it to under 50,000 characters." }, 400);
    if (resumeText.trim().length < 100) {
      return json({ error: "Could not read enough text from that file. Upload a text-based PDF or a .txt file." }, 400);
    }
    if (!action || !["review", "enhance"].includes(action)) return json({ error: "Invalid action" }, 400);

    const systemPrompt = action === "review"
      ? `You are an expert resume reviewer and career coach. Analyze the resume and provide detailed feedback covering:
1. **Overall Score** (out of 10)
2. **ATS Compatibility Score** (out of 100)
3. **Repeated Keywords**
4. **Grammar / Phrasing Issues**
5. **Weak Action Verbs** with stronger alternatives
6. **Missing Elements** (quantifiable achievements, skills)
7. **Section-by-Section Feedback**
8. **Top 5 Fixes, ranked by impact**
Format with markdown headings and bullet points.`
      : `You are an expert resume writer. Rewrite each bullet to:
1. Use strong action verbs
2. Add quantifiable metrics
3. Focus on impact, not responsibilities
4. Stay ATS-friendly
Mark improvements with ✨. Use markdown.`;

    console.log(`[${requestId}] ai-resume-review action=${action} len=${resumeText.length}`);

    const userPrompt = `Here is the resume to ${action}:\n\n${resumeText}`;

    // Gemini is primary; the Lovable AI gateway is the fallback.
    let aiResult = await generateWithGemini(systemPrompt, userPrompt, requestId);
    if (!aiResult.ok) {
      console.log(`[${requestId}] Gemini failed (${aiResult.status}) — falling back to Lovable AI`);
      const fallback = await generateWithLovable(systemPrompt, userPrompt, requestId);
      if (fallback.ok) aiResult = fallback;
      else aiResult = aiResult.status >= 500 ? fallback : aiResult;
    }

    if (!aiResult.ok || !aiResult.text) {
      const status = aiResult.status === 402 || aiResult.status === 429 ? aiResult.status : 502;
      const message =
        aiResult.status === 429
          ? "The AI is rate limited right now. Wait a minute and try again."
          : aiResult.status === 402
            ? "AI credits are exhausted. Please contact support."
            : aiResult.status === 503
              ? "The AI service is not configured yet. Please contact support."
              : `The AI could not analyze your resume (${aiResult.provider}). Please try again.`;
      console.error(`[${requestId}] all providers failed: ${aiResult.provider} ${aiResult.status} ${aiResult.text.slice(0, 300)}`);
      return json({ error: message, provider: aiResult.provider }, status);
    }

    return json({ feedback: aiResult.text, provider: aiResult.provider });
  } catch (error) {
    console.error(`[${requestId}] Resume review error:`, error);
    return json({ error: error instanceof Error ? error.message : "Something went wrong" }, 500);
  }
});
