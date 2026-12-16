import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Cookie, X } from "lucide-react";
import { updateAnalyticsConsent } from "@/components/GoogleAnalytics";

const COOKIE_CONSENT_KEY = "codestudio_cookie_consent";

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already given consent
    const consent = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!consent) {
      // Small delay to prevent flash on page load
      const timer = setTimeout(() => setIsVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify({
      accepted: true,
      timestamp: new Date().toISOString(),
    }));
    updateAnalyticsConsent(true);
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify({
      accepted: false,
      timestamp: new Date().toISOString(),
    }));
    updateAnalyticsConsent(false);
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-3 md:p-4">
      <div className="max-w-3xl mx-auto">
        <div className="relative flex flex-col gap-3 rounded-xl border border-border bg-card/95 p-3 shadow-lg backdrop-blur-md sm:flex-row sm:items-center md:px-4">
          <div className="flex min-w-0 flex-1 items-center gap-2.5 pr-6 sm:pr-0">
            <Cookie className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <p className="text-xs text-muted-foreground">
              We use cookies for analytics.{" "}
              <Link to="/privacy-policy" className="text-primary hover:underline">
                Privacy Policy
              </Link>
            </p>
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={handleDecline} className="flex-1 sm:flex-none">
              Decline
            </Button>
            <Button size="sm" onClick={handleAccept} className="flex-1 sm:flex-none btn-neon">
              Accept All
            </Button>
          </div>
          <button
            onClick={handleDecline}
            className="absolute top-2 right-2 rounded-lg p-1 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground sm:hidden"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
