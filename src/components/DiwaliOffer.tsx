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

/** Offer card reused in the notification panel and homepage popup. */
export function DiwaliOfferCard({ onNavigate }: { onNavigate?: () => void }) {
  const [planId, setPlanId] = useState<"yearly" | "lifetime">("yearly");
  const plan = planId === "yearly" ? yearly : lifetime;
  const save = planId === "yearly" ? "Save ₹2,500" : "Save ₹9,000";
  return (
    <div className="diwali-card">
      <span className="diwali-spark diwali-spark-1" aria-hidden="true" />
      <span className="diwali-spark diwali-spark-2" aria-hidden="true" />
      <span className="diwali-spark diwali-spark-3" aria-hidden="true" />
      <div className="relative">
        <span className="diwali-badge"><Sparkles className="h-3 w-3" /> Diwali Special · Lowest price ever</span>
        <h3 className="mt-3 font-display text-2xl font-bold leading-tight">
          Light up your <span className="diwali-gold-text">placement prep</span> 🪔
        </h3>
        <p className="mt-1 text-sm diwali-soft">Courses, TechDepth, R2I AI & every AI interview tool.</p>

        <div className="diwali-switch" role="tablist" aria-label="Choose plan">
          {(["yearly", "lifetime"] as const).map((id) => (
            <button key={id} role="tab" aria-selected={planId === id} onClick={() => setPlanId(id)} className={planId === id ? "is-active" : ""}>
              {id === "yearly" ? "Yearly" : "Lifetime"}
            </button>
          ))}
        </div>

        <div key={planId} className="diwali-deal">
          <div>
            <div className="flex items-center gap-2 text-xs diwali-soft">
              <s>{plan?.originalPrice}</s><span>Regular <s>{plan?.regularPrice}</s></span>
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <strong className="diwali-big-price">{plan?.displayPrice}</strong>
              <span className="text-sm diwali-soft">{planId === "yearly" ? "/ year" : "one time"}</span>
            </div>
          </div>
          <span className="diwali-save">{save}<small>{plan?.discount.replace("Diwali · ", "")}</small></span>
        </div>

        <DiwaliCountdown compact className="mt-4" />

        <Link to="/premium-vault" onClick={onNavigate} className="diwali-cta">
          Claim Diwali offer <ArrowRight className="h-4 w-4" />
        </Link>
        <p className="mt-2 text-center text-[11px] diwali-soft">Regular ₹999 & ₹2,999 prices return after Diwali</p>
      </div>
    </div>
  );
}

/** Homepage-only popup that shows once per session and closes itself after 5 seconds. */
export function DiwaliOfferPopup() {
  const [open, setOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("diwali-popup-seen")) return;
    sessionStorage.setItem("diwali-popup-seen", "1");
    const show = window.setTimeout(() => setOpen(true), 800);
    return () => window.clearTimeout(show);
  }, []);
  useEffect(() => {
    if (!open || paused) return;
    const hide = window.setTimeout(() => setOpen(false), 5000);
    return () => window.clearTimeout(hide);
  }, [open, paused]);
  if (!open) return null;
  return (
    <div className="diwali-popup" onMouseEnter={() => setPaused(true)} onFocus={() => setPaused(true)} role="dialog" aria-label="Diwali special offer">
      <button onClick={() => setOpen(false)} className="diwali-close" aria-label="Close offer"><X className="h-4 w-4" /></button>
      <DiwaliOfferCard onNavigate={() => setOpen(false)} />
      {!paused && <div className="diwali-timer" />}
    </div>
  );
}
