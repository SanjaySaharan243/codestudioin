export const PRICING = {
  premium: {
    monthly: { original: 999, discounted: 499 },
    yearly: { original: 1999, discounted: 999 },
    lifetime: { original: 9999, discounted: 3999 },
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
    complete: 3999,
  },
};

export function formatPrice(price: number): string {
  return `₹${price.toLocaleString("en-IN")}`;
}

export function formatOriginalPrice(price: number): string {
  return `₹${price.toLocaleString("en-IN")}`;
}
