import { useEffect, useState } from "react";
import { X, Calendar } from "lucide-react";

export const PlacementCountdownBanner = () => {
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    setDismissed(localStorage.getItem("cs-placement-banner-dismissed") === "1");
  }, []);

  if (dismissed) return null;

  const now = new Date();
  const month = now.getMonth();
  let label: string;
  if (month >= 7 && month <= 10) {
    label = "Placement season is live — start practising daily.";
  } else {
    const year = month >= 7 ? now.getFullYear() + 1 : now.getFullYear();
    const aug1 = new Date(year, 7, 1);
    const weeks = Math.max(1, Math.round((aug1.getTime() - now.getTime()) / (7 * 86400 * 1000)));
    label = `Campus placements at most colleges begin in August — ${weeks} weeks away.`;
  }

  const dismiss = () => {
    localStorage.setItem("cs-placement-banner-dismissed", "1");
    setDismissed(true);
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] bg-primary text-primary-foreground text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-center gap-2 relative">
        <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
        <span className="font-medium">{label}</span>
        <button
          onClick={dismiss}
          className="absolute right-2 p-1 hover:bg-white/10 rounded"
          aria-label="Dismiss"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
