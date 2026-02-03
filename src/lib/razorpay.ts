/**
 * RAZORPAY FRONTEND INTEGRATION
 * 
 * This module handles Razorpay checkout on the frontend.
 * 
 * SECURITY NOTES:
 * - Frontend only uses RAZORPAY_KEY_ID (public key)
 * - Order creation happens on backend edge function
 * - Payment verification happens on backend edge function
 * - RAZORPAY_KEY_SECRET is NEVER exposed to frontend
 * 
 * FLOW:
 * 1. Frontend calls create-razorpay-order edge function
 * 2. Backend creates order and returns order_id + key_id
 * 3. Frontend opens Razorpay checkout with order details
 * 4. On payment success, frontend calls verify-razorpay-payment
 * 5. Backend verifies signature and creates subscription
 * 
 * TO SWITCH FROM TEST TO LIVE:
 * Update the secrets in Lovable Cloud:
 * - RAZORPAY_KEY_ID: Change from rzp_test_xxx to rzp_live_xxx
 * - RAZORPAY_KEY_SECRET: Change to your live secret
 */

import { supabase } from "@/integrations/supabase/client";

export interface PricingPlan {
  id: "monthly" | "yearly" | "lifetime";
  name: string;
  subtitle: string;
  discount: string;
  originalPrice: string;
  price: number; // Price in rupees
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
    name: "Student Booster",
    subtitle: "Best for quick revision & interviews",
    discount: "50.3% OFF",
    originalPrice: "₹199",
    price: 99, // in rupees
    displayPrice: "₹99",
    period: "/ month",
    buttonText: "Start Monthly",
    features: [
      "DSA + LeetCode Premium Sheets",
      "Paid Courses (FREE Access)",
      "Projects with Code + GitHub",
      "OS, DBMS, CN, OOP Notes, LLD, HLD, Aptitude, Interview prep kit, HR Questions, Behavioural Question",
      "Interview Kits + Hiring Alerts",
      "Resume Templates + Telegram Access",
    ],
  },
  {
    id: "yearly",
    name: "Ultimate Engineer",
    subtitle: "Perfect for full placement prep",
    discount: "70.1% OFF",
    originalPrice: "₹499",
    price: 149, // in rupees
    displayPrice: "₹149",
    period: "/ year",
    buttonText: "Get Yearly Access",
    features: [
      "Everything in Monthly Plan +",
      "Semester Notes (All Branches)",
      "Career Reels + Placement Strategy",
      "Daily Updates (No Broken Links)",
      "Used by 700+ Students",
    ],
    popular: true,
  },
  {
    id: "lifetime",
    name: "Premium Lifetime Vault",
    subtitle: "One-time payment. Lifetime access.",
    discount: "80.1% OFF",
    originalPrice: "₹999",
    price: 199, // in rupees
    displayPrice: "₹199",
    period: "one-time",
    buttonText: "Unlock Lifetime",
    features: [
      "Everything Included Forever",
      "All Future Updates FREE",
      "Private Telegram Priority Access",
      "20,000+ INR Worth Content",
    ],
    highlight: true,
  },
];

declare global {
  interface Window {
    Razorpay: any;
  }
}

// Load Razorpay checkout script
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
  userId: string; // This is firebase_uid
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

// Step 1: Create order on backend
async function createOrder(options: PaymentOptions): Promise<{
  order_id: string;
  amount: number;
  currency: string;
  key_id: string;
}> {
  const { data, error } = await supabase.functions.invoke('create-razorpay-order', {
    body: {
      amount: options.plan.price,
      plan_id: options.plan.id,
      user_id: options.userId,
      user_email: options.userEmail,
      user_name: options.userName,
    },
  });

  if (error) {
    console.error('Error creating order:', error);
    throw new Error('Failed to create payment order');
  }

  return data;
}

// Step 2: Verify payment on backend
async function verifyPayment(
  response: RazorpayCheckoutResponse,
  options: PaymentOptions
): Promise<PaymentSuccessResponse> {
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

  if (error) {
    console.error('Error verifying payment:', error);
    throw new Error('Payment verification failed');
  }

  if (!data.success) {
    throw new Error(data.error || 'Payment verification failed');
  }

  return data;
}

// Main payment initiation function
export async function initiatePayment(options: PaymentOptions): Promise<void> {
  try {
    // Load Razorpay script
    const loaded = await loadRazorpayScript();
    if (!loaded) {
      options.onError(new Error("Failed to load Razorpay SDK"));
      return;
    }

    // Create order on backend (this returns the public key_id as well)
    const orderData = await createOrder(options);

    // Configure Razorpay checkout options
    const razorpayOptions = {
      key: orderData.key_id, // Public key from backend
      amount: orderData.amount, // Amount in paise from backend
      currency: orderData.currency,
      order_id: orderData.order_id, // Order ID from backend
      name: "CodeStudio",
      description: `${options.plan.name} - ${options.plan.period}`,
      image: "/favicon.ico",
      prefill: {
        name: options.userName || "",
        email: options.userEmail || "",
      },
      theme: {
        color: "#22d3ee",
      },
      handler: async function (response: RazorpayCheckoutResponse) {
        try {
          // Verify payment on backend
          const verificationResult = await verifyPayment(response, options);
          options.onSuccess(verificationResult);
        } catch (error) {
          options.onError(error);
        }
      },
      modal: {
        ondismiss: function () {
          console.log("Payment modal closed by user");
        },
      },
    };

    // Open Razorpay checkout
    const razorpay = new window.Razorpay(razorpayOptions);
    
    razorpay.on("payment.failed", function (response: any) {
      console.error('Payment failed:', response.error);
      options.onError(response.error);
    });
    
    razorpay.open();

  } catch (error) {
    console.error('Payment initiation error:', error);
    options.onError(error);
  }
}
