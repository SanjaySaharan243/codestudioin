import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-request-id, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

async function generateWithGemini(systemPrompt: string, userPrompt: string, requestId: string) {
  const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY");
  if (!GEMINI_API_KEY) return { ok: false, status: 500, text: "GEMINI_API_KEY missing" };

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: [{ role: "user", parts: [{ text: userPrompt }] }],
      generationConfig: { temperature: 0.3, maxOutputTokens: 8192 },
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    console.error(`[${requestId}] Gemini error ${response.status}: ${errText.slice(0, 500)}`);
    return { ok: false, status: response.status, text: errText };
  }

  const json = await response.json();
  const text = json?.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text ?? "").join("").trim() ?? "";
  return { ok: true, status: 200, text };
}

async function generateWithLovable(systemPrompt: string, userPrompt: string, requestId: string) {
  const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
  if (!LOVABLE_API_KEY) return { ok: false, status: 500, text: "LOVABLE_API_KEY missing" };

  const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${LOVABLE_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "google/gemini-2.5-flash",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    console.error(`[${requestId}] Lovable AI error ${response.status}: ${errText.slice(0, 500)}`);
    return { ok: false, status: response.status, text: errText };
  }

  const json = await response.json();
  const text = json?.choices?.[0]?.message?.content?.trim() ?? "";
  return { ok: true, status: 200, text };
}

serve(async (req) => {
  const requestId = req.headers.get("x-request-id") || crypto.randomUUID();
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return new Response(JSON.stringify({ error: "Authentication required", requestId }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_ANON_KEY")!,
      { global: { headers: { Authorization: authHeader } } }
    );
    const token = authHeader.replace("Bearer ", "");
    const { data: claimsData, error: claimsError } = await supabase.auth.getClaims(token);
    if (claimsError || !claimsData?.claims) {
      return new Response(JSON.stringify({ error: "Invalid session", requestId }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { resumeText, action } = await req.json();

    if (!resumeText || typeof resumeText !== "string" || resumeText.length > 50000) {
      return new Response(JSON.stringify({ error: "Invalid resume text", requestId }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (!action || !["review", "enhance"].includes(action)) {
      return new Response(JSON.stringify({ error: "Invalid action", requestId }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const systemPrompt = action === "review"
      ? `You are an expert resume reviewer and career coach. Analyze the resume and provide detailed feedback covering:
1. **Overall Score** (out of 10)
2. **Repeated Keywords**
3. **Grammar / Phrasing Issues**
4. **Weak Action Verbs** with stronger alternatives
5. **Missing Elements** (quantifiable achievements, skills)
6. **ATS Compatibility Issues**
7. **Section-by-Section Feedback**
Format with markdown headings and bullet points.`
      : `You are an expert resume writer. Rewrite each bullet to:
1. Use strong action verbs
2. Add quantifiable metrics
3. Focus on impact, not responsibilities
4. Stay ATS-friendly
Mark improvements with ✨. Use markdown.`;

    console.log(`[${requestId}] ai-resume-review action=${action} len=${resumeText.length}`);

    const userPrompt = `Here is the resume to ${action}:\n\n${resumeText}`;
    let aiResult = await generateWithGemini(systemPrompt, userPrompt, requestId);
    if (!aiResult.ok || !aiResult.text) {
      console.log(`[${requestId}] Falling back to Lovable AI (gemini status=${aiResult.status})`);
      aiResult = await generateWithLovable(systemPrompt, userPrompt, requestId);
    }

    if (!aiResult.ok) {
      const status = aiResult.status === 402 || aiResult.status === 429 ? aiResult.status : 500;
      const message = aiResult.status === 429 ? "Rate limit exceeded. Please try again later." : aiResult.status === 402 ? "AI credits exhausted." : `AI service error (${aiResult.status})`;
      return new Response(JSON.stringify({ error: message, requestId }), {
        status, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const feedback = aiResult.text;
    if (!feedback) {
      return new Response(JSON.stringify({ error: "AI returned an empty response", requestId }), {
        status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ feedback, requestId }), {
      headers: { ...corsHeaders, "Content-Type": "application/json", "x-request-id": requestId },
    });
  } catch (error) {
    console.error(`[${requestId}] Resume review error:`, error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : "Something went wrong", requestId }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
