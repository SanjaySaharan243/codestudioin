import { useState } from "react";
import { X, MessageCircle, Gift } from "lucide-react";

export function NotificationBanner() {
  const [dismissed, setDismissed] = useState(() => {
    return sessionStorage.getItem("notification-banner-dismissed") === "true";
  });

  if (dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    sessionStorage.setItem("notification-banner-dismissed", "true");
  };

  return (
    <div className="notification-banner text-white py-3 px-4 relative z-50 animate-slide-down">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-3 text-sm pr-8">
        <span className="font-medium text-center">
          <MessageCircle className="w-4 h-4 inline-block mr-1 align-text-bottom" /> CodeStudio WhatsApp Community — lifetime placement prep access for just ₹299
        </span>
        <a
          href="https://pages.razorpay.com/codestudio01"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-white text-primary font-bold text-xs hover:scale-105 transition-transform flex-shrink-0"
        >
          Join Now →
        </a>
        <a
          href="https://topmate.io/codestudio"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/15 text-white font-bold text-xs hover:bg-white/25 transition-colors flex-shrink-0"
        >
          <Gift className="w-3.5 h-3.5" /> Useful Resources
        </a>
        <button
          onClick={handleDismiss}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-white/80 hover:text-white transition-colors"
          aria-label="Dismiss notification"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
