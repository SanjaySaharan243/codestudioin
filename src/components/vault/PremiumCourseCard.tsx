import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, ChevronDown, Map } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import CoursePoster from "./CoursePoster";
import { getPosterMeta } from "./coursePosterConfig";
import { Button } from "@/components/ui/button";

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
  /** Optional link to the public syllabus page. */
  syllabusHref?: string;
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
  syllabusHref,
  modules,
  progress,
  freeBadge,
  style,
}: Props) {
  const { icon, theme } = getPosterMeta(id, category);

  const [openMap, setOpenMap] = useState(false);
  const courseModules = modules ?? [];
  const hasMap = courseModules.length > 0;
  const description = courseModules.length ? `${courseModules.slice(0, 2).map(m => m.title).join(" · ")} — concepts, practice and interview preparation.` : `${stats.join(" · ")} for focused interview revision.`;

  return (
    <div style={style} className="[perspective:800px]">
      <div className={`vault-course-card poster-${theme.family}`} >
        {/* Poster */}
        <div className="vault-poster-wrap">
          <CoursePoster icon={icon} theme={theme} label={category} title={title} description={description} />
          {typeof progress === "number" && (
            <div className="absolute right-2 top-2 rounded-full bg-background/85 p-0.5 backdrop-blur">
              <ProgressRing value={progress} color={theme.ring} />
            </div>
          )}
        </div>

        <div className="vault-course-body">
        <div className="mb-3 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
          <h3 className="font-display text-base font-bold text-foreground transition-colors group-hover:text-primary">
            {title}
          </h3>
          <Badge variant="outline" className="vault-category-badge shrink-0 text-[10px]">
            {category}
          </Badge>
        </div>

        <p className="vault-course-description">{description}</p>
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
            <Button variant="ghost" size="sm"
              type="button"
              onClick={() => setOpenMap((v) => !v)}
              aria-expanded={openMap}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              <Map className="h-3.5 w-3.5" />
              {openMap ? "Hide module map" : "Preview module map"}
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${openMap ? "rotate-180" : ""}`} />
            </Button>
            {openMap && (
              <div className="mt-3 animate-fade-in">
                <div className="relative overflow-x-auto pb-2">
                  <div className="flex min-w-max items-center gap-0">
                    {courseModules.map((m, i) => (
                      <div key={i} className="flex items-center">
                        <div className="group/node relative flex flex-col items-center">
                          <div
                            className="vault-module-node flex h-8 w-8 items-center justify-center rounded-full border-2 text-[11px] font-bold"
                            tabIndex={0}
                          >
                            {i + 1}
                          </div>
                          <div className="pointer-events-none absolute bottom-full z-20 mb-2 w-40 rounded-lg border border-border bg-popover p-2 text-center text-[11px] leading-snug text-popover-foreground opacity-0 shadow-lg transition-opacity group-hover/node:opacity-100 group-focus-within/node:opacity-100">
                            <span className="block font-semibold">{m.title}</span>
                            <span className="text-muted-foreground">{m.topicCount} topics</span>
                          </div>
                        </div>
                        {i < courseModules.length - 1 && (
                          <div className="vault-module-line h-0.5 w-6 sm:w-8" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {courseModules.length} modules ·{" "}
                  {courseModules.reduce((a, m) => a + m.topicCount, 0)} topics
                </p>
              </div>
            )}
          </div>
        )}

        <div className={`mt-auto grid gap-2 ${syllabusHref ? "grid-cols-2" : "grid-cols-1"}`}>
          {syllabusHref && (
            <Link
              to={syllabusHref}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-primary/40 bg-primary/10 py-2.5 text-sm font-semibold text-primary transition-all duration-300 hover:bg-primary/20"
            >
              View Syllabus
            </Link>
          )}
          <Link
            to={href}
            className="group/btn flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-secondary/80 py-2.5 text-sm font-semibold text-foreground transition-all duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            <BookOpen className="h-4 w-4" />
            {ctaLabel}
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1" />
          </Link>
        </div>
        </div>
      </div>
    </div>
  );
}
