import { Flame, Target, TrendingUp, CheckCircle2, Circle } from "lucide-react";

/**
 * Product-style "placement progress" dashboard visual used in the homepage hero.
 * Purely presentational — illustrates what a student sees inside CodeStudio.
 */

const rings = [
  { label: "DSA", value: 72, color: "hsl(var(--primary))" },
  { label: "Core CS", value: 58, color: "hsl(var(--accent-ocean))" },
  { label: "Aptitude", value: 41, color: "hsl(var(--accent-green))" },
];

const week = [
  { day: "Mon", task: "Arrays — sliding window", done: true },
  { day: "Tue", task: "DBMS — normalization", done: true },
  { day: "Wed", task: "Graphs — BFS / DFS", done: true },
  { day: "Thu", task: "Mock interview (AI)", done: false },
  { day: "Fri", task: "OS — deadlocks quiz", done: false },
];

const Ring = ({ value, color, label }: { value: number; color: string; label: string }) => {
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative h-16 w-16">
        <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90">
          <circle cx="32" cy="32" r={r} fill="none" stroke="hsl(var(--border))" strokeWidth="6" />
          <circle
            cx="32"
            cy="32"
            r={r}
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={c - (c * value) / 100}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-foreground">
          {value}%
        </span>
      </div>
      <span className="text-[11px] font-medium text-muted-foreground">{label}</span>
    </div>
  );
};

export const HeroDashboard = () => {
  return (
    <div className="w-full max-w-lg [perspective:1200px]">
      <div className="glass-panel overflow-hidden rounded-[26px] shadow-2xl lg:rotate-[1deg] lg:transition-transform lg:duration-500 lg:hover:rotate-0 lg:hover:scale-[1.02]">
        {/* Window chrome */}
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-destructive" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-accent-green" />
          <span className="ml-2 text-xs font-medium text-muted-foreground">
            Placement Readiness
          </span>
          <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
            <TrendingUp className="h-3 w-3" /> +12% this week
          </span>
        </div>

        <div className="p-5">
          {/* Score */}
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium text-muted-foreground">Readiness score</p>
              <p className="cs-h2 text-foreground">64<span className="text-lg text-muted-foreground">/100</span></p>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1 rounded-lg bg-secondary px-2.5 py-1.5 font-semibold text-foreground">
                <Flame className="h-3.5 w-3.5 text-amber-500" /> 18-day streak
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg bg-secondary px-2.5 py-1.5 font-semibold text-foreground">
                <Target className="h-3.5 w-3.5 text-primary" /> 214 solved
              </span>
            </div>
          </div>

          {/* Skill rings */}
          <div className="mb-5 flex items-center justify-between rounded-xl border border-border bg-secondary/40 px-4 py-4">
            {rings.map((r) => (
              <Ring key={r.label} {...r} />
            ))}
          </div>

          {/* Weekly plan */}
          <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            This week's plan
          </p>
          <ul className="space-y-1.5">
            {week.map((w) => (
              <li
                key={w.day}
                className="flex items-center gap-2.5 rounded-lg border border-border bg-card px-3 py-2"
              >
                {w.done ? (
                  <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-emerald-500" />
                ) : (
                  <Circle className="h-4 w-4 flex-shrink-0 text-muted-foreground/50" />
                )}
                <span className="w-8 flex-shrink-0 text-[11px] font-semibold text-muted-foreground">
                  {w.day}
                </span>
                <span
                  className={`truncate text-sm ${
                    w.done ? "text-muted-foreground line-through" : "text-foreground"
                  }`}
                >
                  {w.task}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-3 text-center text-xs text-muted-foreground">
        Live preview of your CodeStudio dashboard
      </p>
    </div>
  );
};

export default HeroDashboard;
