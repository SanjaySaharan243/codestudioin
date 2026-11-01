import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Sparkles, X, ArrowRight } from "lucide-react";
import { pricingPlans } from "@/lib/razorpay";

const yearly = pricingPlans.find((p) => p.id === "annual-999");
const lifetime = pricingPlans.find((p) => p.id === "lifetime-2999");

function PriceRow({ label, original, price }: { label: string; original?: string; price?: string }) {
  return (
    <div className="diwali-price">
      <span className="text-xs font-semibold uppercase tracking-wide opacity-80">{label}</span>
      <span className="flex items-baseline gap-2">
        <s className="text-sm opacity-70">{original}</s>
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
      <p className="mt-1 text-sm opacity-85">Full courses, TechDepth, R2I AI and all AI interview tools — at our lowest price ever.</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <PriceRow label="Yearly" original={yearly?.originalPrice} price={yearly?.displayPrice} />
        <PriceRow label="Lifetime" original={lifetime?.originalPrice} price={lifetime?.displayPrice} />
      </div>
      <Link to="/pricing" onClick={onNavigate} className="diwali-cta">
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
