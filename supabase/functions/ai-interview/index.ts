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

const GEMINI_MODEL = "gemini-2.0-flash";

// Convert OpenAI-style messages to Gemini "contents" format.
function toGeminiContents(messages: Array<{ role: string; content: string }>) {
  return messages
    .filter((m) => m.role === "user" || m.role === "assistant")
    .map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));
}

// Stream Gemini SSE -> OpenAI-style SSE so the existing frontend parser keeps working.
function geminiSSEToOpenAISSE(geminiBody: ReadableStream<Uint8Array>) {
  const reader = geminiBody.getReader();
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = "";

  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      try {
        const { done, value } = await reader.read();
        if (done) {
          controller.enqueue(encoder.encode("data: [DONE]\n\n"));
          controller.close();
          return;
        }
        buffer += decoder.decode(value, { stream: true });
        let idx: number;
        while ((idx = buffer.indexOf("\n")) !== -1) {
          let line = buffer.slice(0, idx);
          buffer = buffer.slice(idx + 1);
          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (!line.startsWith("data: ")) continue;
          const json = line.slice(6).trim();
          if (!json) continue;
          try {
            const parsed = JSON.parse(json);
            const text =
              parsed?.candidates?.[0]?.content?.parts?.map((p: any) => p.text || "").join("") ?? "";
            if (text) {
              const chunk = {
                choices: [{ delta: { content: text } }],
              };
              controller.enqueue(encoder.encode(`data: ${JSON.stringify(chunk)}\n\n`));
            }
          } catch {
            // ignore partial JSON
          }
        }
      } catch (e) {
        controller.error(e);
      }
    },
    cancel() {
      reader.cancel();
    },
  });
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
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

    const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY");
    if (!GEMINI_API_KEY) {
      return new Response(JSON.stringify({ error: "Gemini API key not configured" }), {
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

    const geminiBody = {
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: toGeminiContents(convo),
      generationConfig: {
        temperature: is_final ? 0.3 : 0.7,
        maxOutputTokens: is_final ? 1200 : 700,
        ...(is_final ? { responseMimeType: "application/json" } : {}),
      },
    };

    if (is_final) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;
      const resp = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(geminiBody),
      });
      if (!resp.ok) {
        const errText = await resp.text();
        console.error("Gemini error:", resp.status, errText);
        return new Response(JSON.stringify({ error: `Gemini error: ${errText.substring(0, 200)}` }), {
          status: resp.status, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const data = await resp.json();
      const content: string =
        data?.candidates?.[0]?.content?.parts?.map((p: any) => p.text || "").join("") || "";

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

    // Streaming turn
    const streamUrl = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:streamGenerateContent?alt=sse&key=${GEMINI_API_KEY}`;
    const resp = await fetch(streamUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(geminiBody),
    });

    if (!resp.ok || !resp.body) {
      const errText = await resp.text().catch(() => "");
      console.error("Gemini stream error:", resp.status, errText);
      return new Response(JSON.stringify({ error: `Gemini error: ${errText.substring(0, 200) || resp.status}` }), {
        status: resp.status || 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const openaiStyle = geminiSSEToOpenAISSE(resp.body);
    return new Response(openaiStyle, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (error) {
    console.error("Interview error:", error);
    return new Response(JSON.stringify({ error: "Something went wrong. Please try again." }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
