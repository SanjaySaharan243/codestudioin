/**
 * GA4 / gtag event tracking helper.
 *
 * - Always attaches `user_id` (auth uid) when signed in, plus a persisted
 *   `anonymous_id` so a single visitor can be traced signup -> purchase.
 * - De-dupes events so each logical action fires exactly once.
 */

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const ANON_KEY = "cs_anonymous_id";

export function getAnonymousId(): string {
  if (typeof window === "undefined") return "server";
  try {
    let id = localStorage.getItem(ANON_KEY);
    if (!id) {
      id =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `anon_${Date.now()}_${Math.random().toString(36).slice(2)}`;
      localStorage.setItem(ANON_KEY, id);
    }
    return id;
  } catch {
    return "anon_unavailable";
  }
}

let currentUserId: string | null = null;

/** Called by AuthContext whenever the signed-in user changes. */
export function setAnalyticsUser(userId: string | null) {
  currentUserId = userId;
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("set", { user_id: userId ?? undefined });
}

// Events already sent in this page session (prevents double-fires from
// React strict-mode double effects, re-renders, and back/forward nav).
const sent = new Set<string>();

export type AnalyticsEvent =
  | "sign_up"
  | "login"
  | "view_premium_vault"
  | "begin_checkout"
  | "purchase"
  | "view_item";

type Params = Record<string, unknown>;

function send(event: AnalyticsEvent, params: Params) {
  if (typeof window === "undefined") return;
  const payload: Params = {
    ...params,
    user_id: currentUserId ?? undefined,
    anonymous_id: getAnonymousId(),
  };
  if (typeof window.gtag === "function") {
    window.gtag("event", event, payload);
  } else {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, ...payload });
  }
  if (import.meta.env.DEV) console.debug("[analytics]", event, payload);
}

/** Fire an event. Pass a `dedupeKey` to guarantee a single fire per action. */
export function track(event: AnalyticsEvent, params: Params = {}, dedupeKey?: string) {
  const key = dedupeKey ?? `${event}:${JSON.stringify(params)}`;
  if (sent.has(key)) return;
  sent.add(key);
  send(event, params);
}

/* ---------- Typed helpers used across the app ---------- */

export const trackSignUp = (method: string, userId?: string) =>
  track("sign_up", { method }, `sign_up:${userId ?? method}`);

export const trackLogin = (method: string, userId?: string) =>
  track("login", { method }, `login:${userId ?? method}:${Date.now() / 60000 | 0}`);

export const trackViewPremiumVault = () =>
  track("view_premium_vault", { page_path: "/premium-vault" }, "view_premium_vault");

export const trackBeginCheckout = (planId: string, value: number) =>
  track(
    "begin_checkout",
    {
      currency: "INR",
      value,
      items: [{ item_id: planId, item_name: planId, price: value, quantity: 1 }],
    },
    `begin_checkout:${planId}:${Date.now() / 10000 | 0}`,
  );

export const trackPurchase = (
  transactionId: string,
  planId: string,
  value: number,
) =>
  track(
    "purchase",
    {
      transaction_id: transactionId,
      currency: "INR",
      value,
      items: [{ item_id: planId, item_name: planId, price: value, quantity: 1 }],
    },
    `purchase:${transactionId}`,
  );

export const trackViewItem = (
  itemId: string,
  itemName: string,
  itemCategory: "dsa_sheet" | "roadmap" | "company" | "course" | "syllabus",
) =>
  track(
    "view_item",
    { items: [{ item_id: itemId, item_name: itemName, item_category: itemCategory }] },
    `view_item:${itemCategory}:${itemId}`,
  );
