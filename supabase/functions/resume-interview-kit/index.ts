import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-request-id, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

async function generateWithGemini(systemPrompt: string, userPrompt: string) {
  const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY");
  if (!GEMINI_API_KEY) return { ok: false, status: 500, text: "GEMINI_API_KEY missing" };

  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: [{ role: "user", parts: [{ text: userPrompt }] }],
      generationConfig: { temperature: 0.25, maxOutputTokens: 8192, responseMimeType: "application/json" },
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    console.error("Gemini error:", res.status, errText.slice(0, 500));
    return { ok: false, status: res.status, text: errText };
  }
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text ?? "").join("").trim() || "";
  return { ok: true, status: 200, text };
}

async function generateWithLovable(systemPrompt: string, userPrompt: string) {
  const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
  if (!LOVABLE_API_KEY) return { ok: false, status: 500, text: "LOVABLE_API_KEY missing" };

  const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${LOVABLE_API_KEY}` },

    body: JSON.stringify({
      model: "google/gemini-2.5-flash",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      response_format: { type: "json_object" },
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    console.error("Lovable AI error:", res.status, errText.slice(0, 500));
    return { ok: false, status: res.status, text: errText };
  }
  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content || "";
  return { ok: true, status: 200, text };
}

const AI_PLANS = new Set(["pro-lifetime", "elite-lifetime", "yearly", "lifetime", "both"]);
const KIT_ADDONS = new Set(["ai-interview-prep-kit", "ai_interview_kit", "ai-interview-kit", "ai_suite", "both"]);
const OWNER_EMAILS = new Set(["sanjaysaharan243@gmail.com"]);

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const authHeader = req.headers.get("Authorization") || "";
    if (!authHeader.startsWith("Bearer ")) {
      return new Response(JSON.stringify({ error: "Authentication required" }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const anon = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
      global: { headers: { Authorization: authHeader } },
    });
    const { data: claimsData, error: claimsError } = await anon.auth.getClaims(authHeader.replace("Bearer ", ""));
    const claims = claimsData?.claims as { sub?: string; email?: string } | undefined;
    if (claimsError || !claims?.sub) {
      return new Response(JSON.stringify({ error: "Invalid session" }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const featureAccess = await anon.rpc('has_feature_access', { _feature: 'interview-prep-kit' });
    let entitled = !featureAccess.error && featureAccess.data === true;

    if (false) {
      const { data: subs } = await admin
        .from("subscriptions")
        .select("plan,status,expires_at")
        .eq("firebase_uid", claims.sub)
        .eq("status", "active");
      entitled = (subs || []).some((s) =>
        AI_PLANS.has(s.plan) && (!s.expires_at || new Date(s.expires_at) > new Date())
      );
    }

    if (false) {
      const { data: addons } = await admin
        .from("addon_subscriptions")
        .select("addon_type,status,expires_at")
        .eq("firebase_uid", claims.sub)
        .eq("status", "active");
      entitled = (addons || []).some((a) =>
        KIT_ADDONS.has(a.addon_type) && (!a.expires_at || new Date(a.expires_at) > new Date())
      );
    }

    if (!entitled) {
      return new Response(JSON.stringify({ error: "AI Interview Prep requires ₹299/month or Lifetime access." }), {
        status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { resumeText = "", targetRole = "Software Engineer" } = await req.json();

    if (!resumeText || resumeText.length < 100) {
      return new Response(JSON.stringify({ error: "Resume text too short" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const systemPrompt = `You are an expert technical interviewer. Given a candidate's resume and target role, produce a COMPLETE personalized interview preparation kit.

Return STRICT JSON only (no markdown fences), matching this schema:
{
  "summary": { "yearsOfExperience": string, "primaryStack": string[], "topProjects": string[], "atsScore": number, "strengths": string[], "gaps": string[] },
  "resumeQuestions": [ { "question": string, "why": string, "sampleAnswer": string } ],
  "technicalQuestions": [ { "topic": string, "question": string, "difficulty": "Easy"|"Medium"|"Hard", "answer": string } ],
  "behavioralQuestions": [ { "question": string, "starHint": string } ],
  "systemDesign": [ { "problem": string, "hints": string[] } ],
  "codingProblems": [ { "title": string, "difficulty": "Easy"|"Medium"|"Hard", "topic": string, "leetcodeUrl": string } ],
  "roleSpecific": [ { "question": string, "answer": string } ],
  "hrQuestions": [ { "question": string, "sampleAnswer": string } ],
  "studyPlan": { "week1": string[], "week2": string[], "week3": string[], "week4": string[] }
}

Rules:
- resumeQuestions: 6-8 items tied to specific projects/skills in the resume
- technicalQuestions: 10-12 items covering their stated stack
- behavioralQuestions: 6 items
- systemDesign: 3 items scoped to the target role
- codingProblems: 8 items relevant to their level
- roleSpecific: 6 items focused on ${targetRole}
- hrQuestions: 6 items
- studyPlan: 4-6 bullets per week
- Be specific to the candidate. Reference their actual projects/tech.`;

    const userPrompt = `Target Role: ${targetRole}\n\nResume:\n${resumeText.substring(0, 8000)}`;

    let aiResult = await generateWithLovable(systemPrompt, userPrompt);
    if (!aiResult.ok || !aiResult.text) {
      console.log("Falling back to Gemini, lovable status:", aiResult.status);
      aiResult = await generateWithGemini(systemPrompt, userPrompt);
    }

    if (!aiResult.ok) {
      const status = aiResult.status === 402 || aiResult.status === 429 ? aiResult.status : 500;
      const message = aiResult.status === 429 ? "Rate limit reached. Please try again shortly." : aiResult.status === 402 ? "AI credits exhausted. Please contact support." : "AI generation failed";
      return new Response(JSON.stringify({ error: message }), {
        status, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const raw = aiResult.text;
    let kit: any = null;
    try {
      kit = JSON.parse(raw);
    } catch {
      const m = raw.match(/\{[\s\S]*\}/);
      if (m) kit = JSON.parse(m[0]);
    }
    if (!kit) {
      return new Response(JSON.stringify({ error: "AI returned an invalid response" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ kit }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err: any) {
    console.error("resume-interview-kit error:", err);
    return new Response(JSON.stringify({ error: err?.message || "Unexpected error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
