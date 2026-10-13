import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Check, Loader2, Shield, Sparkles, Zap, Infinity as InfinityIcon, ArrowRight, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ToolDemo, type DemoKind } from "./ToolDemo";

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
  const off = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

  return (
    <div data-testid="ai-paywall" className="relative overflow-hidden">
      {/* ambient glow */}
      <div className={`pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[520px] h-[520px] blur-[140px] rounded-full ${a.glow} animate-pulse`} />

      <div className={`relative mx-auto px-4 pt-28 pb-20 ${demo ? "max-w-6xl" : "max-w-4xl"}`}>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center mb-10"
        >
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-semibold mb-6 ${a.chip}`}>
            <Sparkles className="w-3.5 h-3.5" /> {eyebrow}
          </div>
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${a.grad} flex items-center justify-center shadow-xl`}
          >
            <Icon className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-foreground mb-4 leading-tight">
            {title} {highlight && <span className="gradient-text">{highlight}</span>}
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">{subtitle}</p>
        </motion.div>

        <div className={demo ? "paywall-split" : ""}>
        {demo && <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }}><ToolDemo kind={demo} /></motion.div>}
        {/* Pricing card */}
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
          whileHover={{ y: -4 }}
          className={`relative rounded-3xl bg-card border-2 ${a.border} ring-4 ${a.ring} p-6 sm:p-9 shadow-2xl`}
        >
          <div className={`absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r ${a.grad} text-white text-[11px] font-bold tracking-wide shadow-lg whitespace-nowrap`}>
            MONTHLY ACCESS · RENEW MANUALLY
          </div>

          {/* price */}
          <div className="text-center pt-3 mb-7">
            <div className="flex items-end justify-center gap-2">
              <motion.span
                key={price}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="text-5xl sm:text-6xl font-display font-bold text-foreground"
              >
                ₹{price}/month
              </motion.span>
              {originalPrice && (
                <span className="text-lg text-muted-foreground line-through mb-2">₹{originalPrice}</span>
              )}
            </div>
            {off > 0 && (
              <span className={`inline-block mt-3 px-3 py-1 rounded-full text-xs font-bold border ${a.chip}`}>
                {off}% off · limited launch price
              </span>
            )}
          </div>

          {/* features */}
          <ul className={`grid gap-3 mb-8 ${demo ? "" : "sm:grid-cols-2"}`}>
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

          {/* CTA */}
          <div className="text-center space-y-3">
            <Button
              size="lg"
              onClick={onCta}
              disabled={loading}
              className={`w-full max-w-md h-12 text-base font-bold rounded-xl shadow-lg transition-transform hover:scale-[1.02] ${a.btn}`}
            >
              {loading ? (
                <><Loader2 className="w-4 h-4 animate-spin mr-2" />Processing...</>
              ) : (
                <>{ctaLabel} <ArrowRight className="w-4 h-4 ml-2" /></>
              )}
            </Button>
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground pt-1">
              <span className="flex items-center gap-1"><Shield className="w-3.5 h-3.5" /> Secure Razorpay checkout</span>
              <span className="flex items-center gap-1"><InfinityIcon className="w-3.5 h-3.5" /> 1 month access</span>
              <span className="flex items-center gap-1"><Zap className="w-3.5 h-3.5" /> Instant unlock</span>
            </div>
            {footnote && <p className="text-xs text-muted-foreground">{footnote}</p>}
          </div>
        </motion.div>
        </div>

        {/* Bundle upsell */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 rounded-2xl border border-border bg-gradient-to-br from-primary/10 to-transparent p-6 text-center"
        >
          <p className="text-sm text-foreground font-semibold mb-1">
            {includedNote || "All four AI tools are included with Lifetime (₹2,999 one-time)."}
          </p>
          <p className="text-xs text-muted-foreground mb-4">
            Those plans also unlock all 17 premium placement courses, sheets and bonus resources.
          </p>
          <Link
            to="/premium-vault"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-bold hover:opacity-90 transition-opacity"
          >
            Compare plans in Premium Vault <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
