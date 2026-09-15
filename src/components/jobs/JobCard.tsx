import { useState } from "react";
import { Link } from "react-router-dom";
import { Bookmark, BookmarkCheck, BadgeCheck, MapPin, Briefcase, CalendarClock, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import {
  type JobRow,
  jobPath,
  jobLocationLabel,
  compensationLabel,
  relativeDate,
  deadlineState,
  sourceBadge,
  jobLogoUrl,
} from "@/lib/jobs";

const TONE: Record<string, string> = {
  open: "bg-emerald-500/10 text-emerald-600 border-emerald-500/30",
  soon: "bg-amber-500/10 text-amber-600 border-amber-500/30",
  expired: "bg-muted text-muted-foreground border-border",
  review: "bg-sky-500/10 text-sky-600 border-sky-500/30",
};

export function JobCardSkeleton() {
  return (
    <div className="cs-card p-5">
      <div className="flex gap-4">
        <Skeleton className="h-12 w-12 rounded-xl" />
        <div className="flex-1 space-y-3">
          <Skeleton className="h-5 w-2/3" />
          <Skeleton className="h-4 w-1/3" />
          <div className="flex gap-2">
            <Skeleton className="h-6 w-24 rounded-full" />
            <Skeleton className="h-6 w-20 rounded-full" />
            <Skeleton className="h-6 w-28 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function JobCard({
  job,
  saved,
  onToggleSave,
}: {
  job: JobRow;
  saved?: boolean;
  onToggleSave?: (job: JobRow) => void;
}) {
  const deadline = deadlineState(job);
  const source = sourceBadge(job);
  const logo = jobLogoUrl(job);
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <article className="cs-card group p-5 transition-shadow hover:shadow-lg">
      <div className="flex items-start gap-4">
        {logo && !logoFailed ? (
          <img
            src={logo}
            alt={`${job.company_name || "Company"} logo`}
            width={48}
            height={48}
            loading="lazy"
            decoding="async"
            onError={() => setLogoFailed(true)}
            className="h-12 w-12 rounded-xl border border-border bg-card object-contain p-1"
          />
        ) : (
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-muted text-sm font-semibold">
            {(job.company_name || "?").slice(0, 2).toUpperCase()}
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="truncate text-base font-semibold sm:text-lg">
                <Link to={jobPath(job)} className="hover:text-primary">
                  {job.job_title}
                </Link>
              </h3>
              <p className="truncate text-sm text-muted-foreground">
                {job.company_name || "Company not disclosed"}
              </p>
            </div>
            {onToggleSave && (
              <Button
                variant="ghost"
                size="icon"
                aria-label={saved ? "Remove from saved jobs" : "Save this job"}
                aria-pressed={!!saved}
                onClick={() => onToggleSave(job)}
              >
                {saved ? (
                  <BookmarkCheck className="h-5 w-5 text-primary" />
                ) : (
                  <Bookmark className="h-5 w-5 text-muted-foreground" />
                )}
              </Button>
            )}
          </div>

          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            <Badge variant="outline" className={cn("gap-1", TONE[deadline.tone])}>
              <CalendarClock className="h-3 w-3" /> {deadline.label}
            </Badge>
            {job.employment_type && (
              <Badge variant="outline" className="gap-1">
                <Briefcase className="h-3 w-3" /> {job.employment_type}
              </Badge>
            )}
            {job.work_mode && <Badge variant="outline">{job.work_mode}</Badge>}
            <Badge variant="outline" className="gap-1">
              <MapPin className="h-3 w-3" /> {jobLocationLabel(job)}
            </Badge>
            {!!job.eligible_batches?.length && (
              <Badge variant="outline" className="gap-1">
                <GraduationCap className="h-3 w-3" /> Batch {job.eligible_batches.join(", ")}
              </Badge>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <span className="font-medium text-foreground">{compensationLabel(job)}</span>
            <span>{relativeDate(job.date_posted_original || job.posted_date || job.published_at)}</span>
            <span className="inline-flex items-center gap-1">
              {source.verified && <BadgeCheck className="h-3.5 w-3.5 text-emerald-500" />}
              {source.label}
            </span>
          </div>

          {!!job.required_skills?.length && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {job.required_skills.slice(0, 6).map((s) => (
                <span key={s} className="rounded-full border border-border px-2 py-0.5 text-[11px] text-muted-foreground">
                  {s}
                </span>
              ))}
            </div>
          )}

          <div className="mt-4">
            <Link
              to={jobPath(job)}
              className="text-sm font-semibold text-primary hover:underline"
            >
              View {job.job_title} details at {job.company_name || "this company"} →
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
