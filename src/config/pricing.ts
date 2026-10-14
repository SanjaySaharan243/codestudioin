export const PRICING = {
  premium: {
    monthly: { original: 999, discounted: 999 },
    yearly: { original: 2999, discounted: 999 },
    lifetime: { original: 9999, discounted: 2999 },
  },
  plans: {
    free: { original: 0, discounted: 0, period: "forever" },
    yearly: { original: 2999, discounted: 999, period: "per year" },
    lifetime: { original: 9999, discounted: 2999, period: "one time · forever" },
  },
  aiMonthly: 299,
  addons: {
    fullstack: 499,
    aiml: 499,
    dataScience: 499,
    bundle: 999, // All 3 industry courses
  },
  mockInterview: {
    single: 499,
    bundle3: 1299,
    bundle5: 1999,
    prepPack: 2499,
  },
  resumeReview: {
    atsCheck: 499,
    expertReview: 499,
    makeover: 499,
    templates: 0,
  },
  bundles: {
    starter: 799,
    placement: 1799,
    complete: 2999,
  },
};

export function formatPrice(price: number): string {
  return `₹${price.toLocaleString("en-IN")}`;
}

export function formatOriginalPrice(price: number): string {
  return `₹${price.toLocaleString("en-IN")}`;
}
