// Razorpay webhook — reconciles payments even if the client-side verify call fails.
// Configure in Razorpay Dashboard → Webhooks with the deployed function URL and
// the shared secret stored as RAZORPAY_WEBHOOK_SECRET.

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-razorpay-signature',
};

async function hmacSha256Hex(data: string, secret: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(data));
  return Array.from(new Uint8Array(sig)).map(b => b.toString(16).padStart(2, '0')).join('');
}

const SUBSCRIPTION_PLAN_IDS = new Set([
  'starter', 'pro-lifetime', 'elite-lifetime', 'monthly', 'yearly', 'lifetime',
]);
const ADDON_PLAN_IDS = new Set([
  'ai-mock-interview', 'ai-resume-review', 'ai-interview-prep-kit',
  'mock_interview', 'resume_review', 'both', 'ai_suite',
]);

serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: corsHeaders });

  try {
    const secret = Deno.env.get('RAZORPAY_WEBHOOK_SECRET');
    if (!secret) {
      console.error('[webhook] RAZORPAY_WEBHOOK_SECRET not set');
      return new Response(JSON.stringify({ ok: false, error: 'Webhook not configured' }), {
        status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const raw = await req.text();
    const signature = req.headers.get('x-razorpay-signature') || '';
    const expected = await hmacSha256Hex(raw, secret);
    if (expected !== signature) {
      console.error('[webhook] signature mismatch');
      return new Response(JSON.stringify({ ok: false, error: 'Invalid signature' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const evt = JSON.parse(raw);
    const type = evt.event as string;
    console.log('[webhook] event', type);

    // We only act on captured payments; ignore everything else.
    if (type !== 'payment.captured' && type !== 'payment.authorized') {
      return new Response(JSON.stringify({ ok: true, skipped: type }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const payment = evt?.payload?.payment?.entity;
    if (!payment) return new Response(JSON.stringify({ ok: true, skipped: 'no payment entity' }), { headers: corsHeaders });

    const notes = payment.notes || {};
    const firebase_uid = notes.user_id as string | undefined;
    const plan_id = (notes.plan_id as string | undefined) || 'unknown';
    if (!firebase_uid) {
      console.warn('[webhook] payment without user_id note, skipping', payment.id);
      return new Response(JSON.stringify({ ok: true, skipped: 'no user note' }), { headers: corsHeaders });
    }

    const amount = Math.round(Number(payment.amount) / 100);
    const email = (payment.email as string | undefined) || (notes.user_email as string | undefined) || null;
    const phone = (payment.contact as string | undefined) || null;
    const payment_method = (payment.method as string | undefined) || null;
    const description = (payment.description as string | undefined) || null;

    const admin = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
      { auth: { persistSession: false } }
    );

    if (ADDON_PLAN_IDS.has(plan_id)) {
      const { error } = await admin.from('addon_subscriptions').upsert({
        firebase_uid,
        user_id: firebase_uid,
        addon_type: plan_id,
        payment_id: payment.id,
        razorpay_order_id: payment.order_id,
        amount,
        status: 'active',
        expires_at: null,
      }, { onConflict: 'payment_id' });
      if (error) console.error('[webhook] addon upsert error:', error);
      else console.log('[webhook] addon reconciled', { firebase_uid, plan_id, payment_id: payment.id });
    } else {
      let expires_at: string | null = null;
      if (plan_id === 'starter' || plan_id === 'monthly') {
        const d = new Date(); d.setMonth(d.getMonth() + 6); expires_at = d.toISOString();
      } else if (plan_id === 'yearly') {
        const d = new Date(); d.setFullYear(d.getFullYear() + 1); expires_at = d.toISOString();
      }
      const { error } = await admin.from('subscriptions').upsert({
        firebase_uid, email, phone,
        plan: plan_id, plan_id,
        amount, status: 'active',
        payment_id: payment.id,
        order_id: payment.order_id,
        description, payment_method,
        expires_at,
        updated_at: new Date().toISOString(),
      }, { onConflict: 'payment_id' });
      if (error) console.error('[webhook] subscription upsert error:', error);
      else console.log('[webhook] subscription reconciled', { firebase_uid, plan_id, payment_id: payment.id });
    }

    return new Response(JSON.stringify({ ok: true }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (e) {
    console.error('[webhook] error', e);
    return new Response(JSON.stringify({ ok: false, error: 'Internal error' }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
