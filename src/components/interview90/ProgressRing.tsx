import { cn } from "@/lib/utils";

/** Accessible circular progress indicator. */
export function ProgressRing({
  value,
  total,
  size = 132,
  label,
  className,
}: {
  value: number;
  total: number;
  size?: number;
  label?: string;
  className?: string;
}) {
  const pct = total > 0 ? Math.round((value / total) * 100) : 0;
  const stroke = size >= 110 ? 10 : 7;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;

  return (
    <div
      className={cn("relative shrink-0", className)}
      style={{ width: size, height: size }}
      role="img"
      aria-label={`${label ?? "Progress"}: ${value} of ${total} completed, ${pct} percent`}
    >
      <svg viewBox={`0 0 ${size} ${size}`} className="h-full w-full -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className="stroke-border" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct / 100)}
          className="stroke-primary"
          style={{ transition: "stroke-dashoffset 500ms ease-out" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-2xl font-bold text-foreground">{pct}%</span>
        <span className="text-[11px] text-muted-foreground">
          {value} / {total}
        </span>
      </div>
    </div>
  );
}

export default ProgressRing;
