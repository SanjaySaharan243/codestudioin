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
    <header className="relative overflow-hidden border-b border-border">
      <div
        className={cn(
          "pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[420px] w-[620px] rounded-full blur-[130px]",
          a.glow,
        )}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at 50% 0%, black 40%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 0%, black 40%, transparent 75%)",
        }}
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
                "mt-5 max-w-3xl font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl md:text-5xl",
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
