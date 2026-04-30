import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const GEMINI_MODEL = "gemini-2.0-flash";

// Convert Gemini SSE to OpenAI-style SSE so existing frontend stream parsers work.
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
              const chunk = { choices: [{ delta: { content: text } }] };
              controller.enqueue(encoder.encode(`data: ${JSON.stringify(chunk)}\n\n`));
            }
          } catch {
            // ignore partial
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

    const { resumeText, action } = await req.json();

    if (!resumeText || typeof resumeText !== "string" || resumeText.length > 50000) {
      return new Response(JSON.stringify({ error: "Invalid resume text" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (!action || !["review", "enhance"].includes(action)) {
      return new Response(JSON.stringify({ error: "Invalid action" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY");
    if (!GEMINI_API_KEY) {
      return new Response(JSON.stringify({ error: "Gemini API key not configured" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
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
    } else {
      systemPrompt = `You are an expert resume writer and career coach. Your job is to enhance and rewrite the resume content to make it more impactful.

For each bullet point or description:
1. Use strong action verbs (Led, Developed, Implemented, Optimized, etc.)
2. Add quantifiable metrics where possible (%, numbers, scale)
3. Focus on impact and results, not just responsibilities
4. Remove filler words and make it concise
5. Ensure ATS-friendly formatting

Provide the ENHANCED version of each section with clear improvements. Use markdown formatting.
Mark improvements with ✨ so they're easy to spot.`;
    }

    const geminiBody = {
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: [
        { role: "user", parts: [{ text: `Here is the resume to ${action}:\n\n${resumeText}` }] },
      ],
      generationConfig: { temperature: 0.6, maxOutputTokens: 2000 },
    };

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:streamGenerateContent?alt=sse&key=${GEMINI_API_KEY}`;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(geminiBody),
    });

    if (!response.ok || !response.body) {
      const errText = await response.text().catch(() => "");
      console.error("Gemini error:", response.status, errText);
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again later." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      return new Response(JSON.stringify({ error: `Gemini error: ${errText.substring(0, 200) || response.status}` }), {
        status: response.status || 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const openaiStyle = geminiSSEToOpenAISSE(response.body);
    return new Response(openaiStyle, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (error) {
    console.error("Resume review error:", error);
    return new Response(JSON.stringify({ error: "Something went wrong. Please try again." }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
