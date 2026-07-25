import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-request-id, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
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

    const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY");
    if (!GEMINI_API_KEY) {
      console.error(`[${requestId}] GEMINI_API_KEY missing`);
      return new Response(JSON.stringify({ error: "AI service not configured", requestId }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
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

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: [
          { role: "user", parts: [{ text: `Here is the resume to ${action}:\n\n${resumeText}` }] },
        ],
        generationConfig: {
          temperature: action === "review" ? 0.25 : 0.35,
          maxOutputTokens: 8192,
        },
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
        return new Response(JSON.stringify({ error: "AI credits exhausted.", requestId }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      return new Response(JSON.stringify({ error: `AI service error (${response.status})`, requestId }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const json = await response.json();
    const feedback = json?.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text ?? "").join("").trim() ?? "";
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
