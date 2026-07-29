// Lifecycle emails: welcome (on signup) + day-3 / day-7 nudge hooks.
//
// Email delivery infrastructure is not yet provisioned for this project, so this
// function currently records the intent and returns 200. Once the sending domain
// is verified, replace `deliver()` with the real send call — the triggers and
// templates below already carry the right data.

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

type Kind = "welcome" | "day3" | "day7";

interface Body {
  type: Kind;
  email: string;
  name?: string | null;
  user_id?: string | null;
}

const TEMPLATES: Record<Kind, (name: string) => { subject: string; body: string }> = {
  welcome: (name) => ({
    subject: "Welcome to CodeStudio — your placement prep starts now",
    body: `Hi ${name},\n\nWelcome to CodeStudio. Start with the DSA sheets and pick a roadmap that matches your timeline.\n\n— Team CodeStudio`,
  }),
  day3: (name) => ({
    subject: "Your 3-day check-in",
    body: `Hi ${name},\n\nHow is the prep going? Here are three problems worth solving this week.\n\n— Team CodeStudio`,
  }),
  day7: (name) => ({
    subject: "One week in — here's what to do next",
    body: `Hi ${name},\n\nYou're a week into your prep. Keep the streak alive and explore the Premium Vault.\n\n— Team CodeStudio`,
  }),
};

async function deliver(to: string, subject: string, body: string) {
  // TODO: wire to the project's email sender once the domain is verified.
  console.log("[lifecycle-email] would send", { to, subject, preview: body.slice(0, 80) });
}

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const body = (await req.json()) as Body;
    if (!body?.email || !body?.type || !(body.type in TEMPLATES)) {
      return new Response(JSON.stringify({ error: "type and email are required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const name = (body.name || body.email.split("@")[0] || "there").trim();
    const { subject, body: text } = TEMPLATES[body.type](name);
    await deliver(body.email, subject, text);

    return new Response(JSON.stringify({ ok: true, queued: body.type }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("[lifecycle-email] error", e);
    return new Response(JSON.stringify({ error: "Internal error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
