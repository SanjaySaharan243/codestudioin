import { motion } from "framer-motion";
import { Sparkles, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { STUDIO_ACCENT, type StudioAccent } from "@/components/ai/AIStudioUI";

/**
 * Site-wide hero that matches the AI Studio look: faint grid lines, a soft
 * accent glow, an eyebrow chip, gradient headline and feature chips.
 */
export function PageHero({
  eyebrow,
  badge,
  title,
  highlight,
  subtitle,
  accent = "primary",
  chips = [],
  align = "center",
  aside,
  children,
}: {
  eyebrow: string;
  /** Small emphasised pill next to the eyebrow, e.g. "FREE". */
  badge?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  accent?: StudioAccent;
  chips?: { icon?: LucideIcon; label: string }[];
  align?: "center" | "left";
  /** Optional right-hand column (rendered beside the copy on large screens). */
  aside?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const a = STUDIO_ACCENT[accent];
  const centered = align === "center" && !aside;

  return (
    <header className="relative overflow-hidden border-b border-border bg-background">
      <div
        className={cn(
          "pointer-events-none absolute -top-52 left-1/2 h-[360px] w-[760px] -translate-x-1/2 rounded-full blur-[160px] opacity-60",
          a.glow,
        )}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-border"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-24 pb-10 sm:pt-28 sm:pb-14">
        <div className={cn("gap-10", aside && "grid items-center lg:grid-cols-2")}>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
        className={centered ? "text-center" : undefined}
          >
            <div
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold",
                a.chip,
              )}
            >
              <Sparkles className="h-3.5 w-3.5" /> {eyebrow}
              {badge && (
                <span className="ml-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                  {badge}
                </span>
              )}
            </div>

            <h1
              className={cn(
                "mt-5 max-w-4xl font-display text-4xl font-bold leading-[1.08] text-foreground sm:text-5xl md:text-6xl",
                centered && "mx-auto",
              )}
            >
              {title} {highlight && <span className="gradient-text">{highlight}</span>}
            </h1>

            {subtitle && (
              <p className={cn("mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg", centered && "mx-auto")}>
                {subtitle}
              </p>
            )}

            {chips.length > 0 && (
              <ul className={cn("mt-6 flex flex-wrap gap-2", centered && "justify-center")}>
                {chips.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 px-3 py-1.5 text-xs font-medium text-foreground backdrop-blur"
                  >
                    {Icon && <Icon className={cn("h-3.5 w-3.5", a.text)} />} {label}
                  </li>
                ))}
              </ul>
            )}

            {children && <div className="mt-7">{children}</div>}
          </motion.div>

          {aside && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              {aside}
            </motion.div>
          )}
        </div>
      </div>
    </header>
  );
}

export default PageHero;
