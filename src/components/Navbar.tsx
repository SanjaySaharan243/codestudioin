import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Menu, X, Bell, Rocket, CheckCircle, MessageCircle } from "lucide-react";
import { useState } from "react";
import { UserMenu } from "@/components/UserMenu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const navLinks = [
  { href: "/dsa-practice", label: "DSA Practice" },
  { href: "/dsa-sheets", label: "DSA Sheets" },
  { href: "/roadmaps", label: "Roadmaps" },
  { href: "/resources", label: "Resources" },
  { href: "/system-design", label: "System Design" },
  { href: "/ai-tools", label: "AI Tools" },
  { href: "/blog", label: "Blog" },
  { href: "/premium-resources", label: "Premium Resources" },
];

export function Navbar() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [hasNewNotification, setHasNewNotification] = useState(() => {
    return !sessionStorage.getItem("premium-notification-seen");
  });

  const handleOpenNotification = () => {
    setNotificationOpen(true);
    setHasNewNotification(false);
    sessionStorage.setItem("premium-notification-seen", "true");
  };

  const handleDismiss = () => {
    setNotificationOpen(false);
  };

  const handleLater = () => {
    setNotificationOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-50 glass-panel border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded bg-gradient-to-tr from-primary to-blue-600 flex items-center justify-center text-primary-foreground font-bold font-display text-xl group-hover:rotate-12 transition-transform">
              C
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-foreground">
              Code<span className="text-primary">Studio</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "text-sm font-medium transition-colors",
                  location.pathname === link.href
                    ? "text-primary"
                    : "text-muted-foreground hover:text-primary"
                )}
              >
                {link.label}
              </Link>
            ))}
            
            {/* Notification Bell */}
            <button
              onClick={handleOpenNotification}
              className="relative p-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <Bell className="w-5 h-5" />
              {hasNewNotification && (
                <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse" />
              )}
            </button>

            <a
              href="https://cosmofeed.com/vig/686f9aa61f8ef80013f08e66"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-primary text-primary-foreground font-bold text-sm hover:bg-foreground transition-all btn-neon"
            >
              Premium Vault
            </a>
            <UserMenu />
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center gap-3">
            {/* Mobile Notification Bell */}
            <button
              onClick={handleOpenNotification}
              className="relative p-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <Bell className="w-5 h-5" />
              {hasNewNotification && (
                <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse" />
              )}
            </button>
            <UserMenu />
            <button
              className="text-muted-foreground hover:text-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass-panel border-t border-border/50">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "block text-sm font-medium py-2 transition-colors",
                  location.pathname === link.href
                    ? "text-primary"
                    : "text-muted-foreground hover:text-primary"
                )}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://cosmofeed.com/vig/686f9aa61f8ef80013f08e66"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center px-5 py-2 rounded-full bg-primary text-primary-foreground font-bold text-sm mt-4"
            >
              Premium Vault
            </a>
          </div>
        </div>
      )}

      {/* Notification Modal */}
      <Dialog open={notificationOpen} onOpenChange={setNotificationOpen}>
        <DialogContent className="sm:max-w-md glass-panel border border-primary/30">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center">
                <Rocket className="w-5 h-5 text-primary" />
              </div>
              <span className="font-display font-bold text-lg">
                🚀 Unlock Your Dream Tech Job!
              </span>
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Join our exclusive premium Telegram community where engineering students access top-tier resources to crack internships, placements & interviews.
            </p>

            <div className="space-y-2">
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

            <div className="flex gap-3 pt-2">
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
        </DialogContent>
      </Dialog>
    </nav>
  );
}
