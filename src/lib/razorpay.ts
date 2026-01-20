// Razorpay integration utilities
import { createSubscription } from "./firestoreService";

// Razorpay Key ID (publishable - safe to expose in client)
const RAZORPAY_KEY_ID = "rzp_live_S5kkxaXeb7noCP";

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
    name: "Student Booster",
    subtitle: "Best for quick revision & interviews",
    discount: "50.3% OFF",
    originalPrice: "₹199",
    price: 9900, // in paise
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
    price: 14900, // in paise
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
    price: 19900, // in paise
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
  onSuccess: (response: RazorpayResponse) => void;
  onError: (error: any) => void;
}

export interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id?: string;
  razorpay_signature?: string;
}

export async function initiatePayment(options: PaymentOptions): Promise<void> {
  const loaded = await loadRazorpayScript();
  
  if (!loaded) {
    options.onError(new Error("Failed to load Razorpay SDK"));
    return;
  }

  const razorpayOptions = {
    key: RAZORPAY_KEY_ID,
    amount: options.plan.price,
    currency: "INR",
    name: "CodeStudio",
    description: `${options.plan.name} - ${options.plan.period}`,
    image: "/favicon.ico",
    prefill: {
      name: options.userName || "",
      email: options.userEmail || "",
    },
    notes: {
      plan_id: options.plan.id,
      user_id: options.userId,
    },
    theme: {
      color: "#22d3ee",
    },
    handler: async function (response: RazorpayResponse) {
      try {
        // Save subscription to Firestore
        await createSubscription({
          uid: options.userId,
          plan: options.plan.id,
          amount: options.plan.price / 100,
          status: "active",
          paymentId: response.razorpay_payment_id,
          orderId: response.razorpay_order_id,
        });
        
        options.onSuccess(response);
      } catch (error) {
        options.onError(error);
      }
    },
    modal: {
      ondismiss: function () {
        console.log("Payment modal closed");
      },
    },
  };

  const razorpay = new window.Razorpay(razorpayOptions);
  razorpay.on("payment.failed", function (response: any) {
    options.onError(response.error);
  });
  razorpay.open();
}
