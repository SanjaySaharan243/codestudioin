import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Menu, X, Bell, Rocket, CheckCircle, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { UserMenu } from "@/components/UserMenu";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AnimatedLogo } from "@/components/AnimatedLogo";
import { useAuth } from "@/contexts/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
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
  const { isOwner } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [hasNewNotification, setHasNewNotification] = useState(() => {
    return !sessionStorage.getItem("premium-notification-seen");
  });
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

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
    <>
      <nav
        className={cn(
          "fixed top-0 w-full z-50 transition-all duration-200",
          scrolled
            ? "bg-card/95 backdrop-blur-md shadow-[0_1px_3px_rgba(0,0,0,0.06)] border-b border-border"
            : "bg-card/80 backdrop-blur-sm border-b border-transparent"
        )}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            <AnimatedLogo size="md" linkTo="/" />

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={cn(
                    "px-3 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap",
                    location.pathname === link.href
                      ? "text-primary bg-primary/5"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-2">
              <ThemeToggle />

              <button
                onClick={handleOpenNotification}
                className="relative p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              >
                <Bell className="w-5 h-5" />
                {hasNewNotification && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full" />
                )}
              </button>

              <Link
                to="/premium-vault"
                className="px-4 py-2 rounded-lg btn-gradient text-sm text-white hover:shadow-lg transition-all"
              >
                Premium Vault
              </Link>

              {isOwner && (
                <span className="px-2.5 py-1 rounded-lg bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 text-xs font-semibold whitespace-nowrap">
                  👑 Owner
                </span>
              )}

              <div className="flex-shrink-0">
                <UserMenu />
              </div>
            </div>

            {/* Mobile */}
            <div className="lg:hidden flex items-center gap-1">
              <ThemeToggle />
              <button
                onClick={handleOpenNotification}
                className="relative p-2 rounded-lg text-muted-foreground hover:text-foreground transition-colors"
              >
                <Bell className="w-5 h-5" />
                {hasNewNotification && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full" />
                )}
              </button>
              <UserMenu />
              <button
                className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed top-0 right-0 h-full w-[280px] bg-card border-l border-border z-50 lg:hidden shadow-xl"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-4 border-b border-border">
                  <span className="font-bold text-lg text-foreground">Menu</span>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto py-2 px-3">
                  <div className="space-y-0.5">
                    {navLinks.map((link, index) => (
                      <motion.div
                        key={link.href}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.04 }}
                      >
                        <Link
                          to={link.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className={cn(
                            "block px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                            location.pathname === link.href
                              ? "bg-primary/5 text-primary"
                              : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                          )}
                        >
                          {link.label}
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="p-4 border-t border-border">
                  <Link
                    to="/premium-vault"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full text-center px-5 py-3 rounded-xl btn-gradient text-sm font-semibold text-white"
                  >
                    Premium Vault
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Notification Modal */}
      <Dialog open={notificationOpen} onOpenChange={setNotificationOpen}>
        <DialogContent className="sm:max-w-md bg-card border border-border shadow-xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                <Rocket className="w-5 h-5 text-primary" />
              </div>
              <span className="font-bold text-lg">
                🚀 Unlock Your Dream Tech Job!
              </span>
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Join our exclusive premium Telegram community where engineering
              students access top-tier resources to crack internships, placements
              & interviews.
            </p>

            <div className="space-y-2">
              {[
                { icon: CheckCircle, text: "LeetCode Premium Questions (FAANG)" },
                { icon: CheckCircle, text: "Company Hiring Alerts & Internships" },
                { icon: CheckCircle, text: "Interview Kits - DSA, DBMS, OS, CN" },
                { icon: CheckCircle, text: "Resume Templates + GitHub Projects" },
                { icon: MessageCircle, text: "Real-time Q&A in Private Group" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <item.icon className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-muted-foreground">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-3 pt-2">
              <a
                href="https://cosmofeed.com/vig/686f9aa61f8ef80013f08e66"
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleDismiss}
                className="flex-1 px-4 py-2.5 rounded-lg btn-gradient text-sm text-center text-white"
              >
                Join Premium Community
              </a>
              <button
                onClick={handleLater}
                className="px-4 py-2.5 rounded-lg border border-border text-muted-foreground font-medium text-sm hover:bg-secondary transition-colors"
              >
                Later
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
