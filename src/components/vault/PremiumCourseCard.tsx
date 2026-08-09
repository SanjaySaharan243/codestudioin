import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, ChevronDown, Map } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import CoursePoster from "./CoursePoster";
import { getPosterMeta } from "./coursePosterConfig";
import { useCardTilt } from "./useCardTilt";

export interface CourseCardModule {
  title: string;
  topicCount: number;
}

interface Props {
  id: string;
  title: string;
  category: string;
  stats: string[];
  href: string;
  ctaLabel: string;
  modules?: CourseCardModule[];
  /** 0-100. Shown only when provided (dashboard/member view). */
  progress?: number;
  freeBadge?: boolean;
  style?: React.CSSProperties;
}

const ProgressRing = ({ value, color }: { value: number; color: string }) => {
  const r = 15;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative h-10 w-10 shrink-0" title={`${value}% complete`}>
      <svg viewBox="0 0 36 36" className="h-10 w-10 -rotate-90">
        <circle cx="18" cy="18" r={r} fill="none" stroke="currentColor" strokeWidth="2.5" className="text-border" />
        <circle
          cx="18"
          cy="18"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - Math.min(100, Math.max(0, value)) / 100)}
          style={{ transition: "stroke-dashoffset 400ms ease-out" }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-foreground">
        {Math.round(value)}%
      </span>
    </div>
  );
};

export default function PremiumCourseCard({
  id,
  title,
  category,
  stats,
  href,
  ctaLabel,
  modules,
  progress,
  freeBadge,
  style,
}: Props) {
  const { icon, theme } = getPosterMeta(id, category);
  const { ref } = useCardTilt(7);
  const [openMap, setOpenMap] = useState(false);
  const hasMap = !!modules && modules.length > 0;

  return (
    <div style={style} className="[perspective:800px]">
      <div
        ref={ref}
        className={`group relative flex h-full flex-col rounded-2xl border border-t-4 ${theme.borderTop} border-border/50 bg-card/80 p-5 backdrop-blur-xl transition-[transform,box-shadow,border-color] duration-200 ease-out will-change-transform hover:shadow-2xl ${theme.glow} motion-reduce:!rotate-0 motion-reduce:hover:opacity-95`}
        style={{
          transform:
            "rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg)) translateY(var(--card-lift, 0px))",
          transformStyle: "preserve-3d",
        }}
        onMouseEnter={(e) => e.currentTarget.style.setProperty("--card-lift", "-4px")}
        onMouseLeave={(e) => e.currentTarget.style.setProperty("--card-lift", "0px")}
      >
        {/* Poster */}
        <div className="relative mb-4 transition-transform duration-200 ease-out group-hover:-translate-y-1 group-hover:[box-shadow:0_18px_35px_-18px_rgba(0,0,0,0.75)] motion-reduce:group-hover:translate-y-0 rounded-xl">
          <CoursePoster icon={icon} theme={theme} label={category} />
          {typeof progress === "number" && (
            <div className="absolute right-2 top-2 rounded-full bg-background/85 p-0.5 backdrop-blur">
              <ProgressRing value={progress} color={theme.ring} />
            </div>
          )}
        </div>

        <div className="mb-3 flex items-start justify-between gap-2">
          <h3 className="font-display text-base font-bold text-foreground transition-colors group-hover:text-primary">
            {title}
          </h3>
          <Badge variant="outline" className={`shrink-0 text-[10px] ${theme.badge}`}>
            {category}
          </Badge>
        </div>

        <div className="mb-4 flex flex-wrap gap-1.5">
          {stats.map((s) => (
            <span
              key={s}
              className="rounded-full border border-border bg-secondary/80 px-2 py-0.5 text-[11px] font-medium text-foreground"
            >
              {s}
            </span>
          ))}
          {freeBadge && (
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-500">
              Free
            </span>
          )}
        </div>

        {/* Module progress-map */}
        {hasMap && (
          <div className="mb-4">
            <button
              type="button"
              onClick={() => setOpenMap((v) => !v)}
              aria-expanded={openMap}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              <Map className="h-3.5 w-3.5" />
              {openMap ? "Hide module map" : "Preview module map"}
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${openMap ? "rotate-180" : ""}`} />
            </button>
            {openMap && (
              <div className="mt-3 animate-fade-in">
                <div className="relative overflow-x-auto pb-2">
                  <div className="flex min-w-max items-center gap-0">
                    {modules!.map((m, i) => (
                      <div key={i} className="flex items-center">
                        <div className="group/node relative flex flex-col items-center">
                          <div
                            className="flex h-8 w-8 items-center justify-center rounded-full border-2 text-[11px] font-bold text-foreground"
                            style={{ borderColor: theme.ring, background: `${theme.ring}22` }}
                            tabIndex={0}
                          >
                            {i + 1}
                          </div>
                          <div className="pointer-events-none absolute bottom-full z-20 mb-2 w-40 rounded-lg border border-border bg-popover p-2 text-center text-[11px] leading-snug text-popover-foreground opacity-0 shadow-lg transition-opacity group-hover/node:opacity-100 group-focus-within/node:opacity-100">
                            <span className="block font-semibold">{m.title}</span>
                            <span className="text-muted-foreground">{m.topicCount} topics</span>
                          </div>
                        </div>
                        {i < modules!.length - 1 && (
                          <div className="h-0.5 w-6 sm:w-8" style={{ background: `${theme.ring}66` }} />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {modules!.length} modules ·{" "}
                  {modules!.reduce((a, m) => a + m.topicCount, 0)} topics — hover a node for details.
                </p>
              </div>
            )}
          </div>
        )}

        <Link
          to={href}
          className="group/btn mt-auto flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-secondary/80 py-2.5 text-sm font-semibold text-foreground transition-all duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground"
        >
          <BookOpen className="h-4 w-4" />
          {ctaLabel}
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
