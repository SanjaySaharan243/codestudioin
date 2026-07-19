import { useCallback, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, RefreshCw, ShieldAlert } from "lucide-react";
import { toast } from "sonner";

type CountRow = { label: string; count: number };
type DebugState = {
  loading: boolean;
  invoking: boolean;
  latestLog: any | null;
  totals: { total: number; active: number; inactive: number; insertedToday: number };
  bySource: CountRow[];
  byCity: CountRow[];
  byType: CountRow[];
};

const initialState: DebugState = {
  loading: true,
  invoking: false,
  latestLog: null,
  totals: { total: 0, active: 0, inactive: 0, insertedToday: 0 },
  bySource: [],
  byCity: [],
  byType: [],
};

function statusText(log: any | null) {
  if (!log) return "No execution yet";
  if (log.status) return log.status;
  if (log.success === true) return "success";
  if (log.success === false) return "error";
  return "running";
}

function countBy(rows: any[], key: string): CountRow[] {
  const tally: Record<string, number> = {};
  rows.forEach((row) => {
    const label = row[key] || "Unknown";
    tally[label] = (tally[label] || 0) + 1;
  });
  return Object.entries(tally).map(([label, count]) => ({ label, count })).sort((a, b) => b.count - a.count);
}

export default function AdminJobDebug() {
  const { user, loading } = useAuth();
  const [state, setState] = useState<DebugState>(initialState);
  const isAdmin = user?.email === "sanjaysaharan243@gmail.com";

  const load = useCallback(async () => {
    setState((prev) => ({ ...prev, loading: true }));
    const midnight = new Date();
    midnight.setHours(0, 0, 0, 0);

    const [total, active, inactive, insertedToday, latestLog, activeRows] = await Promise.all([
      supabase.from("jobs").select("id", { count: "exact", head: true }),
      supabase.from("jobs").select("id", { count: "exact", head: true }).eq("is_active", true),
      supabase.from("jobs").select("id", { count: "exact", head: true }).eq("is_active", false),
      supabase.from("jobs").select("id", { count: "exact", head: true }).gte("created_at", midnight.toISOString()),
      supabase.from("automation_logs").select("*").eq("function_name", "fetch-real-jobs").order("started_at", { ascending: false }).limit(1).maybeSingle(),
      supabase.from("jobs").select("source,city,company_type").eq("is_active", true).limit(2000),
    ]);

    const rows = activeRows.data || [];
    setState((prev) => ({
      ...prev,
      loading: false,
      latestLog: latestLog.data,
      totals: {
        total: total.count || 0,
        active: active.count || 0,
        inactive: inactive.count || 0,
        insertedToday: insertedToday.count || 0,
      },
      bySource: countBy(rows, "source"),
      byCity: countBy(rows, "city").slice(0, 20),
      byType: countBy(rows, "company_type"),
    }));
  }, []);

  useEffect(() => { if (isAdmin) load(); }, [isAdmin, load]);

  const invoke = async () => {
    setState((prev) => ({ ...prev, invoking: true }));
    try {
      const { data, error } = await supabase.functions.invoke("fetch-real-jobs");
      if (error) throw error;
      toast.success(`Fetch completed: ${data?.total_added ?? 0} jobs added`);
      await load();
    } catch (e: any) {
      toast.error(e?.message || "Fetch failed");
      await load();
    } finally {
      setState((prev) => ({ ...prev, invoking: false }));
    }
  };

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

  const log = state.latestLog;
  const providers = log?.result?.providers || [];
  const missingSecrets = providers.flatMap((provider: any) => (provider.errors || []).filter((error: string) => error.toLowerCase().includes("missing")));
  const latestErrors = providers.flatMap((provider: any) => (provider.errors || []).map((error: string) => `${provider.provider}: ${error}`));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-6xl mx-auto pt-32 pb-16 px-4">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-display font-bold mb-2">Job Pipeline Diagnostics</h1>
            <p className="text-muted-foreground">Audit fetch-real-jobs, database health, provider availability, and active job inventory.</p>
          </div>
          <Button onClick={invoke} disabled={state.invoking}>
            {state.invoking ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <RefreshCw className="w-4 h-4 mr-2" />}
            Run fetch now
          </Button>
        </div>

        {state.loading ? (
          <Card className="p-8 text-center text-muted-foreground"><Loader2 className="w-5 h-5 mx-auto mb-2 animate-spin" />Loading diagnostics...</Card>
        ) : (
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-4">
              <Card className="p-4"><div className="text-2xl font-bold">{statusText(log)}</div><div className="text-sm text-muted-foreground">Edge Function status</div></Card>
              <Card className="p-4"><div className="text-2xl font-bold">{state.totals.total}</div><div className="text-sm text-muted-foreground">Total jobs</div></Card>
              <Card className="p-4"><div className="text-2xl font-bold text-green-500">{state.totals.active}</div><div className="text-sm text-muted-foreground">Active jobs</div></Card>
              <Card className="p-4"><div className="text-2xl font-bold text-blue-500">{state.totals.insertedToday}</div><div className="text-sm text-muted-foreground">Rows inserted today</div></Card>
            </div>

            <Card className="p-5">
              <h2 className="font-semibold mb-3">Latest automation log</h2>
              <div className="grid gap-3 md:grid-cols-3 text-sm">
                <div><span className="text-muted-foreground">Last execution:</span><br />{log?.started_at ? new Date(log.started_at).toLocaleString() : "—"}</div>
                <div><span className="text-muted-foreground">Last successful fetch:</span><br />{log?.success ? new Date(log.completed_at || log.finished_at).toLocaleString() : "—"}</div>
                <div><span className="text-muted-foreground">Jobs added:</span><br />{log?.jobs_added ?? log?.result?.total_added ?? 0}</div>
              </div>
              {log?.error_message && <pre className="mt-4 whitespace-pre-wrap rounded bg-destructive/10 p-3 text-sm text-destructive">{log.error_message}</pre>}
            </Card>

            <div className="grid gap-4 md:grid-cols-3">
              {providers.map((provider: any) => (
                <Card key={provider.provider} className="p-4">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="font-semibold">{provider.provider}</h3>
                    <span className={provider.status === "success" ? "text-green-500 text-sm" : provider.status === "skipped" ? "text-yellow-500 text-sm" : "text-destructive text-sm"}>{provider.status}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">HTTP: {provider.http_statuses?.join(", ") || "—"}</div>
                  <div className="text-sm text-muted-foreground">Received: {provider.received ?? 0}</div>
                  <div className="text-sm text-muted-foreground">Inserted: {provider.inserted ?? 0}</div>
                  <div className="text-sm text-muted-foreground">Duplicates: {provider.duplicates ?? 0}</div>
                  {provider.errors?.length > 0 && <div className="mt-2 text-xs text-destructive whitespace-pre-wrap">{provider.errors.join("\n")}</div>}
                </Card>
              ))}
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <Breakdown title="Jobs by source" rows={state.bySource} />
              <Breakdown title="Jobs by city" rows={state.byCity} />
              <Breakdown title="Jobs by company type" rows={state.byType} />
            </div>

            <Card className="p-5">
              <h2 className="font-semibold mb-3">Health summary</h2>
              <div className="grid gap-2 text-sm md:grid-cols-2">
                <div>Database health: {state.totals.total >= 0 ? "PASS" : "FAIL"}</div>
                <div>Inactive jobs: {state.totals.inactive}</div>
                <div>API availability: {providers.length ? providers.map((p: any) => `${p.provider}:${p.status}`).join(" · ") : "No run yet"}</div>
                <div>Missing secrets: {missingSecrets.length ? missingSecrets.join("; ") : "None reported by latest run"}</div>
              </div>
              {latestErrors.length > 0 && <pre className="mt-4 whitespace-pre-wrap rounded bg-muted p-3 text-xs text-muted-foreground">{latestErrors.join("\n")}</pre>}
            </Card>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

function Breakdown({ title, rows }: { title: string; rows: CountRow[] }) {
  const max = Math.max(1, ...rows.map((row) => row.count));
  return (
    <Card className="p-5">
      <h2 className="font-semibold mb-3">{title}</h2>
      <div className="space-y-2">
        {rows.length === 0 ? <div className="text-sm text-muted-foreground">No data</div> : rows.map((row) => (
          <div key={row.label}>
            <div className="flex justify-between text-sm"><span>{row.label}</span><span className="text-muted-foreground">{row.count}</span></div>
            <div className="h-1.5 rounded bg-muted overflow-hidden"><div className="h-full bg-primary" style={{ width: `${(row.count / max) * 100}%` }} /></div>
          </div>
        ))}
      </div>
    </Card>
  );
}