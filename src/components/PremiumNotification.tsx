import { useState, useEffect } from "react";
import { X, Rocket, CheckCircle, MessageCircle } from "lucide-react";

export function PremiumNotification() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Show notification after 3 seconds
    const timer = setTimeout(() => {
      const dismissed = sessionStorage.getItem("premium-notification-dismissed");
      if (!dismissed) {
        setIsOpen(true);
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleDismiss = () => {
    setIsOpen(false);
    sessionStorage.setItem("premium-notification-dismissed", "true");
  };

  const handleLater = () => {
    setIsOpen(false);
    // Show again after 60 seconds
    setTimeout(() => setIsOpen(true), 60000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-sm w-full animate-slide-up">
      <div className="glass-panel rounded-2xl border border-primary/30 p-6 shadow-2xl neon-glow">
        {/* Close Button */}
        <button
          onClick={handleDismiss}
          className="absolute top-3 right-3 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center">
            <Rocket className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-display font-bold text-lg text-foreground">
            🚀 Unlock Your Dream Tech Job!
          </h3>
        </div>

        {/* Content */}
        <p className="text-sm text-muted-foreground mb-4">
          Join our exclusive premium Telegram community where engineering students access top-tier resources to crack internships, placements & interviews.
        </p>

        {/* Benefits */}
        <div className="space-y-2 mb-5">
          <div className="flex items-center gap-2 text-sm">
            <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
            <span className="text-muted-foreground">LeetCode Premium Questions (FAANG)</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
            <span className="text-muted-foreground">Company Hiring Alerts & Internships</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
            <span className="text-muted-foreground">Interview Kits - DSA, DBMS, OS, CN</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
            <span className="text-muted-foreground">Resume Templates + GitHub Projects</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <MessageCircle className="w-4 h-4 text-primary flex-shrink-0" />
            <span className="text-muted-foreground">Real-time Q&A in Private Group</span>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <a
            href="https://cosmofeed.com/vig/686f9aa61f8ef80013f08e66"
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleDismiss}
            className="flex-1 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground font-bold text-sm text-center hover:bg-foreground transition-all btn-neon"
          >
            Join Premium Community
          </a>
          <button
            onClick={handleLater}
            className="px-4 py-2.5 rounded-lg border border-border text-muted-foreground font-medium text-sm hover:border-primary hover:text-primary transition-colors"
          >
            Later
          </button>
        </div>
      </div>
    </div>
  );
}
