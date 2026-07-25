import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-request-id, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { resumeText = "", targetRole = "Software Engineer" } = await req.json();
    if (!resumeText || resumeText.length < 100) {
      return new Response(JSON.stringify({ error: "Resume text too short" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY");
    if (!GEMINI_API_KEY) {
      return new Response(JSON.stringify({ error: "AI service not configured" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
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

    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: [
          { role: "user", parts: [{ text: userPrompt }] },
        ],
        generationConfig: {
          temperature: 0.25,
          maxOutputTokens: 8192,
          responseMimeType: "application/json",
        },
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("AI Gateway error:", res.status, errText);
      if (res.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit reached. Please try again shortly." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (res.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted. Please contact support." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      return new Response(JSON.stringify({ error: "AI generation failed" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await res.json();
    const raw = data?.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text ?? "").join("").trim() || "";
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
