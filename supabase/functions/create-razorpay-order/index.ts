import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

/**
 * RAZORPAY ORDER CREATION ENDPOINT
 * 
 * This edge function creates Razorpay orders securely on the backend.
 * 
 * Environment Variables Required:
 * - RAZORPAY_KEY_ID: Your Razorpay Key ID (test or live)
 * - RAZORPAY_KEY_SECRET: Your Razorpay Key Secret (test or live)
 * 
 * To switch from TEST to LIVE mode:
 * 1. Update RAZORPAY_KEY_ID to your live key (rzp_live_xxxxx)
 * 2. Update RAZORPAY_KEY_SECRET to your live secret
 * 
 * The frontend should NEVER have access to RAZORPAY_KEY_SECRET
 */

interface OrderRequest {
  amount: number; // Amount in rupees
  plan_id: string;
  user_id: string;
  user_email: string;
  user_name: string;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { amount, plan_id, user_id, user_email, user_name }: OrderRequest = await req.json();

    // Validate required fields
    if (!amount || !plan_id || !user_id) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields: amount, plan_id, user_id' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Get Razorpay credentials from environment variables
    const keyId = Deno.env.get('RAZORPAY_KEY_ID');
    const keySecret = Deno.env.get('RAZORPAY_KEY_SECRET');

    if (!keyId || !keySecret) {
      console.error('Razorpay credentials not configured');
      return new Response(
        JSON.stringify({ error: 'Payment service not configured' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Amount must be in paise (multiply rupees by 100)
    const amountInPaise = Math.round(amount * 100);

    // Create order using Razorpay Orders API
    const orderPayload = {
      amount: amountInPaise,
      currency: 'INR',
      receipt: `receipt_${Date.now()}_${plan_id}`,
      notes: {
        plan_id,
        user_id,
        user_email: user_email || '',
        user_name: user_name || '',
      },
    };

    // Razorpay API uses Basic Auth with key_id:key_secret
    const authHeader = btoa(`${keyId}:${keySecret}`);

    const razorpayResponse = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${authHeader}`,
      },
      body: JSON.stringify(orderPayload),
    });

    if (!razorpayResponse.ok) {
      const errorData = await razorpayResponse.text();
      console.error('Razorpay API error:', errorData);
      return new Response(
        JSON.stringify({ error: 'Failed to create payment order' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const order = await razorpayResponse.json();

    console.log('Order created successfully:', order.id);

    // Return order details to frontend
    // Note: We also return key_id so frontend can use it for checkout
    return new Response(
      JSON.stringify({
        order_id: order.id,
        amount: order.amount,
        currency: order.currency,
        key_id: keyId, // Public key is safe to expose
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error creating order:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
