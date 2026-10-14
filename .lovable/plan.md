# Paid-course lock and value-led pricing

## What will change
- Paid TechDepth course pages will stop revealing module names, lesson text, Q&A, progress, or course outlines to visitors without course access.
- A locked paid course will show its product introduction followed immediately by the plan choices and real checkout buttons.
- The Premium Vault’s signed-out/locked view will lead with pricing instead of exposing premium course syllabi; free courses remain available as they are.
- Every shared Yearly and Lifetime price display will consistently show:
  - Yearly: ₹2,999 crossed out, ₹999/year, about ₹3/day, 67% savings.
  - Lifetime: ₹9,999 crossed out, ₹2,999 one time, 70% savings.
- Pricing language will emphasize concrete value, savings, access duration, secure checkout, and the existing benefits without fake urgency, fake scarcity, or changing entitlements.

## Access rules preserved
- C, C++, Java, Python, JavaScript, and TypeScript TechDepth courses remain free.
- Yearly continues to unlock paid courses, TechDepth, and R2I for 12 months.
- Lifetime continues to unlock those benefits forever plus the included AI tools.
- Existing purchases and ₹299 monthly AI-tool purchases remain unchanged.

## Technical details
- Reuse the shared pricing component as the single price presentation across the homepage, Premium Vault, and locked paid-course entry points.
- Update shared plan metadata with comparison prices, savings labels, and daily-cost copy; checkout still sends only the trusted ₹999 or ₹2,999 server-validated amount.
- Add focused tests for the new displayed comparison values and keep the existing payment/access tests intact.
- Verify locked and free TechDepth pages, Premium Vault, homepage pricing, mobile layout, and checkout-button behavior in the preview.
