import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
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
    // Auth check
    const authHeader = req.headers.get('Authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return new Response(JSON.stringify({ error: 'Authentication required' }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_ANON_KEY')!,
      { global: { headers: { Authorization: authHeader } } }
    );

    const token = authHeader.replace('Bearer ', '');
    const { data: claimsData, error: claimsError } = await supabase.auth.getClaims(token);
    if (claimsError || !claimsData?.claims) {
      return new Response(JSON.stringify({ error: 'Invalid session' }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { resumeText, role, category = "mixed", previousMessages } = await req.json();

    // Input validation
    if (!resumeText || typeof resumeText !== 'string' || resumeText.length > 50000) {
      return new Response(JSON.stringify({ error: 'Invalid resume text' }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (!role || typeof role !== 'string' || role.length > 200) {
      return new Response(JSON.stringify({ error: 'Invalid role' }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("AI service not configured");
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
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Service temporarily unavailable." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      console.error("AI gateway error:", response.status);
      return new Response(JSON.stringify({ error: "AI service error" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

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
