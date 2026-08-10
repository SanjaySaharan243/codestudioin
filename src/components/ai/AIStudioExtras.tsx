import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Quote, Star, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { STUDIO_ACCENT, type StudioAccent } from "./AIStudioUI";

/* ------------------------------------------------- Onboarding stepper ----- */

const STORAGE_KEY = "codestudio.ai-studio.onboarding.v1";

export type OnboardingStep = {
  id: string;
  title: string;
  description: string;
  href: string;
  cta: string;
  icon: LucideIcon;
};

function readDone(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

/** Persisted onboarding progress for the AI studio (survives refreshes). */
export function useAIOnboarding(steps: OnboardingStep[], autoCompleteId?: string) {
  const [done, setDone] = useState<string[]>(() => readDone());
  const autoRef = useRef(false);

  const toggle = useCallback((id: string) => {
    setDone((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* storage unavailable — progress stays in-memory */
      }
      return next;
    });
  }, []);

  // Visiting a tool page marks that step complete once.
  useEffect(() => {
    if (!autoCompleteId || autoRef.current) return;
    autoRef.current = true;
    setDone((prev) => {
      if (prev.includes(autoCompleteId)) return prev;
      const next = [...prev, autoCompleteId];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, [autoCompleteId]);

  const completed = steps.filter((s) => done.includes(s.id)).length;
  return { done, toggle, completed, total: steps.length };
}

export function AIStudioStepper({
  steps,
  accent = "primary",
  activeId,
  title = "Your AI prep path",
  subtitle = "Four guided steps. Your progress is saved automatically.",
}: {
  steps: OnboardingStep[];
  accent?: StudioAccent;
  activeId?: string;
  title?: string;
  subtitle?: string;
}) {
  const a = STUDIO_ACCENT[accent];
  const { done, toggle, completed, total } = useAIOnboarding(steps, activeId);
  const pct = total ? Math.round((completed / total) * 100) : 0;

  return (
    <section
      data-testid="ai-studio-stepper"
      className="rounded-3xl border border-border bg-card/70 p-6 sm:p-8"
      aria-labelledby="ai-studio-stepper-title"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="ai-studio-stepper-title" className="font-display text-xl font-bold text-foreground sm:text-2xl">
            {title}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
        </div>
        <span className={cn("rounded-full border px-3 py-1 text-xs font-bold", a.chip)}>
          {completed}/{total} completed
        </span>
      </div>

      <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-secondary" role="presentation">
        <motion.div
          className={cn("h-full rounded-full bg-gradient-to-r", a.grad)}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
      <p className="sr-only" aria-live="polite">{pct}% of the AI studio onboarding complete</p>

      <ol className="mt-6 grid gap-4 sm:grid-cols-2">
        {steps.map(({ id, title: stepTitle, description, href, cta, icon: Icon }, i) => {
          const isDone = done.includes(id);
          const isActive = id === activeId;
          return (
            <motion.li
              key={id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.06 }}
              className={cn(
                "relative flex flex-col gap-3 rounded-2xl border bg-background/60 p-5",
                isActive ? a.border : "border-border",
              )}
            >
              <div className="flex items-start gap-3">
                <span
                  className={cn(
                    "mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold",
                    isDone ? "bg-emerald-500 text-white" : cn("bg-gradient-to-br text-white", a.grad),
                  )}
                >
                  {isDone ? <Check className="h-4 w-4" /> : i + 1}
                </span>
                <div className="min-w-0">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-foreground">
                    <Icon className={cn("h-4 w-4", a.text)} aria-hidden="true" />
                    {stepTitle}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{description}</p>
                </div>
              </div>
              <div className="mt-auto flex flex-wrap items-center gap-2">
                <Link
                  to={href}
                  className={cn(
                    "inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-gradient-to-r px-3 py-2 text-xs font-bold text-white",
                    a.grad,
                  )}
                >
                  {cta} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => toggle(id)}
                  aria-pressed={isDone}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-border px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {isDone ? "Mark as not done" : "Mark as done"}
                </button>
              </div>
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
}

/* ------------------------------------------------------- Trust / proof ---- */

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let frame = 0;
    const total = 40;
    const id = window.setInterval(() => {
      frame += 1;
      setVal(Math.round((to * frame) / total));
      if (frame >= total) window.clearInterval(id);
    }, 25);
    return () => window.clearInterval(id);
  }, [to]);
  return <>{val.toLocaleString("en-IN")}{suffix}</>;
}

export function StudioTrustProof({
  accent = "primary",
  unlocked,
  stats,
  unlocks,
  testimonials,
  heading = "Trusted by placement-season students",
}: {
  accent?: StudioAccent;
  unlocked?: boolean;
  stats: { value: number; suffix?: string; label: string }[];
  unlocks: string[];
  testimonials: { quote: string; name: string; detail: string }[];
  heading?: string;
}) {
  const a = STUDIO_ACCENT[accent];
  return (
    <section data-testid="ai-studio-trust" className="space-y-8" aria-labelledby="ai-studio-trust-title">
      <div className="text-center">
        <h2 id="ai-studio-trust-title" className="font-display text-2xl font-bold text-foreground">
          {heading}
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
          {unlocked
            ? "Everything below is already active on your account — use it as often as you need."
            : "Here's what students get the moment the AI Suite unlocks."}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(({ value, suffix, label }) => (
          <div key={label} className="rounded-2xl border border-border bg-card/70 p-5 text-center">
            <p className={cn("font-display text-2xl font-bold", a.text)}>
              <Counter to={value} suffix={suffix} />
            </p>
            <p className="mt-1 text-xs text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className={cn("rounded-3xl border p-6", a.border)}>
          <h3 className="font-display text-lg font-bold text-foreground">
            {unlocked ? "Active on your account" : "What you unlock"}
          </h3>
          <ul className="mt-4 space-y-2.5">
            {unlocks.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                <Check className={cn("mt-0.5 h-4 w-4 shrink-0", unlocked ? "text-emerald-500" : a.text)} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-4">
          {testimonials.map(({ quote, name, detail }) => (
            <figure key={name} className="rounded-2xl border border-border bg-card/70 p-5">
              <Quote className={cn("h-4 w-4", a.text)} aria-hidden="true" />
              <blockquote className="mt-2 text-sm leading-relaxed text-muted-foreground">"{quote}"</blockquote>
              <figcaption className="mt-3 flex items-center justify-between gap-3 text-xs">
                <span className="font-bold text-foreground">{name}</span>
                <span className="text-muted-foreground">{detail}</span>
              </figcaption>
              <div className="mt-2 flex gap-0.5" aria-label="5 out of 5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" aria-hidden="true" />
                ))}
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
