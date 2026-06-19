/**
 * RAZORPAY FRONTEND INTEGRATION
 */

import { supabase } from "@/integrations/supabase/client";
import { PRICING, formatPrice, formatOriginalPrice } from "@/config/pricing";

export interface PricingPlan {
  id: "monthly" | "yearly" | "lifetime";
  name: string;
  subtitle: string;
  discount: string;
  originalPrice: string;
  price: number;
  displayPrice: string;
  period: string;
  buttonText: string;
  features: string[];
  popular?: boolean;
  highlight?: boolean;
}

export const pricingPlans: PricingPlan[] = [
  {
    id: "monthly",
    name: "Quick Start",
    subtitle: "1 Month Access",
    discount: "50% OFF",
    originalPrice: formatOriginalPrice(PRICING.premium.monthly.original),
    price: PRICING.premium.monthly.discounted,
    displayPrice: formatPrice(PRICING.premium.monthly.discounted),
    period: "/ month",
    buttonText: "Get Started →",
    features: [
      "All 14 Structured Courses",
      "700+ Topics & Quizzes",
      "DSA, Core CS, Aptitude",
      "AI Mock Interviews — FREE",
      "AI Resume Review — FREE",
      "Telegram Community Access",
    ],
  },
  {
    id: "yearly",
    name: "Most Popular",
    subtitle: "1 Year Access",
    discount: "50% OFF",
    originalPrice: formatOriginalPrice(PRICING.premium.yearly.original),
    price: PRICING.premium.yearly.discounted,
    displayPrice: formatPrice(PRICING.premium.yearly.discounted),
    period: "/ year",
    buttonText: "Get Pro →",
    features: [
      "Everything in Quick Start +",
      "AI Mock Interviews — FREE",
      "AI Resume Review — FREE",
      "All Future Course Updates",
      "Priority Telegram Support",
      "Placement Strategy Guide",
    ],
    popular: true,
  },
  {
    id: "lifetime",
    name: "Best Value",
    subtitle: "Lifetime Access",
    discount: "60% OFF",
    originalPrice: formatOriginalPrice(PRICING.premium.lifetime.original),
    price: PRICING.premium.lifetime.discounted,
    displayPrice: formatPrice(PRICING.premium.lifetime.discounted),
    period: "one-time",
    buttonText: "Unlock Lifetime →",
    features: [
      "Everything Included Forever",
      "AI Mock Interviews — FREE Forever",
      "AI Resume Review — FREE Forever",
      "All Future Updates FREE",
      "Private Telegram Priority Access",
      "₹20,000+ Worth Content",
    ],
    highlight: true,
  },
];

declare global {
  interface Window {
    Razorpay: any;
  }
}

export function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export interface PaymentOptions {
  plan: PricingPlan;
  userEmail: string;
  userName: string;
  userId: string;
  onSuccess: (response: PaymentSuccessResponse) => void;
  onError: (error: any) => void;
}

export interface PaymentSuccessResponse {
  payment_id: string;
  message: string;
}

export interface RazorpayCheckoutResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

async function createOrder(options: PaymentOptions) {
  const { data, error } = await supabase.functions.invoke('create-razorpay-order', {
    body: {
      amount: options.plan.price,
      plan_id: options.plan.id,
      user_id: options.userId,
      user_email: options.userEmail,
      user_name: options.userName,
    },
  });
  if (error) throw new Error('Failed to create payment order');
  return data;
}

async function verifyPayment(response: RazorpayCheckoutResponse, options: PaymentOptions): Promise<PaymentSuccessResponse> {
  const { data, error } = await supabase.functions.invoke('verify-razorpay-payment', {
    body: {
      razorpay_order_id: response.razorpay_order_id,
      razorpay_payment_id: response.razorpay_payment_id,
      razorpay_signature: response.razorpay_signature,
      plan_id: options.plan.id,
      amount: options.plan.price,
      firebase_uid: options.userId,
    },
  });
  if (error) throw new Error('Payment verification failed');
  if (!data.success) throw new Error(data.error || 'Payment verification failed');
  return data;
}

export async function initiatePayment(options: PaymentOptions): Promise<void> {
  try {
    const loaded = await loadRazorpayScript();
    if (!loaded) { options.onError(new Error("Failed to load Razorpay SDK")); return; }
    const orderData = await createOrder(options);
    const razorpayOptions = {
      key: orderData.key_id,
      amount: orderData.amount,
      currency: orderData.currency,
      order_id: orderData.order_id,
      name: "CodeStudio",
      description: `${options.plan.name} - ${options.plan.period}`,
      image: "/favicon.ico",
      prefill: { name: options.userName || "", email: options.userEmail || "" },
      theme: { color: "#22d3ee" },
      handler: async function (response: RazorpayCheckoutResponse) {
        try {
          const result = await verifyPayment(response, options);
          options.onSuccess(result);
        } catch (error) { options.onError(error); }
      },
      modal: { ondismiss: () => {} },
    };
    const razorpay = new window.Razorpay(razorpayOptions);
    razorpay.on("payment.failed", (response: any) => options.onError(response.error));
    razorpay.open();
  } catch (error) { options.onError(error); }
}
