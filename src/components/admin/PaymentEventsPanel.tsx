import { useCallback, useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, RefreshCw, Search, CreditCard } from "lucide-react";

type EventRow = {
  id: string;
  source: string | null;
  event_type: string | null;
  payment_id: string | null;
  order_id: string | null;
  plan_id: string | null;
  kind: string | null;
  firebase_uid: string | null;
  email: string | null;
  amount: number | null;
  signature_valid: boolean | null;
  outcome: string;
  error_message: string | null;
  created_at: string;
};

const COURSE_PLANS = new Set(["pro-lifetime", "yearly", "both", "elite-lifetime", "starter", "lifetime", "monthly"]);
const AI_TOOLS_PLANS = new Set(["pro-lifetime", "elite-lifetime", "yearly", "lifetime", "both"]);
const PREP_KIT_PLANS = new Set(["elite-lifetime"]);

function outcomeVariant(outcome: string) {
  if (outcome === "activated") return "text-green-500";
  if (outcome === "failed" || outcome === "rejected") return "text-destructive";
  return "text-muted-foreground";
}

export function PaymentEventsPanel() {
  const [events, setEvents] = useState<EventRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [lookup, setLookup] = useState<null | {
    found: boolean;
    email?: string | null;
    uid?: string | null;
    plan?: string | null;
    status?: string | null;
    expires_at?: string | null;
    addons: string[];
    flags: Record<string, boolean>;
  }>(null);
  const [looking, setLooking] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("webhook_events")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(30);
    if (error) console.error("[admin] webhook_events load failed:", error.message);
    setEvents((data as EventRow[]) || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
    const channel = supabase
      .channel("admin-webhook-events")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "webhook_events" }, () => load())
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [load]);

  const runLookup = async () => {
    const q = query.trim();
    if (!q) return;
    setLooking(true);
    try {
      const isUuid = /^[0-9a-f-]{36}$/i.test(q);
      const subQuery = supabase
        .from("subscriptions")
        .select("firebase_uid,email,plan,plan_id,status,expires_at,created_at")
        .eq("status", "active")
        .order("created_at", { ascending: false })
        .limit(1);
      const { data: sub } = isUuid
        ? await subQuery.eq("firebase_uid", q).maybeSingle()
        : await subQuery.eq("email", q).maybeSingle();

      const uid = sub?.firebase_uid ?? (isUuid ? q : null);
      let addons: string[] = [];
      if (uid) {
        const { data: addonRows } = await supabase
          .from("addon_subscriptions")
          .select("addon_type,status")
          .eq("firebase_uid", uid)
          .eq("status", "active");
        addons = (addonRows || []).map((a) => a.addon_type);
      }

      const planId = (sub?.plan_id || sub?.plan || "").toLowerCase();
      const notExpired = !sub?.expires_at || new Date(sub.expires_at).getTime() > Date.now();
      const active = !!sub && sub.status === "active" && notExpired;

      setLookup({
        found: !!sub || addons.length > 0,
        email: sub?.email ?? (isUuid ? null : q),
        uid,
        plan: planId || null,
        status: sub?.status ?? null,
        expires_at: sub?.expires_at ?? null,
        addons,
        flags: {
          hasPremiumCoursesAccess: active && COURSE_PLANS.has(planId),
          hasAIMockInterviewAccess:
            (active && AI_TOOLS_PLANS.has(planId)) ||
            addons.some((a) => ["ai-mock-interview", "ai_mock_interview", "mock_interview", "both", "ai_suite"].includes(a)),
          hasAIResumeReviewAccess:
            (active && AI_TOOLS_PLANS.has(planId)) ||
            addons.some((a) => ["ai-resume-review", "ai_resume_review", "resume_review", "both", "ai_suite"].includes(a)),
          hasAIInterviewPrepKitAccess:
            (active && PREP_KIT_PLANS.has(planId)) ||
            addons.some((a) => ["ai-interview-prep-kit", "ai_interview_kit", "ai-interview-kit"].includes(a)),
        },
      });
    } finally {
      setLooking(false);
    }
  };

  return (
    <Card className="p-6 mb-8">
      <div className="flex items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-semibold">Payment &amp; Webhook Events</h2>
        </div>
        <Button variant="outline" size="sm" onClick={load} disabled={loading}>
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-2 mb-6">
        <Input
          placeholder="Look up entitlements by email or user id"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && runLookup()}
        />
        <Button onClick={runLookup} disabled={looking}>
          {looking ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Search className="w-4 h-4 mr-2" />}
          Check access
        </Button>
      </div>

      {lookup && (
        <div className="rounded-lg border border-border p-4 mb-6 text-sm">
          {!lookup.found ? (
            <p className="text-muted-foreground">No active subscription or add-on found for that user.</p>
          ) : (
            <>
              <div className="grid gap-2 sm:grid-cols-2 mb-3">
                <div>Email: <span className="text-foreground font-medium">{lookup.email || "—"}</span></div>
                <div>User id: <span className="text-foreground font-mono text-xs">{lookup.uid || "—"}</span></div>
                <div>Plan: <span className="text-foreground font-medium">{lookup.plan || "—"}</span></div>
                <div>Expires: <span className="text-foreground font-medium">{lookup.expires_at ? new Date(lookup.expires_at).toLocaleDateString() : "never"}</span></div>
                <div className="sm:col-span-2">Add-ons: <span className="text-foreground">{lookup.addons.length ? lookup.addons.join(", ") : "none"}</span></div>
              </div>
              <div className="flex flex-wrap gap-2">
                {Object.entries(lookup.flags).map(([flag, value]) => (
                  <Badge key={flag} variant={value ? "default" : "secondary"}>
                    {value ? "✓" : "✗"} {flag.replace("has", "").replace("Access", "")}
                  </Badge>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      <div className="space-y-3">
        {events.length === 0 && !loading ? (
          <p className="text-sm text-muted-foreground">
            No payment events recorded yet. Once a Razorpay <code>payment.captured</code> or{" "}
            <code>payment.authorized</code> event arrives, it appears here within seconds.
          </p>
        ) : (
          events.map((e) => (
            <div key={e.id} className="rounded-lg border border-border p-3 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="font-medium">{new Date(e.created_at).toLocaleString()}</div>
                <div className={`font-semibold ${outcomeVariant(e.outcome)}`}>{e.outcome}</div>
              </div>
              <div className="mt-1 text-muted-foreground flex flex-wrap gap-x-4 gap-y-1">
                <span>{e.source}</span>
                <span>{e.event_type || "—"}</span>
                <span>plan: <span className="text-foreground">{e.plan_id || "—"}</span></span>
                <span>{e.kind || "—"}</span>
                <span>₹{e.amount ?? 0}</span>
                <span>sig: {e.signature_valid === null ? "—" : e.signature_valid ? "valid" : "invalid"}</span>
              </div>
              <div className="mt-1 text-xs text-muted-foreground font-mono break-all">
                {e.payment_id || "no payment id"} · {e.email || e.firebase_uid || "unmapped user"}
              </div>
              {e.error_message && <div className="mt-2 text-destructive whitespace-pre-wrap">{e.error_message}</div>}
            </div>
          ))
        )}
      </div>
    </Card>
  );
}
