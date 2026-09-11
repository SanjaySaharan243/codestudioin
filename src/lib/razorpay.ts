/**
 * RAZORPAY FRONTEND INTEGRATION
 */

import { supabase } from "@/integrations/supabase/client";
import { PRICING, formatPrice, formatOriginalPrice } from "@/config/pricing";
import { trackBeginCheckout, trackPurchase } from "@/lib/analytics";

export interface PricingPlan {
  id: "starter" | "pro-lifetime" | "elite-lifetime";
  name: string;
  label: string;
  subtitle: string;
  discount: string;
  originalPrice: string;
  price: number;
  displayPrice: string;
  period: string;
  smallText: string;
  buttonText: string;
  buttonStyle: "outline" | "filled-green" | "filled-purple";
  features: string[];
  notIncluded: string[];
  footerNote?: string;
  extraNote?: string; // e.g. Elite slot scarcity
  popular?: boolean;
  highlight?: boolean;
  elite?: boolean;
  badge?: { text: string; color: "orange" | "purple" };
}

export const pricingPlans: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    label: "Starter",
    subtitle: "6 Month Access",
    discount: "50% OFF",
    originalPrice: formatOriginalPrice(PRICING.plans.starter.original),
    price: PRICING.plans.starter.discounted,
    displayPrice: formatPrice(PRICING.plans.starter.discounted),
    period: "for 6 months",
    smallText: "₹83/month",
    buttonText: "Choose Starter",
    buttonStyle: "outline",
    features: [
      "12 core courses (DSA, OS, DBMS, CN, OOP, SQL, LLD, HLD, Aptitude ×3, HR)",
      "20 company kits",
    ],
    notIncluded: [
      "AI Mock Interviews",
      "AI Resume Review",
      "AI/ML, Full Stack, Data Science",
      "Future updates",
    ],
    footerNote: "Best for: Placement within next 6 months",
  },
  {
    id: "pro-lifetime",
    name: "Pro Lifetime",
    label: "Pro Lifetime",
    subtitle: "Lifetime Access",
    discount: "50% OFF",
    originalPrice: formatOriginalPrice(PRICING.plans.proLifetime.original),
    price: PRICING.plans.proLifetime.discounted,
    displayPrice: formatPrice(PRICING.plans.proLifetime.discounted),
    period: "one time · forever",
    smallText: "~₹20/month over a 4-year degree",
    buttonText: "Choose Pro Lifetime",
    buttonStyle: "filled-green",
    features: [
      "Everything in Starter, forever",
      "50+ company kits including FAANG",
      "Unlimited AI Mock Interviews",
      "Unlimited AI Resume Review",
      "Future updates free forever",
    ],
    notIncluded: [
      "AI/ML, Full Stack, Data Science",
    ],
    popular: true,
    footerNote: "Best for: Most students — best value for money",
  },
  {
    id: "elite-lifetime",
    name: "Elite Lifetime",
    label: "Elite Lifetime",
    subtitle: "Complete Stack · Lifetime",
    discount: "50% OFF",
    originalPrice: formatOriginalPrice(PRICING.plans.eliteLifetime.original),
    price: PRICING.plans.eliteLifetime.discounted,
    displayPrice: formatPrice(PRICING.plans.eliteLifetime.discounted),
    period: "one time · forever",
    smallText: "~₹42/month over a 4-year degree",
    buttonText: "Choose Elite Lifetime",
    buttonStyle: "filled-purple",
    features: [
      "Everything in Pro, forever",
      "50+ company kits including FAANG",
      "Unlimited AI Mock Interviews + AI Interview Kit",
      "Unlimited AI Resume Review",
      "AI/ML, Full Stack, Data Science (3 full courses)",
      "Future updates free forever + early access",
    ],
    notIncluded: [],
    highlight: true,
    elite: true,
    footerNote: "Best for: Students also targeting tech/data roles",
  },
];

// Add-on individual industry courses (available for existing subscribers)
export interface AddonPlan {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  displayPrice: string;
  buttonText: string;
}

export const addonPlans: AddonPlan[] = [
  {
    id: "addon-fullstack",
    name: "Full Stack Development",
    subtitle: "React, Node.js, MongoDB — 8 modules, 40 topics, projects included",
    price: PRICING.addons.fullstack,
    displayPrice: formatPrice(PRICING.addons.fullstack),
    buttonText: "Add Course →",
  },
  {
    id: "addon-aiml",
    name: "AI & Machine Learning",
    subtitle: "Python ML, Neural Networks — 7 modules, build 3 real ML projects",
    price: PRICING.addons.aiml,
    displayPrice: formatPrice(PRICING.addons.aiml),
    buttonText: "Add Course →",
  },
  {
    id: "addon-datascience",
    name: "Data Science & Analytics",
    subtitle: "SQL, Statistics, Python, Tableau — 6 modules, industry datasets",
    price: PRICING.addons.dataScience,
    displayPrice: formatPrice(PRICING.addons.dataScience),
    buttonText: "Add Course →",
  },
];

export const addonBundle: AddonPlan = {
  id: "addon-bundle-3courses",
  name: "All 3 Industry Courses",
  subtitle: "Full Stack + AI/ML + Data Science — bundled forever",
  price: PRICING.addons.bundle,
  displayPrice: formatPrice(PRICING.addons.bundle),
  buttonText: "Get All 3 Courses →",
};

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
    trackBeginCheckout(options.plan.id, options.plan.price);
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
          trackPurchase(response.razorpay_payment_id, options.plan.id, options.plan.price);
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

