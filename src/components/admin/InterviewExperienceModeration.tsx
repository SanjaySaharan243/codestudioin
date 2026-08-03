import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { CheckCircle2, Clock, Loader2, RefreshCw, XCircle } from "lucide-react";

interface Row {
  id: string;
  company_slug: string;
  display_name: string | null;
  role: string;
  batch_year: string;
  rounds_description: string;
  tips: string | null;
  outcome: string;
  approved: boolean;
  rejected: boolean;
  submitted_at: string;
}

const AUTO_PUBLISH_MS = 24 * 3600 * 1000;

export function InterviewExperienceModeration() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("interview_experiences")
      .select("id,company_slug,display_name,role,batch_year,rounds_description,tips,outcome,approved,rejected,submitted_at")
      .order("submitted_at", { ascending: false })
      .limit(100);
    if (error) {
      console.error("[moderation] load failed:", error.message);
      toast.error("Could not load submissions.");
    }
    setRows((data || []) as Row[]);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const act = async (id: string, patch: Partial<Pick<Row, "approved" | "rejected">>) => {
    setBusy(id);
    const { error } = await supabase.from("interview_experiences").update(patch).eq("id", id);
    setBusy(null);
    if (error) {
      console.error("[moderation] update failed:", error.message);
      toast.error("Could not update this submission.");
      return;
    }
    toast.success(patch.rejected ? "Submission hidden." : "Submission published.");
    load();
  };

  const statusOf = (r: Row) => {
    if (r.rejected) return { label: "Hidden", cls: "bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30" };
    if (r.approved) return { label: "Published", cls: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30" };
    if (Date.now() - new Date(r.submitted_at).getTime() > AUTO_PUBLISH_MS)
      return { label: "Auto-published", cls: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30" };
    return { label: "Pending (auto in 24h)", cls: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30" };
  };

  return (
    <Card className="p-5">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="font-semibold text-foreground">Interview Experience Moderation</h2>
          <p className="text-sm text-muted-foreground">
            Submissions publish automatically 24 hours after they arrive unless you hide them.
          </p>
        </div>
        <Button size="sm" variant="outline" onClick={load} disabled={loading}>
          <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${loading ? "animate-spin" : ""}`} /> Refresh
        </Button>
      </div>

      {loading ? (
        <div className="flex justify-center py-10"><Loader2 className="w-6 h-6 animate-spin text-primary" /></div>
      ) : rows.length === 0 ? (
        <p className="text-sm text-muted-foreground py-6 text-center">No submissions yet.</p>
      ) : (
        <div className="space-y-3">
          {rows.map((r) => {
            const status = statusOf(r);
            return (
              <div key={r.id} className="rounded-xl border border-border p-4">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="font-medium text-foreground">{r.company_slug}</span>
                  <Badge variant="outline">{r.role}</Badge>
                  <Badge variant="outline">Batch {r.batch_year}</Badge>
                  <Badge variant="outline" className={status.cls}>{status.label}</Badge>
                  <span className="ml-auto text-xs text-muted-foreground inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {new Date(r.submitted_at).toLocaleString("en-IN")}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap line-clamp-6">{r.rounds_description}</p>
                <div className="flex gap-2 mt-3">
                  <Button size="sm" variant="outline" disabled={busy === r.id || (r.approved && !r.rejected)} onClick={() => act(r.id, { approved: true, rejected: false })}>
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" /> Publish now
                  </Button>
                  <Button size="sm" variant="outline" disabled={busy === r.id || r.rejected} onClick={() => act(r.id, { rejected: true, approved: false })}>
                    <XCircle className="w-3.5 h-3.5 mr-1.5" /> Hide
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}

export default InterviewExperienceModeration;
