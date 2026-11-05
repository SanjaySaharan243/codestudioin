import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { ChevronDown, Menu, X, Bell, Megaphone, LayoutDashboard, Brain, Sparkles, Trophy, Building2, BookOpen, FileText, Map, Code2, Target, FolderGit2, Mic, ListChecks, Newspaper, GraduationCap, Instagram, Calculator } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { INSTAGRAM_URL } from "@/config/community";
import { AnnouncementCards } from "@/components/AnnouncementCards";
import { DiwaliOfferCard } from "@/components/DiwaliOffer";
import { NotificationTicker } from "@/components/NotificationTicker";
import { useState, useEffect, useRef } from "react";
import { UserMenu } from "@/components/UserMenu";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AnimatedLogo } from "@/components/AnimatedLogo";
import { R2IMark } from "@/components/r2i/R2IMark";
import { useAuth } from "@/contexts/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type NavItem = { href: string; label: string; icon: LucideIcon; desc: string };
type NavGroup = { id: string; label: string; items: NavItem[] };

/** Every existing destination is preserved — only the grouping changed. */
const navGroups: NavGroup[] = [
  {
    id: "practice",
    label: "Practice",
    items: [
      { href: "/practice/interview-90", label: "Interview 90", icon: Code2, desc: "144 Array & String pattern problems" },
      { href: "/dsa-sheets", label: "DSA Sheets", icon: ListChecks, desc: "Curated problem sheets" },
      { href: "/core-cs", label: "Core CS", icon: Brain, desc: "OS, DBMS, CN, OOP" },
      { href: "/system-design", label: "System Design", icon: Code2, desc: "HLD & LLD" },
      { href: "/assessment", label: "Assessment", icon: Target, desc: "Test your current level" },
      { href: "/aptitude", label: "Aptitude", icon: Calculator, desc: "Quant, logical & verbal reasoning" },
    ],
  },
  {
    id: "learn",
    label: "Learn",
    items: [
      { href: "/roadmaps", label: "Roadmaps", icon: Map, desc: "Step-by-step learning paths" },
      { href: "/resources", label: "Resources", icon: BookOpen, desc: "Notes, sheets & links" },
      { href: "/projects", label: "Projects", icon: FolderGit2, desc: "500+ build ideas" },
      { href: "/interview-kits", label: "Interview Kits", icon: BookOpen, desc: "Curated prep packs" },
      { href: "/weekly-planner", label: "Weekly Planner", icon: Map, desc: "Plan your week" },
      { href: "/blog", label: "Blog", icon: Newspaper, desc: "Articles & guides" },
    ],
  },
  {
    id: "ai",
    label: "AI Tools",
    items: [
      { href: "/ai-tools", label: "AI Tools", icon: Sparkles, desc: "AI-powered helpers" },
      { href: "/mock-interviews", label: "Mock Interviews", icon: Mic, desc: "AI interview practice" },
      { href: "/resume-interview-kit", label: "Resume Interview", icon: Sparkles, desc: "Personalised AI prep" },
      { href: "/resume-review", label: "Resume Review", icon: FileText, desc: "AI resume analysis" },
      { href: "/ats-resumes", label: "ATS Resumes", icon: FileText, desc: "Templates & ATS checker" },
    ],
  },
  {
    id: "companies",
    label: "Company Prep",
    items: [
      { href: "/company-problems", label: "Company Problems", icon: Building2, desc: "FAANG, service & startups" },
      { href: "/leetcode-premium-company-wise-sheet", label: "Company-Wise Sheets", icon: Building2, desc: "650+ LeetCode sheets" },
      { href: "/interview-experience", label: "Interview Experiences", icon: Trophy, desc: "Real company rounds" },
    ],
  },
  {
    id: "more",
    label: "More",
    items: [
      { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, desc: "Your progress hub" },
      { href: "/dashboard/overview", label: "Placement Overview", icon: Target, desc: "Personalised progress & goals" },
      { href: "/premium-vault", label: "Premium Vault", icon: GraduationCap, desc: "17 premium courses" },
      { href: "/challenges", label: "Challenges", icon: Trophy, desc: "Build, create & win cash rewards" },
      { href: "/announcements", label: "Announcements", icon: Megaphone, desc: "Community & updates" },
    ],
  },
];

export function Navbar() {
  const location = useLocation();
  const { isOwner, isPremium, user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [hasNewNotification, setHasNewNotification] = useState(false);
  useEffect(() => {
    setHasNewNotification(!sessionStorage.getItem("diwali-notification-seen"));
  }, []);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setOpenGroup(null);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!openGroup) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        triggerRefs.current[openGroup]?.focus();
        setOpenGroup(null);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenGroup(null);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onClickOutside);
    };
  }, [openGroup]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleOpenNotification = () => {
    setNotificationOpen(true);
    setHasNewNotification(false);
    sessionStorage.setItem("diwali-notification-seen", "true");
  };

  const handleDismiss = () => setNotificationOpen(false);

  const hoverOpen = (id: string) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpenGroup(id);
  };
  const hoverClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenGroup(null), 140);
  };

  const groupActive = (group: NavGroup) =>
    group.items.some((i) => location.pathname === i.href);

  const activeGroup = navGroups.find((g) => g.id === openGroup) ?? null;

  return (
    <>
      <nav
        className={cn(
          "launch-navbar fixed inset-x-0 top-2 z-50 px-2 transition-all duration-300 sm:top-3 sm:px-4",
          scrolled ? "translate-y-0" : "translate-y-0"
        )}
      >
        <div className="relative mx-auto max-w-[1400px]" ref={navRef}>
          <div className={cn("ios-navbar flex h-14 items-center justify-between gap-3 rounded-full px-3 sm:px-5 lg:px-6", scrolled && "shadow-lg")}>
            <AnimatedLogo size="md" linkTo="/" />

            {/* Desktop mega-menu nav */}
            <div className="hidden lg:flex items-center gap-1" onMouseLeave={hoverClose}>
              <Link to="/r2i-ai" className="r2i-nav-link" onMouseEnter={() => setOpenGroup(null)}><R2IMark className="h-4 w-4" /><span>R2I AI</span><span className="r2i-nav-badge">NEW</span></Link>
              <Link to="/techdepth" className="depth-nav-link" onMouseEnter={() => setOpenGroup(null)}>TechDepth</Link>
              {navGroups.map((group) => {
                const isOpen = openGroup === group.id;
                return (
                  <button
                    key={group.id}
                    ref={(el) => {
                      triggerRefs.current[group.id] = el;
                    }}
                    onMouseEnter={() => hoverOpen(group.id)}
                    onFocus={() => hoverOpen(group.id)}
                    onClick={() => setOpenGroup(isOpen ? null : group.id)}
                    aria-expanded={isOpen}
                    aria-controls={`nav-panel-${group.id}`}
                    aria-haspopup="true"
                    className={cn(
                      "flex min-h-11 items-center gap-1 rounded-full px-2 py-2 text-sm font-medium transition-colors",
                      isOpen || groupActive(group)
                        ? "text-primary bg-primary/8"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    )}
                  >
                    {group.label}
                    <ChevronDown className={cn("w-3.5 h-3.5 transition-transform duration-200", isOpen && "rotate-180")} />
                  </button>
                );
              })}
            </div>

            {/* Desktop right cluster */}
            <div className="hidden lg:flex items-center gap-2">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow CodeStudio on Instagram"
                 className="hidden 2xl:flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground hover:text-primary hover:bg-secondary transition-colors"
              >
                <Instagram className="w-[18px] h-[18px]" />
              </a>
              <ThemeToggle />
              <div className="relative">
              <NotificationTicker />
              <button
                onClick={handleOpenNotification}
                aria-label="Open announcements"
                 className="relative flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground hover:text-primary hover:bg-secondary transition-colors"
              >
                <Bell className="w-[18px] h-[18px]" />
                {hasNewNotification && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full" />
                )}
              </button>
              </div>
              <Link to="/premium-vault" className="cs-btn cs-btn-sm cs-btn-primary rounded-full hidden 2xl:inline-flex">
                Premium Vault
              </Link>
              {user && (
                <span
                  className={cn(
                    "px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap",
                    isOwner
                      ? "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                      : isPremium
                      ? "bg-primary/15 text-primary"
                      : "bg-secondary text-muted-foreground"
                  )}
                >
                  {isOwner ? "Owner" : isPremium ? "Premium" : "Free"}
                </span>
              )}
              <UserMenu />
            </div>

            {/* Mobile cluster */}
            <div className="lg:hidden flex items-center gap-1">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow CodeStudio on Instagram"
                  className="hidden h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-primary sm:flex"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <ThemeToggle />
              <button
                onClick={handleOpenNotification}
                aria-label="Open announcements"
                className="relative flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground hover:text-primary transition-colors"
              >
                <Bell className="w-5 h-5" />
                {hasNewNotification && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full" />
                )}
              </button>
              <UserMenu />
              <button
                className="flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          <div className="product-mobile-strip lg:hidden"><Link to="/r2i-ai" className="r2i-nav-link"><R2IMark className="h-4 w-4" />R2I AI<span className="r2i-nav-badge">NEW</span></Link><Link to="/techdepth" className="depth-nav-link">TechDepth</Link></div>
          {/* Mega-menu panel */}
          <AnimatePresence>
            {activeGroup && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="absolute left-0 right-0 top-[calc(100%+0.5rem)] hidden lg:block"
                onMouseEnter={() => hoverOpen(activeGroup.id)}
                onMouseLeave={hoverClose}
              >
                <div
                  id={`nav-panel-${activeGroup.id}`}
                  data-testid="more-panel"
                  role="region"
                  aria-label={`${activeGroup.label} links`}
                  className="glass-panel rounded-[26px] p-5 shadow-xl"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="cs-eyebrow">{activeGroup.label}</h3>
                    <button
                      onClick={() => setOpenGroup(null)}
                      className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                      aria-label="Close menu"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 xl:grid-cols-3 gap-2">
                    {activeGroup.items.map((item) => {
                      const Icon = item.icon;
                      const active = location.pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          to={item.href}
                          onClick={() => setOpenGroup(null)}
                          className={cn(
                            "group flex items-start gap-3 p-3 rounded-xl border transition-all",
                            active
                              ? "border-primary/40 bg-primary/8"
                              : "border-transparent hover:border-border hover:bg-secondary/60"
                          )}
                        >
                          <span
                            className={cn(
                              "w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors",
                              active
                                ? "bg-primary text-primary-foreground"
                                : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground"
                            )}
                          >
                            <Icon className="w-4 h-4" />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold text-foreground truncate">{item.label}</span>
                            <span className="block text-xs text-muted-foreground truncate">{item.desc}</span>
                          </span>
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

      {/* Mobile drawer */}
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
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              data-testid="mobile-menu"
              className="glass-panel fixed right-0 top-0 z-50 flex h-full w-[86vw] max-w-[340px] flex-col rounded-l-[34px] lg:hidden"
            >
              <div className="flex items-center justify-between px-5 h-16 border-b border-border">
                <span className="font-display font-bold text-base text-foreground">Menu</span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 -mr-2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-5 space-y-6">
                <div className="flex flex-col gap-2"><Link to="/r2i-ai" className="r2i-nav-link"><R2IMark className="h-4 w-4" />R2I AI<span className="r2i-nav-badge">NEW</span></Link><Link to="/techdepth" className="depth-nav-link">TechDepth</Link></div>
                {navGroups.map((group) => (
                  <div key={group.id}>
                    <p className="cs-eyebrow px-1 mb-2">{group.label}</p>
                    <div className="space-y-0.5">
                      {group.items.map((item) => {
                        const Icon = item.icon;
                        const active = location.pathname === item.href;
                        return (
                          <Link
                            key={item.href}
                            to={item.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className={cn(
                              "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors",
                              active
                                ? "bg-primary/10 text-primary"
                                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                            )}
                          >
                            <Icon className="w-4 h-4 flex-shrink-0" />
                            {item.label}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 border-t border-border">
                <Link
                  to="/premium-vault"
                  onClick={() => setMobileMenuOpen(false)}
                  className="cs-btn cs-btn-primary w-full"
                >
                  Premium Vault
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Notification Modal — Community Announcements */}
      <Dialog open={notificationOpen} onOpenChange={setNotificationOpen}>
        <DialogContent className="sm:max-w-lg border border-border max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/15 rounded-xl flex items-center justify-center">
                <Megaphone className="w-5 h-5 text-primary" />
              </div>
              <span className="font-display font-bold text-lg">Community Announcements</span>
            </DialogTitle>
          </DialogHeader>
          <div className="pt-2 space-y-4">
            <DiwaliOfferCard onNavigate={handleDismiss} />
            <AnnouncementCards onNavigate={handleDismiss} />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
