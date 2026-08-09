import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { ChevronDown, Menu, X, Bell, Megaphone, MoreHorizontal, LayoutDashboard, Brain, Sparkles, Newspaper, Trophy, Building2, BookOpen, Calendar, FileText, Map, Code2, Target, GraduationCap } from "lucide-react";
import { AnnouncementCards } from "@/components/AnnouncementCards";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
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
  { href: "/projects", label: "Projects" },
  { href: "/mock-interviews", label: "Mock Interviews" },
  { href: "/resume-interview-kit", label: "Resume Interview" },
];

const moreLinks = [
  { href: "/assessment", label: "Assessment", icon: Target, desc: "Test your skills" },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, desc: "Your progress hub" },
  { href: "/ai-tools", label: "AI Tools", icon: Sparkles, desc: "AI-powered helpers" },
  { href: "/resume-review", label: "Resume Review", icon: Sparkles, desc: "AI resume analysis" },
  { href: "/core-cs", label: "Core CS", icon: Brain, desc: "OS, DBMS, CN, OOP" },
  { href: "/system-design", label: "System Design", icon: Code2, desc: "HLD & LLD" },
  { href: "/company-problems", label: "Company Problems", icon: Building2, desc: "FAANG & more" },
  { href: "/leetcode-premium-company-wise-sheet", label: "Company-Wise Sheets", icon: Building2, desc: "650+ LeetCode sheets" },

  { href: "/interview-kits", label: "Interview Kits", icon: BookOpen, desc: "Curated prep packs" },
  { href: "/ats-resumes", label: "ATS Resumes", icon: FileText, desc: "Resume templates" },
  { href: "/hiring-alerts", label: "Hiring Alerts", icon: Newspaper, desc: "Live job updates" },
  { href: "/india-jobs-map", label: "📍 Jobs Map (Live)", icon: Map, desc: "Live hiring map of India" },
  { href: "/success-stories", label: "Success Stories", icon: Trophy, desc: "Placed students" },
  { href: "/weekly-planner", label: "Weekly Planner", icon: Map, desc: "Plan your week" },
  { href: "/blog", label: "Blog", icon: BookOpen, desc: "Articles & guides" },
  { href: "/announcements", label: "Announcements", icon: Megaphone, desc: "Community & updates" },
];

export function Navbar() {
  const location = useLocation();
  const { isOwner, isPremium, userProfile, user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [hasNewNotification, setHasNewNotification] = useState(() => {
    return !sessionStorage.getItem("premium-notification-seen");
  });
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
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
          "fixed top-0 w-full z-50 transition-all duration-300",
          scrolled
            ? "glass-panel shadow-lg border-b border-border/50"
            : "bg-transparent"
        )}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            {/* Logo */}
            <AnimatedLogo size="md" linkTo="/" />

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-5">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={cn(
                    "text-sm font-medium transition-colors whitespace-nowrap relative group",
                    location.pathname === link.href
                      ? "text-primary"
                      : "text-muted-foreground hover:text-primary"
                  )}
                >
                  {link.label}
                  <span
                    className={cn(
                      "absolute -bottom-1 left-0 h-0.5 bg-primary transition-all",
                      location.pathname === link.href
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    )}
                  />
                </Link>
              ))}

              {/* More menu */}
              <button
                onClick={() => setMoreOpen((v) => !v)}
                aria-expanded={moreOpen}
                className={cn(
                  "flex items-center gap-1 text-sm font-medium transition-colors whitespace-nowrap",
                  moreOpen ? "text-primary" : "text-muted-foreground hover:text-primary"
                )}
              >
                <MoreHorizontal className="w-4 h-4" />
                More
                <ChevronDown className={cn("w-3.5 h-3.5 transition-transform", moreOpen && "rotate-180")} />
              </button>


              {/* Theme Toggle */}
              <ThemeToggle />

              {/* Notification Bell */}
              <button
                onClick={handleOpenNotification}
                className="relative p-2 text-muted-foreground hover:text-primary transition-colors flex-shrink-0"
              >
                <Bell className="w-5 h-5" />
                {hasNewNotification && (
                  <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-destructive rounded-full animate-pulse" />
                )}
              </button>

              <Link
                to="/premium-vault"
                className="px-4 py-2 rounded-full btn-gradient text-sm text-white hover:scale-105 transition-all btn-neon whitespace-nowrap flex-shrink-0"
              >
                Premium Vault
              </Link>
              {user && (
                <span className={`px-2.5 py-1 rounded-full text-xs font-bold whitespace-nowrap flex-shrink-0 ${
                  isOwner 
                    ? "bg-amber-500/20 text-amber-500" 
                    : isPremium 
                    ? "bg-primary/20 text-primary" 
                    : "bg-secondary text-muted-foreground"
                }`}>
                  {isOwner ? "Owner" : isPremium ? "Premium" : "Free"}
                </span>
              )}
              <div className="flex-shrink-0">
                <UserMenu />
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden flex items-center gap-2">
              <ThemeToggle />
              <button
                onClick={handleOpenNotification}
                className="relative p-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <Bell className="w-5 h-5" />
                {hasNewNotification && (
                  <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-destructive rounded-full animate-pulse" />
                )}
              </button>
              <UserMenu />
              <button
                className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Inline "More" panel — expands in a rectangle box below the nav row */}
          <AnimatePresence>
            {moreOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="hidden lg:block overflow-hidden"
              >
                <div className="mb-4 rounded-2xl border border-border bg-card shadow-2xl p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display font-bold text-base text-foreground">Explore More</h3>
                    <button
                      onClick={() => setMoreOpen(false)}
                      className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                      aria-label="Close"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                    {moreLinks.map((item) => {
                      const Icon = item.icon;
                      const active = location.pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          to={item.href}
                          onClick={() => setMoreOpen(false)}
                          className={cn(
                            "group flex items-start gap-3 p-3 rounded-xl border transition-all hover:border-primary hover:shadow-md",
                            active ? "border-primary bg-primary/10" : "border-border bg-background/50"
                          )}
                        >
                          <div className={cn(
                            "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors",
                            active
                              ? "bg-primary text-primary-foreground"
                              : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground"
                          )}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-foreground truncate">{item.label}</div>
                            <div className="text-xs text-muted-foreground truncate">{item.desc}</div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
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
              className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed top-0 right-0 h-full w-[280px] bg-card border-l border-border z-50 lg:hidden shadow-2xl"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-4 border-b border-border">
                  <span className="font-display font-bold text-lg text-foreground">
                    Menu
                  </span>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto py-4 px-4">
                  <div className="space-y-1">
                    {navLinks.map((link, index) => (
                      <motion.div
                        key={link.href}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Link
                          to={link.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className={cn(
                            "block px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                            location.pathname === link.href
                              ? "bg-primary/10 text-primary"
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
                    className="block w-full text-center px-5 py-3 rounded-xl btn-gradient text-sm font-bold text-white"
                  >
                    Premium Vault
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Notification Modal — Community Announcements */}
      <Dialog open={notificationOpen} onOpenChange={setNotificationOpen}>
        <DialogContent className="sm:max-w-lg glass-panel border border-primary/30 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center">
                <Megaphone className="w-5 h-5 text-primary" />
              </div>
              <span className="font-display font-bold text-lg">
                Community Announcements
              </span>
            </DialogTitle>
          </DialogHeader>
          <div className="pt-2">
            <AnnouncementCards onNavigate={handleDismiss} />
          </div>
        </DialogContent>
      </Dialog>

      {/* More Sheet */}
      <Sheet open={moreOpen} onOpenChange={setMoreOpen}>
        <SheetContent side="right" className="w-full sm:max-w-md overflow-y-auto bg-card border-l border-border">
          <SheetHeader>
            <SheetTitle className="font-display text-xl">Explore More</SheetTitle>
          </SheetHeader>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {moreLinks.map((item) => {
              const Icon = item.icon;
              const active = location.pathname === item.href;
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setMoreOpen(false)}
                  className={cn(
                    "group flex flex-col gap-2 p-4 rounded-xl border transition-all hover:border-primary hover:shadow-md",
                    active
                      ? "border-primary bg-primary/10"
                      : "border-border bg-background/50"
                  )}
                >
                  <div className={cn(
                    "w-9 h-9 rounded-lg flex items-center justify-center transition-colors",
                    active ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground"
                  )}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">{item.label}</div>
                    <div className="text-xs text-muted-foreground line-clamp-1">{item.desc}</div>
                  </div>
                </Link>
              );
            })}
          </div>
        </SheetContent>
      </Sheet>
    </>

  );
}
