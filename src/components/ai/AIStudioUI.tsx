import { motion } from "framer-motion";
import { Check, FileText, Loader2, Sparkles, Upload, X, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useRef } from "react";

export type StudioAccent = "primary" | "emerald" | "violet" | "amber";

export const STUDIO_ACCENT: Record<StudioAccent, {
  grad: string; text: string; glow: string; border: string; chip: string; ring: string;
}> = {
  primary: {
    grad: "from-primary to-blue-600",
    text: "text-primary",
    glow: "bg-primary/20",
    border: "border-primary/40",
    chip: "bg-primary/10 border-primary/30 text-primary",
    ring: "ring-primary/20",
  },
  emerald: {
    grad: "from-emerald-500 to-teal-600",
    text: "text-emerald-600 dark:text-emerald-400",
    glow: "bg-emerald-500/20",
    border: "border-emerald-500/40",
    chip: "bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400",
    ring: "ring-emerald-500/20",
  },
  violet: {
    grad: "from-violet-500 to-fuchsia-600",
    text: "text-violet-600 dark:text-violet-400",
    glow: "bg-violet-500/20",
    border: "border-violet-500/40",
    chip: "bg-violet-500/10 border-violet-500/30 text-violet-600 dark:text-violet-400",
    ring: "ring-violet-500/20",
  },
  amber: {
    grad: "from-amber-500 to-orange-600",
    text: "text-amber-600 dark:text-amber-400",
    glow: "bg-amber-500/20",
    border: "border-amber-500/40",
    chip: "bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400",
    ring: "ring-amber-500/20",
  },
};

/* ---------------------------------------------------------------- Hero ---- */

export function AIStudioHero({
  eyebrow,
  title,
  highlight,
  subtitle,
  accent = "primary",
  chips = [],
  unlocked,
  children,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle: string;
  accent?: StudioAccent;
  chips?: { icon: LucideIcon; label: string }[];
  unlocked?: boolean;
  children?: React.ReactNode;
}) {
  const a = STUDIO_ACCENT[accent];
  return (
    <header className="relative overflow-hidden border-b border-border">
      <div className={cn("pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[420px] w-[620px] rounded-full blur-[130px]", a.glow)} />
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
      <div className="relative max-w-6xl mx-auto px-4 pt-24 pb-10 sm:pt-28 sm:pb-14">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
          <div className={cn("inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold", a.chip)}>
            <Sparkles className="h-3.5 w-3.5" /> {eyebrow}
            {unlocked && (
              <span className="ml-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                UNLOCKED
              </span>
            )}
          </div>
          <h1 className="mt-5 max-w-3xl font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl md:text-5xl">
            {title} {highlight && <span className="gradient-text">{highlight}</span>}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">{subtitle}</p>

          {chips.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {chips.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 px-3 py-1.5 text-xs font-medium text-foreground backdrop-blur"
                >
                  <Icon className={cn("h-3.5 w-3.5", a.text)} /> {label}
                </li>
              ))}
            </ul>
          )}
          {children && <div className="mt-7">{children}</div>}
        </motion.div>
      </div>
    </header>
  );
}

/* ---------------------------------------------------------------- Tabs ---- */

export function StudioTabs<T extends string>({
  tabs,
  value,
  onChange,
  accent = "primary",
}: {
  tabs: { id: T; label: string; icon?: LucideIcon }[];
  value: T;
  onChange: (id: T) => void;
  accent?: StudioAccent;
}) {
  const a = STUDIO_ACCENT[accent];
  return (
    <div role="tablist" aria-label="AI tools" className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-border bg-card/70 p-1.5 backdrop-blur">
      {tabs.map(({ id, label, icon: Icon }) => {
        const active = id === value;
        return (
          <button
            key={id}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(id)}
            className={cn(
              "inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all min-h-11",
              active
                ? cn("bg-gradient-to-r text-white shadow-lg", a.grad)
                : "text-muted-foreground hover:bg-secondary hover:text-foreground",
            )}
          >
            {Icon && <Icon className="h-4 w-4" />} {label}
          </button>
        );
      })}
    </div>
  );
}

/* --------------------------------------------------------------- Panel ---- */

export function StudioPanel({
  title,
  description,
  icon: Icon,
  accent = "primary",
  action,
  className,
  children,
}: {
  title?: string;
  description?: string;
  icon?: LucideIcon;
  accent?: StudioAccent;
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  const a = STUDIO_ACCENT[accent];
  return (
    <section className={cn("rounded-3xl border border-border bg-card/80 p-5 shadow-xl backdrop-blur sm:p-7", className)}>
      {(title || action) && (
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            {Icon && (
              <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md", a.grad)}>
                <Icon className="h-5 w-5" />
              </span>
            )}
            <div>
              {title && <h2 className="font-display text-lg font-bold text-foreground">{title}</h2>}
              {description && <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>}
            </div>
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

/* ------------------------------------------------------------ Dropzone ---- */

export function ResumeDropzone({
  file,
  onFile,
  accent = "primary",
  accept = ".pdf,.txt,.doc,.docx",
  hint = "PDF or TXT · text-based files only · max 5 MB",
}: {
  file: File | null;
  onFile: (f: File | null) => void;
  accent?: StudioAccent;
  accept?: string;
  hint?: string;
}) {
  const a = STUDIO_ACCENT[accent];
  const ref = useRef<HTMLInputElement>(null);

  return (
    <div>
      <input
        ref={ref}
        id="resume-file-input"
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => onFile(e.target.files?.[0] || null)}
      />
      {file ? (
        <div className={cn("flex items-center gap-3 rounded-2xl border-2 bg-secondary/40 p-4", a.border)}>
          <span className={cn("flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-white", a.grad)}>
            <FileText className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-foreground">{file.name}</p>
            <p className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(0)} KB · ready to analyze</p>
          </div>
          <Check className={cn("h-5 w-5", a.text)} />
          <button
            type="button"
            onClick={() => onFile(null)}
            aria-label="Remove uploaded resume"
            className="flex h-11 w-11 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => ref.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const dropped = e.dataTransfer.files?.[0];
            if (dropped) onFile(dropped);
          }}
          className={cn(
            "group flex w-full flex-col items-center rounded-2xl border-2 border-dashed border-border bg-secondary/20 p-8 text-center transition-colors hover:bg-secondary/40",
            "hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          )}
        >
          <span className={cn("mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition-transform group-hover:scale-110", a.grad)}>
            <Upload className="h-5 w-5" />
          </span>
          <span className="text-sm font-semibold text-foreground">Drop your resume here</span>
          <span className="mt-1 text-xs text-muted-foreground">or click to browse — {hint}</span>
        </button>
      )}
    </div>
  );
}

/* ------------------------------------------------------------- Running ---- */

export function StudioRunning({
  step,
  steps,
  accent = "primary",
  note,
}: {
  step: string;
  steps: string[];
  accent?: StudioAccent;
  note?: string;
}) {
  const a = STUDIO_ACCENT[accent];
  const index = Math.max(0, steps.indexOf(step));
  const pct = ((index + 1) / (steps.length || 1)) * 100;

  return (
    <div className="py-8 text-center">
      <div className={cn("mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-xl", a.grad)}>
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
      <p className="text-base font-semibold text-foreground">{step || "Working…"}</p>
      {note && <p className="mt-1 text-sm text-muted-foreground">{note}</p>}
      <div className="mx-auto mt-6 h-2 w-full max-w-sm overflow-hidden rounded-full bg-secondary">
        <motion.div
          className={cn("h-full rounded-full bg-gradient-to-r", a.grad)}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      </div>
      <ol className="mx-auto mt-5 max-w-sm space-y-2 text-left">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-2 text-xs">
            {i < index ? (
              <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
            ) : i === index ? (
              <Loader2 className={cn("h-3.5 w-3.5 shrink-0 animate-spin", a.text)} />
            ) : (
              <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-border" />
            )}
            <span className={i <= index ? "text-foreground" : "text-muted-foreground"}>{s}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------ How it works */

export function StudioSteps({
  items,
  accent = "primary",
}: {
  items: { title: string; description: string }[];
  accent?: StudioAccent;
}) {
  const a = STUDIO_ACCENT[accent];
  return (
    <ol className="grid gap-4 sm:grid-cols-3">
      {items.map((item, i) => (
        <motion.li
          key={item.title}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: i * 0.08 }}
          className="relative rounded-2xl border border-border bg-card/70 p-5"
        >
          <span className={cn("mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br font-display font-bold text-white", a.grad)}>
            {i + 1}
          </span>
          <h3 className="font-semibold text-foreground">{item.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
        </motion.li>
      ))}
    </ol>
  );
}

/* --------------------------------------------------------- Value bullets --- */

export function StudioValueGrid({
  items,
  accent = "primary",
}: {
  items: { icon: LucideIcon; title: string; description: string }[];
  accent?: StudioAccent;
}) {
  const a = STUDIO_ACCENT[accent];
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(({ icon: Icon, title, description }, i) => (
        <motion.div
          key={title}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: i * 0.06 }}
          className="rounded-2xl border border-border bg-card/70 p-5 transition-transform hover:-translate-y-1"
        >
          <Icon className={cn("mb-3 h-5 w-5", a.text)} />
          <h3 className="text-sm font-bold text-foreground">{title}</h3>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{description}</p>
        </motion.div>
      ))}
    </div>
  );
}
