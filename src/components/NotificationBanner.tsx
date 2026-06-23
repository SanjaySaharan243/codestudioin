import { useState } from "react";
import { X, GraduationCap } from "lucide-react";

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
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-4 text-sm">
        <span className="font-medium text-center">
          <GraduationCap className="w-4 h-4 inline-block mr-1 align-text-bottom" /> Join Our Premium Community — Get Access to Exclusive Content & Direct Doubt Support
        </span>
        <a
          href="https://cosmofeed.com/vig/686f9aa61f8ef80013f08e66"
          target="_blank" rel="noopener noreferrer"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-white text-primary font-bold text-xs hover:scale-105 transition-transform flex-shrink-0"
        >
          Join Now →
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
