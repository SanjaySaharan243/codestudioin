import { useState, useEffect } from "react";
import { Zap } from "lucide-react";

function getExpiry(): number {
  const stored = localStorage.getItem("cs-pricing-expiry");
  if (stored) {
    const ts = parseInt(stored, 10);
    if (ts > Date.now()) return ts;
  }
  const newExpiry = Date.now() + 72 * 60 * 60 * 1000;
  localStorage.setItem("cs-pricing-expiry", String(newExpiry));
  return newExpiry;
}

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({ h: 0, m: 0, s: 0 });

  useEffect(() => {
    const tick = () => {
      let expiry = getExpiry();
      let diff = expiry - Date.now();
      if (diff <= 0) {
        const newExpiry = Date.now() + 72 * 60 * 60 * 1000;
        localStorage.setItem("cs-pricing-expiry", String(newExpiry));
        diff = newExpiry - Date.now();
      }
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setTimeLeft({ h, m, s });
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="w-full py-3 px-4 bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-amber-500/20 border border-amber-500/30 rounded-xl text-center mb-6">
      <div className="flex items-center justify-center gap-2 flex-wrap">
        <Zap className="w-5 h-5 text-amber-500" />
        <span className="text-sm font-bold text-amber-600 dark:text-amber-400">
          Limited Time — 50% OFF on all plans
        </span>
        <div className="flex items-center gap-1 ml-2">
          {[
            { val: pad(timeLeft.h), label: "H" },
            { val: pad(timeLeft.m), label: "M" },
            { val: pad(timeLeft.s), label: "S" },
          ].map((t, i) => (
            <span key={i} className="inline-flex items-center">
              <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-600 dark:text-amber-400 font-mono font-bold text-sm">
                {t.val}
              </span>
              {i < 2 && <span className="text-amber-500 mx-0.5 font-bold">:</span>}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function MoneyBackBadge() {
  return (
    <p className="flex items-center justify-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 mt-3">
      <span className="text-emerald-500">✓</span>
      7-day full refund, no questions asked
    </p>
  );
}
