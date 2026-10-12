// Razorpay webhook — reconciles payments even if the client-side verify call fails.
// Every event is recorded in public.webhook_events so the admin dashboard can
// confirm that each payment.captured / payment.authorized unlocked access.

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
  'annual-999', 'lifetime-2999',
  'starter', 'pro-lifetime', 'elite-lifetime', 'monthly', 'yearly', 'lifetime',
]);
const ADDON_PLAN_IDS = new Set([
  'ai-r2i-monthly', 'ai-mock-interview-monthly', 'ai-resume-review-monthly', 'ai-interview-prep-kit-monthly',
  'ai-mock-interview', 'ai-resume-review', 'ai-interview-prep-kit',
  'mock_interview', 'resume_review', 'both', 'ai_suite',
]);

const admin = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  { auth: { persistSession: false } }
);

type LogRow = {
  source?: string;
  event_type?: string | null;
  razorpay_event_id?: string | null;
  payment_id?: string | null;
  order_id?: string | null;
  plan_id?: string | null;
  kind?: string | null;
  firebase_uid?: string | null;
  email?: string | null;
  amount?: number | null;
  signature_valid?: boolean | null;
  outcome: string;
  error_message?: string | null;
  raw_payload?: unknown;
};

async function log(row: LogRow) {
  console.log('[webhook][log]', JSON.stringify({ ...row, raw_payload: undefined }));
  const { error } = await admin.from('webhook_events').insert({
    source: 'razorpay-webhook',
    ...row,
    raw_payload: row.raw_payload ?? null,
  });
  if (error) console.error('[webhook] failed writing webhook_events:', error.message);
}

serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: corsHeaders });

  try {
    const secret = Deno.env.get('RAZORPAY_WEBHOOK_SECRET');
    if (!secret) {
      await log({ outcome: 'failed', error_message: 'RAZORPAY_WEBHOOK_SECRET not set' });
      return new Response(JSON.stringify({ ok: false, error: 'Webhook not configured' }), {
        status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const raw = await req.text();
    const signature = req.headers.get('x-razorpay-signature') || '';
    const expected = await hmacSha256Hex(raw, secret);
    if (expected !== signature) {
      await log({ outcome: 'rejected', signature_valid: false, error_message: 'Signature mismatch' });
      return new Response(JSON.stringify({ ok: false, error: 'Invalid signature' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const evt = JSON.parse(raw);
    const type = evt.event as string;
    const eventId = (req.headers.get('x-razorpay-event-id') || evt.id || null) as string | null;
    console.log('[webhook] event received', { type, eventId });

    if (type !== 'payment.captured') {
      await log({
        outcome: 'skipped', signature_valid: true, event_type: type,
        razorpay_event_id: eventId, error_message: `Unhandled event type: ${type}`,
      });
      return new Response(JSON.stringify({ ok: true, skipped: type }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const payment = evt?.payload?.payment?.entity;
    if (!payment) {
      await log({
        outcome: 'skipped', signature_valid: true, event_type: type,
        razorpay_event_id: eventId, error_message: 'No payment entity in payload', raw_payload: evt,
      });
      return new Response(JSON.stringify({ ok: true, skipped: 'no payment entity' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const keyId = Deno.env.get('RAZORPAY_KEY_ID');
    const keySecret = Deno.env.get('RAZORPAY_KEY_SECRET');
    if (!keyId || !keySecret || !/^order_[a-zA-Z0-9]+$/.test(payment.order_id)) throw new Error('Invalid order or payment configuration');
    const orderResponse = await fetch(`https://api.razorpay.com/v1/orders/${payment.order_id}`, { headers: { Authorization: `Basic ${btoa(`${keyId}:${keySecret}`)}` } });
    if (!orderResponse.ok) throw new Error('Could not verify trusted order');
    const order = await orderResponse.json();
    if (payment.status !== 'captured' || payment.currency !== 'INR' || order.amount !== payment.amount || order.id !== payment.order_id) throw new Error('Captured payment does not match order');
    const notes = order.notes || {};
    const firebase_uid = notes.user_id as string | undefined;
    const plan_id = (notes.plan_id as string | undefined) || 'unknown';
    const amount = Math.round(Number(payment.amount) / 100);
    const email = (payment.email as string | undefined) || (notes.user_email as string | undefined) || null;
    const phone = (payment.contact as string | undefined) || null;
    const payment_method = (payment.method as string | undefined) || null;
    const description = (payment.description as string | undefined) || null;

    const base: LogRow = {
      outcome: 'received',
      signature_valid: true,
      event_type: type,
      razorpay_event_id: eventId,
      payment_id: payment.id,
      order_id: payment.order_id,
      plan_id,
      firebase_uid: firebase_uid ?? null,
      email,
      amount,
      raw_payload: evt,
    };

    if (!firebase_uid) {
      await log({ ...base, outcome: 'failed', error_message: 'Payment has no user_id note — cannot map to a user' });
      return new Response(JSON.stringify({ ok: true, skipped: 'no user note' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const isAddon = ADDON_PLAN_IDS.has(plan_id);
    const isSubscription = SUBSCRIPTION_PLAN_IDS.has(plan_id);
    if (!isAddon && !isSubscription) {
      return new Response(JSON.stringify({ok:false,error:'Unknown plan'}), {status:400,headers:{...corsHeaders,'Content-Type':'application/json'}});
    }

    const prices: Record<string, number> = {'annual-999':999,'lifetime-2999':2999,'ai-r2i-monthly':299,'ai-mock-interview-monthly':299,'ai-resume-review-monthly':299,'ai-interview-prep-kit-monthly':299};
    if (prices[plan_id] && (payment.status !== 'captured' || payment.currency !== 'INR' || Number(payment.amount) !== prices[plan_id] * 100)) return new Response(JSON.stringify({ok:true,skipped:'not captured or amount mismatch'}), {headers:{...corsHeaders,'Content-Type':'application/json'}});
    const paidAt = new Date(Number(payment.created_at)*1000);
    const monthExpiry = new Date(paidAt); monthExpiry.setUTCMonth(monthExpiry.getUTCMonth()+1);
    if (isAddon) {
      const addonRow = {
        firebase_uid,
        user_id: firebase_uid,
        addon_type: plan_id,
        payment_id: payment.id,
        razorpay_order_id: payment.order_id,
        amount,
        status: 'active',
        expires_at: plan_id.endsWith('-monthly') ? monthExpiry.toISOString() : null,
      };
      let { error } = await admin
        .from('addon_subscriptions')
        .upsert(addonRow, { onConflict: 'payment_id' });
      if (error) {
        console.warn('[webhook] addon upsert failed, retrying as insert:', error.message);
        const retry = await admin.from('addon_subscriptions').insert(addonRow);
        // A duplicate here means the client-side verify already activated it.
        error = retry.error && retry.error.code === '23505' ? null : retry.error;
      }

      await log({
        ...base, kind: 'addon',
        outcome: error ? 'failed' : 'activated',
        error_message: error?.message ?? null,
      });

      return new Response(JSON.stringify({ ok: !error }), {
        status: error ? 500 : 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    let expires_at: string | null = null;
    if (plan_id === 'starter' || plan_id === 'monthly') {
      const d = new Date(paidAt); d.setMonth(d.getMonth() + 6); expires_at = d.toISOString();
    } else if (plan_id === 'yearly' || plan_id === 'annual-999') {
      const d = new Date(paidAt); d.setFullYear(d.getFullYear() + 1); expires_at = d.toISOString();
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

    await log({
      ...base, kind: 'subscription',
      outcome: error ? 'failed' : 'activated',
      error_message: error?.message ?? null,
    });

    return new Response(JSON.stringify({ ok: !error }), {
      status: error ? 500 : 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (e) {
    console.error('[webhook] error', e);
    await log({ outcome: 'failed', error_message: e instanceof Error ? e.message : String(e) });
    return new Response(JSON.stringify({ ok: false, error: 'Internal error' }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
