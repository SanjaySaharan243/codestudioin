import { useEffect } from "react";

const CONSENT_KEY = "codestudio_cookie_consent";
let loadedId: string | null = null;

function gtag(..._args: unknown[]) {
  window.dataLayer = window.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params -- gtag.js needs the Arguments object
  window.dataLayer.push(arguments);
}

function storedConsentGranted(): boolean {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return false;
    return Boolean((JSON.parse(raw) as { accepted?: boolean }).accepted);
  } catch {
    return false;
  }
}

/** Called by the cookie banner when the visitor accepts or declines. */
export function updateAnalyticsConsent(granted: boolean) {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("consent", "update", {
    analytics_storage: granted ? "granted" : "denied",
  });
}

/** Loads GA4 once per page session, honouring the visitor's cookie choice. */
export function GoogleAnalytics({ measurementId }: { measurementId: string | null }) {
  useEffect(() => {
    if (!measurementId || loadedId === measurementId) return;
    loadedId = measurementId;

    window.dataLayer = window.dataLayer || [];
    window.gtag = gtag;
    gtag("consent", "default", {
      analytics_storage: storedConsentGranted() ? "granted" : "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    gtag("set", "developer_id.dZjgwMW", true);
    gtag("js", new Date());
    gtag("config", measurementId);

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);
  }, [measurementId]);

  return null;
}
