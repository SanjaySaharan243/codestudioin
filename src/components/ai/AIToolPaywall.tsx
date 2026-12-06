import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Check, Shield, Sparkles, Zap, Infinity as InfinityIcon, ArrowRight, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ToolDemo, type DemoKind } from "./ToolDemo";
import { HowItWorks3D } from "./HowItWorks3D";

type Accent = "primary" | "emerald" | "violet";

const ACCENT: Record<Accent, {
  grad: string; text: string; ring: string; glow: string; btn: string; chip: string; border: string;
}> = {
  primary: {
    grad: "from-primary to-blue-600",
    text: "text-primary",
    ring: "ring-primary/25",
    glow: "bg-primary/25",
    btn: "bg-gradient-to-r from-primary to-blue-600 hover:opacity-90 text-primary-foreground",
    chip: "bg-primary/10 border-primary/30 text-primary",
    border: "border-primary/30",
  },
  emerald: {
    grad: "from-emerald-500 to-teal-600",
    text: "text-emerald-500",
    ring: "ring-emerald-500/25",
    glow: "bg-emerald-500/25",
    btn: "bg-gradient-to-r from-emerald-500 to-teal-600 hover:opacity-90 text-white",
    chip: "bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400",
    border: "border-emerald-500/30",
  },
  violet: {
    grad: "from-violet-500 to-fuchsia-600",
    text: "text-violet-500",
    ring: "ring-violet-500/25",
    glow: "bg-violet-500/25",
    btn: "bg-gradient-to-r from-violet-500 to-fuchsia-600 hover:opacity-90 text-white",
    chip: "bg-violet-500/10 border-violet-500/30 text-violet-600 dark:text-violet-400",
    border: "border-violet-500/30",
  },
};

export interface AIToolPaywallProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle: string;
  icon: LucideIcon;
  accent?: Accent;
  features: string[];
  price: number;
  originalPrice?: number;
  ctaLabel: string;
  onCta: () => void;
  loading?: boolean;
  footnote?: string;
  includedNote?: string;
  children?: React.ReactNode;
  demo?: DemoKind;
}

export function AIToolPaywall({
  eyebrow,
  title,
  highlight,
  subtitle,
  icon: Icon,
  accent = "primary",
  features,
  price,
  originalPrice,
  ctaLabel,
  onCta,
  loading,
  footnote,
  includedNote,
  children,
  demo,
}: AIToolPaywallProps) {
  const a = ACCENT[accent];
  void price; void originalPrice; void ctaLabel; void onCta; void loading; void footnote; void includedNote;

  return (
    <div data-testid="ai-paywall" className="relative overflow-hidden">
      {/* ambient glow */}
      <div className={`pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[520px] h-[520px] blur-[140px] rounded-full ${a.glow} animate-pulse`} />

      <div className={`relative mx-auto px-4 pt-28 pb-20 ${demo ? "max-w-6xl" : "max-w-4xl"}`}>
        <div className={demo ? "paywall-split items-center mb-6" : "mb-10"}>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className={demo ? "text-left" : "text-center"}
        >
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-semibold mb-6 ${a.chip}`}>
            <Sparkles className="w-3.5 h-3.5" /> {eyebrow}
          </div>
          {demo === "interview" ? (
            <div className="paywall-mentor-intro">
              <span className="paywall-mentor-orb" aria-hidden="true"><i /><i /><b /></span>
              <span><strong>Meet Aria</strong><small>Your warm & encouraging AI interview mentor</small></span>
            </div>
          ) : (
            <div className={`w-14 h-14 mb-5 rounded-2xl bg-gradient-to-br ${a.grad} flex items-center justify-center shadow-xl ${demo ? "" : "mx-auto"}`}>
              <Icon className="w-7 h-7 text-white" />
            </div>
          )}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-foreground mb-4 leading-[1.05] tracking-tight">
            {title} {highlight && <span className="gradient-text">{highlight}</span>}
          </h1>
          <p className={`text-base sm:text-lg text-muted-foreground max-w-xl ${demo ? "" : "mx-auto"}`}>{subtitle}</p>
          <div className={`mt-7 flex flex-wrap gap-3 ${demo ? "" : "justify-center"}`}>
            <Button asChild size="lg" className={`rounded-xl font-bold ${a.btn}`}><a href="#ai-pricing">Get access <ArrowRight className="w-4 h-4 ml-1" /></a></Button>
            <Button asChild size="lg" variant="outline" className="rounded-xl"><a href="#how-it-works">See how it works</a></Button>
          </div>
        </motion.div>
        {demo && <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }}><ToolDemo kind={demo} /></motion.div>}
        </div>

        <div id="how-it-works" className="scroll-mt-24"><HowItWorks3D kind={demo} /></div>

        <div id="ai-pricing" className="mx-auto mt-14 max-w-3xl scroll-mt-24">
        <h2 className="mb-8 text-center font-display text-2xl sm:text-3xl font-bold text-foreground">Pricing</h2>
        {/* Pricing card */}
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
          whileHover={{ y: -4 }}
          className={`relative rounded-3xl bg-card border-2 ${a.border} ring-4 ${a.ring} p-6 sm:p-9 shadow-2xl`}
        >
          <div className={`absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r ${a.grad} text-white text-[11px] font-bold tracking-wide shadow-lg whitespace-nowrap`}>
            INCLUDED IN YEARLY & LIFETIME
          </div>
          <div className="plan-duo pt-4">
            <Link to="/premium-vault" hash="pricing" className="plan-duo-card">
              <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Yearly</p>
              <p className="mt-1"><span className="text-sm text-muted-foreground line-through mr-2">₹2,999</span><span className="text-4xl font-display font-bold text-foreground">₹499</span><span className="text-sm text-muted-foreground">/year</span></p>
              <p className="mt-1 text-xs text-muted-foreground">All AI tools + courses for 12 months</p>
            </Link>
            <Link to="/premium-vault" hash="pricing" className="plan-duo-card is-best">
              <p className="text-xs font-bold uppercase tracking-wide text-primary">Lifetime · best value</p>
              <p className="mt-1"><span className="text-sm text-muted-foreground line-through mr-2">₹9,999</span><span className="text-4xl font-display font-bold text-foreground">₹999</span></p>
              <p className="mt-1 text-xs text-muted-foreground">One time · all AI tools forever</p>
            </Link>
          </div>

          {/* features */}
          <ul className={`grid gap-3 mb-8 sm:grid-cols-2`}>
            {features.map((f, i) => (
              <motion.li
                key={f}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: 0.15 + i * 0.05 }}
                className="flex items-start gap-2.5 p-3 rounded-xl bg-secondary/40 border border-border text-sm text-foreground"
              >
                <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${a.text}`} />
                <span>{f}</span>
              </motion.li>
            ))}
          </ul>

          {children}

          <div className="text-center space-y-3">
            <Button asChild size="lg" className={`w-full max-w-md h-12 text-base font-bold rounded-xl shadow-lg ${a.btn}`}>
              <Link to="/premium-vault" hash="pricing">Unlock with Yearly or Lifetime <ArrowRight className="w-4 h-4 ml-2" /></Link>
            </Button>
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground pt-1">
              <span className="flex items-center gap-1"><Shield className="w-3.5 h-3.5" /> Secure Razorpay checkout</span>
              <span className="flex items-center gap-1"><InfinityIcon className="w-3.5 h-3.5" /> All 4 AI tools included</span>
              <span className="flex items-center gap-1"><Zap className="w-3.5 h-3.5" /> Instant unlock</span>
            </div>
          </div>
        </motion.div>
        </div>

      </div>
    </div>
  );
}
