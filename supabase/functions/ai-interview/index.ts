import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-request-id, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const categoryPrompts: Record<string, string> = {
  "dsa": `Focus exclusively on Data Structures & Algorithms questions. Ask one medium LeetCode-style problem (arrays/strings/trees/graphs/DP). Discuss approach, complexity, and edge cases.`,
  "system-design": `Focus on System Design: scalability, caching, sharding, microservices, API design, trade-offs.`,
  "behavioral": `Focus on Behavioral questions using the STAR method.`,
  "mixed": `Mix DSA, system design, and behavioral questions evenly. Adapt to the resume.`,
  "full": `Conduct a full placement simulation: start with a DSA coding round (one medium problem), then move to HR / behavioral questions.`,
};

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

    const body = await req.json();
    const {
      messages = [],
      previousMessages,
      resumeText = "",
      role = "Software Engineer",
      category = "mixed",
      interview_type,
      is_final = false,
    } = body;

    const convo = Array.isArray(messages) && messages.length
      ? messages
      : Array.isArray(previousMessages) ? previousMessages : [];

    const cat = interview_type || category;
    const categoryInstructions = categoryPrompts[cat] || categoryPrompts["mixed"];

    const LOVABLE_API_KEY = Deno.env.get("GEMINI_API_KEY");
    if (!LOVABLE_API_KEY) {
      console.error(`[${requestId}] LOVABLE_API_KEY missing`);
      return new Response(JSON.stringify({ error: "AI service not configured", requestId }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const baseSystem = `You are an experienced software engineer conducting a technical interview for a B.Tech CSE candidate applying for an ${role} role.

Interview focus:
${categoryInstructions}

${resumeText ? `Candidate resume summary:\n${resumeText.substring(0, 4000)}\n\n` : ""}Guidelines:
- Greet warmly and ask for a brief 1-2 sentence introduction.
- Ask ONE clear question at a time, then wait.
- Give brief feedback after each answer, then ask the next question.
- Probe complexity, edge cases, trade-offs.
- After 5-7 substantive exchanges, be ready to wrap up.`;

    const finalSystem = `The interview is now over. Generate a feedback report. Return ONLY valid JSON, no markdown, in EXACTLY this shape:
{"is_feedback":true,"overall_score":72,"problem_solving":7,"code_quality":8,"communication":6,"time_management":7,"readiness_level":"Junior SDE","strengths":["..."],"improvements":["..."],"detailed_feedback":"...","next_steps":["...","...","..."]}`;

    const systemPrompt = is_final ? `${baseSystem}\n\n${finalSystem}` : baseSystem;

    const aiMessages = [
      { role: "system", content: systemPrompt },
      ...convo.map((m: any) => ({ role: m.role, content: m.content })),
    ];

    console.log(`[${requestId}] ai-interview cat=${cat} msgs=${convo.length} final=${is_final}`);

    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/openai/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gemini-2.5-flash",
        messages: aiMessages,
        stream: !is_final,
      }),
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => "");
      console.error(`[${requestId}] AI gateway error ${response.status}: ${errText.slice(0, 300)}`);
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again later.", requestId }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted. Please add funds in Lovable Cloud settings.", requestId }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      return new Response(JSON.stringify({ error: `AI service error (${response.status})`, requestId }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (is_final) {
      const data = await response.json();
      const content: string = data?.choices?.[0]?.message?.content || "";
      let feedback_json: any = null;
      try {
        const m = content.match(/\{[\s\S]*\}/);
        if (m) feedback_json = JSON.parse(m[0]);
      } catch (e) {
        console.error(`[${requestId}] feedback parse failed`, e);
      }
      return new Response(
        JSON.stringify({ response: content, is_feedback: true, feedback_json, requestId }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream", "x-request-id": requestId },
    });
  } catch (error) {
    console.error(`[${requestId}] Interview error:`, error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : "Something went wrong", requestId }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
