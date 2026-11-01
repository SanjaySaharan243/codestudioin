import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Sparkles, X, ArrowRight } from "lucide-react";
import { pricingPlans } from "@/lib/razorpay";

const yearly = pricingPlans.find((p) => p.id === "annual-999");
const lifetime = pricingPlans.find((p) => p.id === "lifetime-2999");

export const DIWALI_OFFER_ENDS = new Date("2026-11-11T18:29:59Z"); // 11 Nov 2026, 11:59 PM IST

/** Reverse countdown to the end of the Diwali offer. */
export function DiwaliCountdown({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, DIWALI_OFFER_ENDS.getTime() - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  if (left === null) return null;
  const parts = [
    ["Days", Math.floor(left / 86400000)],
    ["Hrs", Math.floor(left / 3600000) % 24],
    ["Min", Math.floor(left / 60000) % 60],
    ["Sec", Math.floor(left / 1000) % 60],
  ] as const;
  return (
    <div className={`diwali-countdown ${compact ? "diwali-countdown-compact" : ""} ${className}`} role="timer" aria-live="off">
      <span className="text-xs font-bold uppercase tracking-wide">🪔 {left > 0 ? "Diwali offer ends in" : "Diwali offer has ended"}</span>
      {left > 0 && (
        <div className="flex gap-2">
          {parts.map(([label, value]) => (
            <span key={label} className="diwali-unit"><strong>{String(value).padStart(2, "0")}</strong><small>{label}</small></span>
          ))}
        </div>
      )}
    </div>
  );
}

function PriceRow({ label, original, regular, price }: { label: string; original?: string; regular?: string; price?: string }) {
  return (
    <div className="diwali-price">
      <span className="text-xs font-semibold uppercase tracking-wide opacity-80">{label}</span>
      <span className="flex items-baseline gap-2">
        <s className="text-xs opacity-60">{original}</s>
        <s className="text-sm opacity-80">{regular}</s>
        <strong className="font-display text-2xl">{price}</strong>
      </span>
    </div>
  );
}

/** Offer card reused in the notification panel and homepage popup. */
export function DiwaliOfferCard({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="diwali-card">
      <span className="diwali-badge"><Sparkles className="h-3 w-3" /> Diwali Special · Best offer till now</span>
      <h3 className="mt-3 font-display text-xl font-bold leading-tight">Light up your placement prep 🪔</h3>
      <DiwaliCountdown compact className="mt-3" />
      <p className="mt-3 text-sm opacity-85">Full courses, TechDepth, R2I AI and all AI interview tools — at our lowest price ever. Regular prices ₹999 & ₹2,999 return after Diwali.</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <PriceRow label="Yearly" original={yearly?.originalPrice} regular={yearly?.regularPrice} price={yearly?.displayPrice} />
        <PriceRow label="Lifetime" original={lifetime?.originalPrice} regular={lifetime?.regularPrice} price={lifetime?.displayPrice} />
      </div>
      <Link to="/premium-vault" onClick={onNavigate} className="diwali-cta">
        Claim Diwali offer <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}

/** Homepage-only popup that shows once per session and closes itself after 5 seconds. */
export function DiwaliOfferPopup() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("diwali-popup-seen")) return;
    sessionStorage.setItem("diwali-popup-seen", "1");
    const show = window.setTimeout(() => setOpen(true), 800);
    const hide = window.setTimeout(() => setOpen(false), 5800);
    return () => { window.clearTimeout(show); window.clearTimeout(hide); };
  }, []);
  if (!open) return null;
  return (
    <div className="diwali-popup" role="dialog" aria-label="Diwali special offer">
      <button onClick={() => setOpen(false)} className="diwali-close" aria-label="Close offer"><X className="h-4 w-4" /></button>
      <DiwaliOfferCard onNavigate={() => setOpen(false)} />
      <div className="diwali-timer" />
    </div>
  );
}
