import { createServerFn } from "@tanstack/react-start";

/** Public site configuration read from project secrets at request time. */
export const getSiteAnalyticsConfig = createServerFn({ method: "GET" }).handler(async () => {
  const raw = (process.env["GOOGLE_ANALYTICS_MEASUREMENT_ID"] ?? "").trim();
  // A GA4 measurement ID is public, but only pass through a well-formed one.
  const measurementId = /^G-[A-Z0-9]{4,20}$/.test(raw) ? raw : null;
  return { measurementId };
});
