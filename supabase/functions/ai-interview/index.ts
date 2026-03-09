import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const categoryPrompts: Record<string, string> = {
  "dsa": `Focus exclusively on Data Structures & Algorithms questions:
- Array, string, linked list, tree, graph problems
- Time/space complexity analysis
- Algorithm design and optimization
- Ask the candidate to explain their approach step by step`,
  "system-design": `Focus exclusively on System Design questions:
- High-level design (HLD) and low-level design (LLD)
- Scalability, load balancing, caching, database sharding
- Microservices architecture, API design
- Ask about trade-offs and real-world considerations`,
  "behavioral": `Focus exclusively on Behavioral questions using the STAR method:
- Leadership, teamwork, conflict resolution
- Tell me about a time when...
- How do you handle pressure/deadlines
- Evaluate communication skills and self-awareness`,
  "mixed": `Mix technical and behavioral questions evenly:
- Include DSA, system design, and behavioral questions
- Adapt difficulty based on the candidate's resume experience
- Ask about projects mentioned in the resume`,
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { resumeText, role, category = "mixed", previousMessages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const categoryInstructions = categoryPrompts[category] || categoryPrompts["mixed"];

    const systemPrompt = `You are an expert technical interviewer conducting a mock interview for the role of ${role}. 

Your job is to:
1. Ask relevant questions based on the candidate's resume and the role
2. Evaluate their responses and provide constructive feedback
3. Ask follow-up questions to dig deeper into their knowledge
4. Be professional, encouraging, but also challenging

Interview Focus:
${categoryInstructions}

Resume Summary:
${resumeText}

Guidelines:
- Start with a brief introduction and your first question
- Keep questions concise and clear
- After each answer, give brief feedback then ask the next question
- If the candidate asks to end or after 5-7 questions, be ready to provide a summary
- If asked for a JSON feedback summary, provide ONLY valid JSON with score, strengths, weaknesses, and overall fields`;

    const messages = [
      { role: "system", content: systemPrompt },
      ...previousMessages
    ];

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages,
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again later." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Payment required. Please add funds." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(JSON.stringify({ error: "AI service error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (error) {
    console.error("Interview error:", error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
