import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const categoryPrompts: Record<string, string> = {
  "dsa": `Focus exclusively on Data Structures & Algorithms questions. Ask one medium LeetCode-style problem (arrays/strings/trees/graphs/DP). Discuss approach, complexity, and edge cases.`,
  "system-design": `Focus on System Design: scalability, caching, sharding, microservices, API design, trade-offs.`,
  "behavioral": `Focus on Behavioral questions using the STAR method.`,
  "mixed": `Mix DSA, system design, and behavioral questions evenly. Adapt to the resume.`,
  "full": `Conduct a full placement simulation: start with a DSA coding round (one medium problem), then move to HR / behavioral questions.`,
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Auth check
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return new Response(JSON.stringify({ error: "Authentication required" }), {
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
      return new Response(JSON.stringify({ error: "Invalid session" }), {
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
      session_id,
      is_final = false,
    } = body;

    const convo = Array.isArray(messages) && messages.length
      ? messages
      : Array.isArray(previousMessages) ? previousMessages : [];

    const cat = interview_type || category;
    const categoryInstructions = categoryPrompts[cat] || categoryPrompts["mixed"];

    const OPENAI_API_KEY = Deno.env.get("OPENAI_API_KEY");
    if (!OPENAI_API_KEY) {
      return new Response(JSON.stringify({ error: "OpenAI API key not configured" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const baseSystem = `You are an experienced software engineer conducting a technical interview for a B.Tech CSE candidate applying for an SDE-1 role.

Interview focus:
${categoryInstructions}

${resumeText ? `Candidate resume summary:\n${resumeText.substring(0, 4000)}\n\n` : ""}Guidelines:
- Greet warmly and ask for a brief 1-2 sentence introduction.
- Ask ONE clear question at a time, then wait.
- Give brief feedback after each answer, then ask the next question.
- Probe complexity, edge cases, trade-offs.
- After 5-7 substantive exchanges, be ready to wrap up.`;

    const finalSystem = `The interview is now over. Generate a feedback report. Return ONLY valid JSON, no markdown, in EXACTLY this shape:
{
  "is_feedback": true,
  "overall_score": 72,
  "problem_solving": 7,
  "code_quality": 8,
  "communication": 6,
  "time_management": 7,
  "readiness_level": "Junior SDE",
  "strengths": ["..."],
  "improvements": ["..."],
  "detailed_feedback": "...",
  "next_steps": ["...", "...", "..."]
}`;

    const systemPrompt = is_final ? `${baseSystem}\n\n${finalSystem}` : baseSystem;

    const openaiBody = {
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        ...convo,
      ],
      temperature: is_final ? 0.3 : 0.7,
      max_tokens: is_final ? 1200 : 700,
      stream: !is_final,
    };

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(openaiBody),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("OpenAI error:", response.status, errText);
      if (response.status === 401) {
        return new Response(JSON.stringify({ error: "OpenAI API key is invalid." }), {
          status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit / quota exceeded on OpenAI." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      return new Response(JSON.stringify({ error: `OpenAI error: ${errText.substring(0, 200)}` }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Final feedback path: non-streaming, parse JSON, persist
    if (is_final) {
      const data = await response.json();
      const content: string = data.choices?.[0]?.message?.content || "";
      let feedback_json: any = null;
      try {
        const m = content.match(/\{[\s\S]*\}/);
        if (m) feedback_json = JSON.parse(m[0]);
      } catch (e) {
        console.error("feedback parse failed", e);
      }

      if (session_id && feedback_json) {
        const adminClient = createClient(
          Deno.env.get("SUPABASE_URL")!,
          Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
        );
        await adminClient
          .from("ai_interview_sessions")
          .update({
            status: "completed",
            ended_at: new Date().toISOString(),
            feedback_report: feedback_json,
            overall_score: feedback_json.overall_score ?? null,
            conversation: convo,
          })
          .eq("id", session_id);
      }

      return new Response(
        JSON.stringify({ response: content, is_feedback: true, feedback_json }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Streaming path for normal turns
    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (error) {
    console.error("Interview error:", error);
    return new Response(JSON.stringify({ error: "Something went wrong. Please try again." }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
