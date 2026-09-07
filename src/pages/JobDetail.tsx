import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import {
  PUBLIC_JOB_COLUMNS,
  type JobRow,
  jobLocationLabel,
  compensationLabel,
  relativeDate,
  formatDate,
  deadlineState,
  jobLogoUrl,
  jobPostingLd,
  JOBS_DISCLAIMER,
} from "@/lib/jobs";
import { ArrowLeft, ExternalLink, MapPin, Briefcase, CalendarClock, Loader2 } from "lucide-react";

export default function JobDetail() {
  const { slug } = useParams<{ company: string; slug: string }>();
  const [job, setJob] = useState<JobRow | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const { data } = await supabase
        .from("jobs")
        .select(PUBLIC_JOB_COLUMNS)
        .eq("slug", slug || "")
        .maybeSingle();
      if (!cancelled) {
        setJob((data as unknown as JobRow) || null);
        setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-40 text-center text-muted-foreground">
          <Loader2 className="mx-auto mb-3 h-6 w-6 animate-spin" />
          Loading opportunity…
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="mx-auto max-w-2xl px-4 pt-40 pb-20 text-center">
          <h1 className="text-3xl font-bold">This opening is no longer listed</h1>
          <p className="mt-3 text-muted-foreground">It may have been filled or removed by the employer.</p>
          <Button asChild className="mt-6">
            <Link to="/hiring-opportunities">Browse open opportunities</Link>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  const ld = jobPostingLd(job);
  const deadline = deadlineState(job);
  const logo = jobLogoUrl(job);
  const applyUrl = job.official_apply_url || job.apply_url || job.source_url;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />}

      <main className="mx-auto max-w-4xl px-4 pt-28 pb-20 sm:px-6">
        <Link to="/hiring-opportunities" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
          <ArrowLeft className="h-4 w-4" /> All opportunities
        </Link>

        <header className="cs-card mt-6 p-6">
          <div className="flex items-start gap-4">
            {logo ? (
              <img src={logo} alt={`${job.company_name || "Company"} logo`} width={56} height={56} className="h-14 w-14 rounded-xl border border-border bg-card object-contain p-1" />
            ) : (
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-border bg-muted font-semibold">
                {(job.company_name || "?").slice(0, 2).toUpperCase()}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <h1 className="text-2xl font-bold sm:text-3xl">{job.job_title}</h1>
              <p className="mt-1 text-muted-foreground">{job.company_name || "Company not disclosed"}</p>
              <div className="mt-3 flex flex-wrap gap-2 text-sm">
                <Badge variant="outline"><MapPin className="mr-1 h-3 w-3" />{jobLocationLabel(job)}</Badge>
                <Badge variant="outline"><Briefcase className="mr-1 h-3 w-3" />{job.employment_type || "Full-time"}</Badge>
                <Badge variant="outline">{compensationLabel(job)}</Badge>
                <Badge variant="outline"><CalendarClock className="mr-1 h-3 w-3" />{deadline.label}</Badge>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                Posted {relativeDate(job.published_at || job.posted_date)}
                {job.valid_through ? ` · Apply before ${formatDate(job.valid_through)}` : ""}
              </p>
            </div>
          </div>

          {applyUrl && (
            <Button asChild className="mt-6 w-full sm:w-auto">
              <a href={applyUrl} target="_blank" rel="noopener noreferrer nofollow">
                Apply on official site <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          )}
        </header>

        {job.description && (
          <section className="cs-card mt-6 p-6">
            <h2 className="text-lg font-semibold">Role overview</h2>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">{job.description}</p>
          </section>
        )}

        {(job.required_skills?.length || job.skills?.length) && (
          <section className="cs-card mt-6 p-6">
            <h2 className="text-lg font-semibold">Skills mentioned</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {Array.from(new Set([...(job.required_skills || []), ...(job.skills || [])])).map((skill) => (
                <Badge key={skill} variant="secondary">{skill}</Badge>
              ))}
            </div>
          </section>
        )}

        <p className="mt-8 text-xs text-muted-foreground">{JOBS_DISCLAIMER}</p>
      </main>
      <Footer />
    </div>
  );
}
