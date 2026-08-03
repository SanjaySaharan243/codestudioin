import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Loader2, RefreshCw, Target, Briefcase, ShieldAlert } from "lucide-react";
import { PaymentEventsPanel } from "@/components/admin/PaymentEventsPanel";
import { InterviewExperienceModeration } from "@/components/admin/InterviewExperienceModeration";

type LogRow = {
  function_name: string;
  started_at?: string | null;
  finished_at: string | null;
  completed_at?: string | null;
  status?: string | null;
  jobs_added?: number | null;
  success: boolean | null;
  result: any;
  error: string | null;
  error_message?: string | null;
};

type FnDef = { key: string; label: string; icon: any; resultText: (r: any) => string };

const FUNCTIONS: FnDef[] = [
  {
    key: "fetch-real-jobs",
    label: "Fetch Real Jobs (LinkedIn/Indeed/Internshala)",
    icon: Briefcase,
    resultText: (r) => {
      if (!r) return "";
      if (r.breakdown) return `${r.total_added ?? 0} new jobs — JSearch:${r.breakdown.jsearch ?? 0}, Adzuna:${r.breakdown.adzuna ?? 0}, Internshala:${r.breakdown.apify_internshala ?? 0}`;
      return `${r.added ?? r.total_added ?? 0} new jobs`;
    },
  },
  {
    key: "fetch-jobs",
    label: "Refresh Job Listings (legacy JSearch)",
    icon: Briefcase,
    resultText: (r) => (r ? `${r.added ?? 0} new jobs (of ${r.fetched ?? 0} fetched)` : ""),
  },
  {
    key: "daily-challenge",
    label: "Fetch Daily Challenge",
    icon: Target,
    resultText: (r) => (r ? `${r.title ?? ""} — ${r.difficulty ?? ""}` : ""),
  },
];

export default function Admin() {
  const { user, loading } = useAuth();
  const [logs, setLogs] = useState<Record<string, LogRow | null>>({});
  const [recentJobLogs, setRecentJobLogs] = useState<LogRow[]>([]);
  const [busy, setBusy] = useState<Record<string, boolean>>({});
  const [jobStats, setJobStats] = useState<{ total: number; active: number; last24h: number; clicks: number; topCompany: string | null; lastFetch: string | null } | null>(null);

  const isAdmin = user?.email === "sanjaysaharan243@gmail.com";

  const loadLogs = async () => {
    const { data } = await supabase
      .from("automation_logs")
      .select("function_name, started_at, finished_at, completed_at, status, jobs_added, success, result, error, error_message")
      .order("started_at", { ascending: false })
      .limit(50);
    const latest: Record<string, LogRow | null> = {};
    for (const f of FUNCTIONS) latest[f.key] = null;
    for (const row of data || []) {
      if (!latest[row.function_name]) latest[row.function_name] = row as LogRow;
    }
    setLogs(latest);
    setRecentJobLogs(((data || []) as LogRow[]).filter((row) => row.function_name === "fetch-real-jobs").slice(0, 8));
  };

  const loadJobStats = async () => {
    const dayAgo = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
    const weekAgo = new Date(Date.now() - 7 * 24 * 3600 * 1000).toISOString();
    const [total, active, last24h, clicks, topClicks, lastFetch] = await Promise.all([
      supabase.from("jobs").select("id", { count: "exact", head: true }),
      supabase.from("jobs").select("id", { count: "exact", head: true }).eq("is_active", true),
      supabase.from("jobs").select("id", { count: "exact", head: true }).gte("created_at", dayAgo),
      supabase.from("job_clicks").select("id", { count: "exact", head: true }),
      supabase.from("job_clicks").select("job_id, jobs(company_name)").gte("clicked_at", weekAgo).limit(500),
      supabase.from("automation_logs").select("completed_at,finished_at,started_at").eq("function_name", "fetch-real-jobs").order("started_at", { ascending: false }).limit(1).maybeSingle(),
    ]);
    // top clicked company
    const tally: Record<string, number> = {};
    for (const row of (topClicks.data as any[]) || []) {
      const c = row?.jobs?.company_name;
      if (c) tally[c] = (tally[c] || 0) + 1;
    }
    const top = Object.entries(tally).sort((a, b) => b[1] - a[1])[0];
    setJobStats({
      total: total.count || 0,
      active: active.count || 0,
      last24h: last24h.count || 0,
      clicks: clicks.count || 0,
      topCompany: top ? `${top[0]} (${top[1]})` : null,
      lastFetch: lastFetch.data?.completed_at || lastFetch.data?.finished_at || lastFetch.data?.started_at || null,
    });
  };

  useEffect(() => {
    if (isAdmin) { loadLogs(); loadJobStats(); }
  }, [isAdmin]);

  if (loading) return null;
  if (!user) return <Navigate to="/auth" replace />;
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-2xl mx-auto pt-40 px-4 text-center">
          <ShieldAlert className="w-16 h-16 mx-auto text-destructive mb-4" />
          <h1 className="text-3xl font-bold mb-2">Access Denied</h1>
          <p className="text-muted-foreground">This page is restricted to administrators.</p>
        </div>
      </div>
    );
  }

  const run = async (fn: string) => {
    setBusy((b) => ({ ...b, [fn]: true }));
    try {
      const { data, error } = await supabase.functions.invoke(fn);
      if (error) throw error;
      const msg =
        fn === "fetch-real-jobs"
          ? `✅ Added ${data?.total_added ?? 0} new jobs (JSearch:${data?.breakdown?.jsearch ?? 0}, Adzuna:${data?.breakdown?.adzuna ?? 0}, Internshala:${data?.breakdown?.apify_internshala ?? 0})`
          : fn === "fetch-jobs"
            ? `${data?.added ?? 0} new jobs added`
            : fn === "daily-challenge"
              ? `Loaded: ${data?.title ?? "—"}`
              : "Done";
      toast.success(msg);
      await loadLogs();
      if (fn === "fetch-real-jobs" || fn === "fetch-jobs") await loadJobStats();
    } catch (e: any) {
      toast.error(e?.message || "Function failed");
    } finally {
      setBusy((b) => ({ ...b, [fn]: false }));
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-5xl mx-auto pt-32 pb-16 px-4">
        <h1 className="text-4xl font-display font-bold mb-2">CodeStudio Control Panel</h1>
        <p className="text-muted-foreground mb-10">
          Manually trigger content automations. Cron jobs also run on schedule.
        </p>

        <PaymentEventsPanel />

        <div className="mb-8">
          <InterviewExperienceModeration />
        </div>

        {jobStats && (
          <Card className="p-6 mb-8">
            <h2 className="text-lg font-semibold mb-3">Job Board Stats</h2>
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4 text-sm">
              <div><div className="text-2xl font-bold text-foreground">{jobStats.total}</div><div className="text-muted-foreground">Total in DB</div></div>
              <div><div className="text-2xl font-bold text-green-500">{jobStats.active}</div><div className="text-muted-foreground">Active</div></div>
              <div><div className="text-2xl font-bold text-blue-500">{jobStats.last24h}</div><div className="text-muted-foreground">Added 24h</div></div>
              <div><div className="text-2xl font-bold text-purple-500">{jobStats.clicks}</div><div className="text-muted-foreground">Apply clicks</div></div>
              <div><div className="text-sm font-semibold text-foreground truncate" title={jobStats.topCompany || ""}>{jobStats.topCompany || "—"}</div><div className="text-muted-foreground">Top clicked (7d)</div></div>
              <div><div className="text-sm font-semibold text-foreground">{jobStats.lastFetch ? new Date(jobStats.lastFetch).toLocaleString() : "—"}</div><div className="text-muted-foreground">Last fetch time</div></div>
            </div>
            <div className="mt-4">
              <Button asChild variant="outline" size="sm">
                <Link to="/admin/job-debug">Open job diagnostics</Link>
              </Button>
            </div>
          </Card>
        )}

        <Card className="p-6 mb-8">
          <div className="flex items-center justify-between gap-4 mb-4">
            <h2 className="text-lg font-semibold">Recent Real Job Fetch Runs</h2>
            <Button asChild variant="outline" size="sm"><Link to="/admin/job-debug">Debug</Link></Button>
          </div>
          <div className="space-y-3">
            {recentJobLogs.length === 0 ? (
              <p className="text-sm text-muted-foreground">No fetch-real-jobs runs recorded yet.</p>
            ) : recentJobLogs.map((log, index) => {
              const status = log.status || (log.success ? "success" : log.success === false ? "error" : "running");
              const providers = log.result?.providers || [];
              return (
                <div key={`${log.started_at}-${index}`} className="rounded-lg border border-border p-3 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-medium">{log.started_at ? new Date(log.started_at).toLocaleString() : "—"}</div>
                    <div className={status === "success" ? "text-green-500 font-semibold" : status === "error" ? "text-destructive font-semibold" : "text-blue-500 font-semibold"}>{status}</div>
                  </div>
                  <div className="mt-1 text-muted-foreground">Jobs added: <span className="text-foreground font-semibold">{log.jobs_added ?? log.result?.total_added ?? 0}</span></div>
                  {providers.length > 0 && (
                    <div className="mt-2 grid gap-2 md:grid-cols-3">
                      {providers.map((provider: any) => (
                        <div key={provider.provider} className="rounded bg-muted/40 p-2">
                          <div className="font-medium text-foreground">{provider.provider}</div>
                          <div className="text-muted-foreground">received {provider.received ?? 0} · inserted {provider.inserted ?? 0}</div>
                          {provider.errors?.[0] && <div className="text-destructive truncate" title={provider.errors.join("\n")}>{provider.errors[0]}</div>}
                        </div>
                      ))}
                    </div>
                  )}
                  {(log.error || log.error_message) && <div className="mt-2 text-destructive whitespace-pre-wrap">{log.error || log.error_message}</div>}
                </div>
              );
            })}
          </div>
        </Card>

        <h2 className="text-2xl font-semibold mb-4">Content Automation</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {FUNCTIONS.map((f) => {
            const log = logs[f.key];
            const Icon = f.icon;
            return (
              <Card key={f.key} className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Icon className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold text-lg">{f.label}</h3>
                </div>
                <div className="text-sm text-muted-foreground mb-4 min-h-[40px]">
                  {log ? (
                    <>
                      <div>
                        Last run:{" "}
                        {log.finished_at
                          ? new Date(log.finished_at).toLocaleString()
                          : "—"}
                      </div>
                      {log.success === false ? (
                        <div className="text-destructive">Error: {log.error}</div>
                      ) : (
                        <div>{f.resultText(log.result)}</div>
                      )}
                    </>
                  ) : (
                    <div>Never run</div>
                  )}
                </div>
                <Button onClick={() => run(f.key)} disabled={!!busy[f.key]} className="w-full">
                  {busy[f.key] ? (
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  ) : (
                    <RefreshCw className="w-4 h-4 mr-2" />
                  )}
                  Run now
                </Button>
              </Card>
            );
          })}
        </div>
      </main>
      <Footer />
    </div>
  );
}
