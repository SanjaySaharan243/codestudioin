export const PRICING = {
  premium: {
    // Legacy keys — mapped to new plans for backward compatibility
    monthly: { original: 999, discounted: 499 },   // Starter (6 months)
    yearly: { original: 1999, discounted: 999 },   // Pro Lifetime
    lifetime: { original: 3999, discounted: 1999 }, // Elite Lifetime
  },
  plans: {
    starter: { original: 999, discounted: 499, period: "for 6 months" },
    proLifetime: { original: 1999, discounted: 999, period: "one time · forever" },
    eliteLifetime: { original: 3999, discounted: 1999, period: "one time · forever" },
  },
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
