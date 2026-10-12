import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

interface VerifyRequest {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

async function hmacSha256Hex(data: string, secret: string): Promise<string> {
  const encoder = new TextEncoder();
  const cryptoKey = await crypto.subtle.importKey(
    'raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', cryptoKey, encoder.encode(data));
  return Array.from(new Uint8Array(sig)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function json(status: number, body: unknown) {
  return new Response(JSON.stringify(body), {
    status, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

const adminClient = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  { auth: { persistSession: false } }
);

// Mirror of the webhook logging so the admin dashboard shows client-verified
// payments alongside webhook-reconciled ones.
async function logEvent(row: Record<string, unknown>) {
  console.log('[verify][log]', JSON.stringify({ ...row, raw_payload: undefined }));
  const { error } = await adminClient.from('webhook_events').insert({
    source: 'verify-razorpay-payment',
    event_type: 'client.verify',
    ...row,
  });
  if (error) console.error('[verify] failed writing webhook_events:', error.message);
}


serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });

  // The new server-function verifier checks trusted order notes, captured
  // status and exact catalog prices. The webhook still reconciles old orders.
  return json(410, { success: false, error: 'Verification moved. Refresh CodeStudio; captured payments are reconciled by webhook.' });

  try {
    // --- Auth ---
    const authHeader = req.headers.get('Authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return json(401, { success: false, error: 'Authentication required' });
    }
    const supabaseAuth = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_ANON_KEY')!,
      { global: { headers: { Authorization: authHeader } } }
    );
    const token = authHeader.replace('Bearer ', '');
    const { data: claimsData, error: claimsError } = await supabaseAuth.auth.getClaims(token);
    if (claimsError || !claimsData?.claims?.sub) {
      return json(401, { success: false, error: 'Invalid session' });
    }
    const firebase_uid = claimsData.claims.sub as string;
    const jwtEmail = (claimsData.claims.email as string | undefined) || null;

    // --- Body ---
    const body = (await req.json()) as VerifyRequest;
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body || ({} as VerifyRequest);
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return json(400, { success: false, error: 'Missing payment fields' });
    }

    const keyId = Deno.env.get('RAZORPAY_KEY_ID');
    const keySecret = Deno.env.get('RAZORPAY_KEY_SECRET');
    if (!keyId || !keySecret) {
      console.error('Razorpay credentials missing');
      return json(500, { success: false, error: 'Payment service not configured' });
    }

    // --- Signature verification ---
    const expected = await hmacSha256Hex(`${razorpay_order_id}|${razorpay_payment_id}`, keySecret);
    if (expected !== razorpay_signature) {
      console.error('[verify] signature mismatch', { razorpay_order_id, razorpay_payment_id });
      await logEvent({
        outcome: 'rejected', signature_valid: false, firebase_uid,
        payment_id: razorpay_payment_id, order_id: razorpay_order_id,
        error_message: 'Invalid payment signature',
      });
      return json(400, { success: false, error: 'Invalid payment signature' });
    }

    // --- Fetch trusted payment details directly from Razorpay ---
    const rpAuth = btoa(`${keyId}:${keySecret}`);
    const rpRes = await fetch(`https://api.razorpay.com/v1/payments/${razorpay_payment_id}`, {
      headers: { 'Authorization': `Basic ${rpAuth}` },
    });
    if (!rpRes.ok) {
      console.error('[verify] Razorpay fetch failed', rpRes.status);
      return json(502, { success: false, error: 'Could not verify payment with Razorpay' });
    }
    const payment = await rpRes.json();

    if (payment.status !== 'captured' && payment.status !== 'authorized') {
      return json(400, { success: false, error: `Payment not captured (status: ${payment.status})` });
    }
    if (payment.order_id !== razorpay_order_id) {
      return json(400, { success: false, error: 'Order mismatch' });
    }

    const notes = payment.notes || {};
    const noteUserId = notes.user_id as string | undefined;
    if (noteUserId && noteUserId !== firebase_uid) {
      console.error('[verify] user mismatch', { noteUserId, firebase_uid });
      return json(403, { success: false, error: 'Payment does not belong to this user' });
    }

    const plan_id = (notes.plan_id as string | undefined) || 'unknown';
    const plan = plan_id;
    const amount = Math.round(Number(payment.amount) / 100); // paise -> rupees
    const email = (payment.email as string | undefined) || jwtEmail || (notes.user_email as string | undefined) || null;
    const phone = (payment.contact as string | undefined) || null;
    const payment_method = (payment.method as string | undefined) || null;
    const description = (payment.description as string | undefined) || null;

    // --- Classify: main subscription vs individual add-on ---
    const SUBSCRIPTION_PLAN_IDS = new Set([
      'starter', 'pro-lifetime', 'elite-lifetime',
      // legacy aliases
      'monthly', 'yearly', 'lifetime',
    ]);
    const ADDON_PLAN_IDS = new Set([
      'ai-mock-interview', 'ai-resume-review', 'ai-interview-prep-kit',
      // legacy addon aliases
      'mock_interview', 'resume_review', 'both', 'ai_suite',
    ]);
    // Anything prefixed `addon-` (course add-ons, bundles) is an add-on too.
    const isAddon = ADDON_PLAN_IDS.has(plan_id) || plan_id.startsWith('addon-');
    const isSubscription = SUBSCRIPTION_PLAN_IDS.has(plan_id);

    const admin = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
      { auth: { persistSession: false } }
    );

    if (isAddon) {
      // ---- Individual AI tool add-on ----
      const addonRow = {
        firebase_uid,
        user_id: firebase_uid, // legacy column, kept in sync for old policies
        addon_type: plan_id,
        payment_id: razorpay_payment_id,
        razorpay_order_id,
        amount,
        status: 'active',
        expires_at: null as string | null,
      };
      let { data: addonData, error: addonErr } = await admin
        .from('addon_subscriptions')
        .upsert(addonRow, { onConflict: 'payment_id' })
        .select()
        .maybeSingle();
      if (addonErr) {
        // Fallback: never let a conflict-target problem block a paid unlock.
        console.warn('[verify] addon upsert failed, retrying as insert:', addonErr.message);
        const retry = await admin.from('addon_subscriptions').insert(addonRow).select().maybeSingle();
        addonData = retry.data;
        addonErr = retry.error;
      }
      if (addonErr) {
        console.error('[verify] addon activation failed:', addonErr);
        await logEvent({
          outcome: 'failed', signature_valid: true, kind: 'addon', firebase_uid, email, amount,
          plan_id, payment_id: razorpay_payment_id, order_id: razorpay_order_id,
          error_message: addonErr.message,
        });
        return json(500, { success: false, error: 'Failed to activate add-on', detail: addonErr.message });
      }
      console.log('[verify] addon active:', { firebase_uid, addon_type: plan_id, payment_id: razorpay_payment_id });
      await logEvent({
        outcome: 'activated', signature_valid: true, kind: 'addon', firebase_uid, email, amount,
        plan_id, payment_id: razorpay_payment_id, order_id: razorpay_order_id,
      });
      return json(200, {
        success: true,
        message: `Payment verified. ${plan_id} unlocked.`,
        payment_id: razorpay_payment_id,
        addon: addonData,
        kind: 'addon',
      });
    }


    if (!isSubscription) {
      console.warn('[verify] unknown plan_id, defaulting to subscription flow:', plan_id);
    }

    // ---- Main subscription ----
    // Starter = 6-month expiry; Pro/Elite/lifetime = null.
    let expires_at: string | null = null;
    if (plan_id === 'starter' || plan_id === 'monthly') {
      const d = new Date();
      d.setMonth(d.getMonth() + 6);
      expires_at = d.toISOString();
    } else if (plan_id === 'yearly') {
      const d = new Date();
      d.setFullYear(d.getFullYear() + 1);
      expires_at = d.toISOString();
    }

    const row = {
      firebase_uid,
      email,
      phone,
      plan,
      plan_id,
      amount,
      status: 'active',
      payment_id: razorpay_payment_id,
      order_id: razorpay_order_id,
      description,
      payment_method,
      expires_at,
      updated_at: new Date().toISOString(),
    };

    const { data: upsertData, error: upsertErr } = await admin
      .from('subscriptions')
      .upsert(row, { onConflict: 'payment_id' })
      .select()
      .maybeSingle();

    if (upsertErr) {
      console.error('[verify] upsert failed:', upsertErr);
      await logEvent({
        outcome: 'failed', signature_valid: true, kind: 'subscription', firebase_uid, email, amount,
        plan_id, payment_id: razorpay_payment_id, order_id: razorpay_order_id,
        error_message: upsertErr.message,
      });
      return json(500, { success: false, error: 'Failed to activate subscription', detail: upsertErr.message });
    }

    console.log('[verify] subscription active:', { firebase_uid, plan, payment_id: razorpay_payment_id, expires_at });
    await logEvent({
      outcome: 'activated', signature_valid: true, kind: 'subscription', firebase_uid, email, amount,
      plan_id, payment_id: razorpay_payment_id, order_id: razorpay_order_id,
    });

    // Best-effort profile role update (kept for legacy code paths)
    try {
      await admin.from('profiles').update({ role: 'premium' }).eq('firebase_uid', firebase_uid);
    } catch (e) {
      console.warn('[verify] profile role update failed (non-fatal):', e);
    }

    return json(200, {
      success: true,
      message: 'Payment verified and subscription activated',
      payment_id: razorpay_payment_id,
      subscription: upsertData,
      kind: 'subscription',
    });
  } catch (error) {
    console.error('[verify] error:', error);
    return json(500, { success: false, error: 'Something went wrong. Please try again.' });
  }
});
