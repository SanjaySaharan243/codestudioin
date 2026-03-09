import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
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

    const { resumeText, action } = await req.json();

    // Input validation
    if (!resumeText || typeof resumeText !== 'string' || resumeText.length > 50000) {
      return new Response(JSON.stringify({ error: 'Invalid resume text' }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (!action || !['review', 'enhance'].includes(action)) {
      return new Response(JSON.stringify({ error: 'Invalid action' }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("AI service not configured");
    }

    let systemPrompt = "";
    
    if (action === "review") {
      systemPrompt = `You are an expert resume reviewer and career coach. Analyze the following resume and provide detailed feedback.

Your analysis should include:
1. **Overall Score** (out of 10)
2. **Repeated Keywords** - List any words/phrases used too frequently
3. **Incorrect Words/Grammar Issues** - Point out spelling, grammar, or awkward phrasing
4. **Weak Action Verbs** - Identify weak verbs and suggest powerful alternatives
5. **Missing Elements** - What's missing that should be added (quantifiable achievements, skills, etc.)
6. **ATS Compatibility Issues** - Formatting or content issues that might hurt ATS parsing
7. **Section-by-Section Feedback** - Brief notes for each resume section

Format your response clearly with markdown headings and bullet points.`;
    } else if (action === "enhance") {
      systemPrompt = `You are an expert resume writer and career coach. Your job is to enhance and rewrite the resume content to make it more impactful.

For each bullet point or description:
1. Use strong action verbs (Led, Developed, Implemented, Optimized, etc.)
2. Add quantifiable metrics where possible (%, numbers, scale)
3. Focus on impact and results, not just responsibilities
4. Remove filler words and make it concise
5. Ensure ATS-friendly formatting

Provide the ENHANCED version of each section with clear improvements. Use markdown formatting.
Mark improvements with ✨ emoji so they're easy to spot.`;
    }

    const messages = [
      { role: "system", content: systemPrompt },
      { role: "user", content: `Here is the resume to ${action}:\n\n${resumeText}` }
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
    console.error("Resume review error:", error);
    return new Response(JSON.stringify({ error: "Something went wrong. Please try again." }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
