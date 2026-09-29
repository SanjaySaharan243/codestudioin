import { useState } from "react";
import { X, Send, Gift } from "lucide-react";
import { TELEGRAM_URL, TOPMATE_URL, TELEGRAM_CTA } from "@/config/community";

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
          <Send className="w-4 h-4 inline-block mr-1 align-text-bottom" /> Join the CodeStudio Telegram Community — doubt
          support, interview prep &amp; resource drops
        </span>
        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-white text-primary font-bold text-xs hover:scale-105 transition-transform flex-shrink-0"
        >
          {TELEGRAM_CTA} →
        </a>
        <a
          href={TOPMATE_URL}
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
