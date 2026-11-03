import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const REEL_POOL_TOTAL = 10000;

const baseFields = {
  name: z.string().trim().min(2, "Enter your full name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
};

const frontendSchema = z.object({
  challenge_type: z.literal("frontend"),
  ...baseFields,
  project_title: z.string().trim().min(3, "Give your project a title").max(120),
  idea_description: z.string().trim().min(10, "Describe your idea briefly").max(300, "Keep it under 300 characters"),
  github_link: z
    .string()
    .trim()
    .url("Enter a valid URL")
    .startsWith("https://github.com/", "Repository link must start with https://github.com/"),
  demo_link: z.string().trim().url("Enter a valid URL").startsWith("https://", "Demo link must be a valid https URL"),
  tech_stack: z.string().trim().max(200).optional(),
  confirm_own_work: z.literal(true),
});

const reelSchema = z.object({
  challenge_type: z.literal("reel"),
  ...baseFields,
  instagram_username: z.string().trim().min(1, "Enter your Instagram username").max(60),
  reel_link: z
    .string()
    .trim()
    .url("Enter a valid URL")
    .refine(
      (u) => u.includes("instagram.com/reel") || u.includes("instagram.com/p"),
      "Link must be an Instagram reel or post (instagram.com/reel or instagram.com/p)",
    ),
  upi_id: z.string().trim().min(3, "Enter your UPI ID for payout").max(60),
  confirm_ad_label: z.literal(true),
  confirm_rules: z.literal(true),
});

const submissionSchema = z.discriminatedUnion("challenge_type", [frontendSchema, reelSchema]);

export const submitChallenge = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((value) => submissionSchema.parse(value))
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;

    // Basic rate limit: max 5 submissions per user per hour.
    const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { count } = await supabase
      .from("challenge_submissions")
      .select("id", { count: "exact", head: true })
      .eq("user_id", userId)
      .gte("created_at", since);
    if ((count ?? 0) >= 5) throw new Error("Too many submissions. Please try again in a while.");

    const fields =
      data.challenge_type === "frontend"
        ? {
            project_title: data.project_title,
            idea_description: data.idea_description,
            github_link: data.github_link,
            demo_link: data.demo_link,
            tech_stack: data.tech_stack ?? "",
          }
        : {
            instagram_username: data.instagram_username,
            reel_link: data.reel_link,
            upi_id: data.upi_id,
          };

    const { error } = await supabase.from("challenge_submissions").insert({
      challenge_type: data.challenge_type,
      user_id: userId,
      name: data.name,
      email: data.email,
      fields,
    });

    if (error) {
      if (error.code === "23505") {
        throw new Error(
          data.challenge_type === "frontend"
            ? "You have already submitted the Frontend Builder Challenge. Only one entry per person is allowed."
            : "This reel link has already been submitted.",
        );
      }
      throw new Error("Could not save your submission. Please try again.");
    }
    return { ok: true };
  });

export const getMySubmissions = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("challenge_submissions")
      .select("id, challenge_type, name, fields, status, verified_views, payout_amount, created_at")
      .order("created_at", { ascending: false });
    if (error) return { submissions: [], error: "Could not load your submissions." };
    return { submissions: data ?? [], error: null };
  });

export const getReelPoolProgress = createServerFn({ method: "GET" }).handler(async () => {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  const { createClient } = await import("@supabase/supabase-js");
  const supabasePublic = createClient(process.env["SUPABASE_URL"]!, key, {
    auth: { persistSession: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
  const { data, error } = await supabasePublic.rpc("reel_pool_paid_total");
  if (error) return { paid: 0, total: REEL_POOL_TOTAL };
  return { paid: Number(data ?? 0), total: REEL_POOL_TOTAL };
});

async function assertOwner(context: { supabase: any; userId: string }) {
  const [{ data: isOwner }, { data: isAdmin }] = await Promise.all([
    context.supabase.rpc("is_site_owner"),
    context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" }),
  ]);
  if (!isOwner && !isAdmin) throw new Error("Forbidden");
}

export const adminListSubmissions = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((value) =>
    z
      .object({
        challenge_type: z.enum(["frontend", "reel"]).optional(),
        status: z.enum(["pending", "approved", "rejected", "paid"]).optional(),
      })
      .parse(value),
  )
  .handler(async ({ data, context }) => {
    await assertOwner(context);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    let query = supabaseAdmin
      .from("challenge_submissions")
      .select("id, challenge_type, user_id, name, email, fields, status, verified_views, payout_amount, created_at")
      .order("created_at", { ascending: false });
    if (data.challenge_type) query = query.eq("challenge_type", data.challenge_type);
    if (data.status) query = query.eq("status", data.status);
    const { data: rows, error } = await query;
    if (error) throw new Error("Could not load submissions.");
    return { submissions: rows ?? [] };
  });

export const adminUpdateSubmission = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((value) =>
    z
      .object({
        id: z.string().uuid(),
        status: z.enum(["pending", "approved", "rejected", "paid"]),
        verified_views: z.number().int().min(0).nullable().optional(),
        payout_amount: z.number().int().min(0).nullable().optional(),
      })
      .parse(value),
  )
  .handler(async ({ data, context }) => {
    await assertOwner(context);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: existing, error: fetchError } = await supabaseAdmin
      .from("challenge_submissions")
      .select("id, challenge_type, payout_amount")
      .eq("id", data.id)
      .single();
    if (fetchError || !existing) throw new Error("Submission not found.");

    // Pool guard: reel payouts must never push the total past ₹10,000.
    if (existing.challenge_type === "reel" && (data.status === "approved" || data.status === "paid")) {
      const newPayout = data.payout_amount ?? existing.payout_amount ?? 0;
      const { data: poolPaid } = await supabaseAdmin.rpc("reel_pool_paid_total");
      const currentPool = Number(poolPaid ?? 0) - Number(existing.payout_amount ?? 0);
      if (currentPool + newPayout > REEL_POOL_TOTAL) {
        throw new Error(
          `This payout would take the reel pool past ₹${REEL_POOL_TOTAL.toLocaleString("en-IN")}. ₹${(REEL_POOL_TOTAL - currentPool).toLocaleString("en-IN")} is left in the pool.`,
        );
      }
    }

    const { error } = await supabaseAdmin
      .from("challenge_submissions")
      .update({
        status: data.status,
        verified_views: data.verified_views ?? null,
        payout_amount: data.payout_amount ?? null,
      })
      .eq("id", data.id);
    if (error) throw new Error("Could not update the submission.");
    return { ok: true };
  });
