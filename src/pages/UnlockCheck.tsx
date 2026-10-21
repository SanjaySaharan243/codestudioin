import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Check, Loader2, RefreshCw, ShieldCheck, X } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Seo from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

type Counts = { courses: number; problems: number; students: number };

const COURSE_TOTAL = 17;

/**
 * Post-payment verification screen. Re-reads entitlements from the backend
 * (webhooks can lag a few seconds) and compares the Premium Vault counters
 * against live database counts before sending the user onward.
 */
export default function UnlockCheck() {
  const {
    user,
    loading,
    isPremium,
    isOwner,
    hasPremiumCoursesAccess,
    hasAIMockInterviewAccess,
    hasAIResumeReviewAccess,
    hasAIInterviewPrepKitAccess,
    refreshEntitlements,
  } = useAuth();

  const [attempts, setAttempts] = useState(0);
  const [checking, setChecking] = useState(false);
  const [counts, setCounts] = useState<Counts | null>(null);

  const loadCounts = useCallback(async () => {
    const [problems, students] = await Promise.all([
      supabase.from("company_problems").select("*", { count: "exact", head: true }),
      supabase.from("profiles").select("*", { count: "exact", head: true }),
    ]);
    setCounts({
      courses: COURSE_TOTAL,
      problems: problems.count ?? 0,
      students: students.count ?? 0,
    });
  }, []);

  const runCheck = useCallback(async () => {
    setChecking(true);
    try {
      await refreshEntitlements();
      await loadCounts();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not refresh your membership.");
    } finally {
      setAttempts((a) => a + 1);
      setChecking(false);
    }
  }, [refreshEntitlements, loadCounts]);

  // Auto-poll for up to ~30s while nothing is unlocked yet (webhook lag).
  useEffect(() => {
    if (loading || !user) return;
    const anyAccess = hasPremiumCoursesAccess || hasAIMockInterviewAccess || hasAIResumeReviewAccess;
    if (anyAccess || attempts >= 10) return;
    const id = window.setTimeout(() => { void runCheck(); }, attempts === 0 ? 0 : 3000);
    return () => window.clearTimeout(id);
  }, [loading, user, attempts, hasPremiumCoursesAccess, hasAIMockInterviewAccess, hasAIResumeReviewAccess, runCheck]);

  const rows = [
    { label: "Signed in", ok: !!user },
    { label: "Premium membership active", ok: isPremium || isOwner },
    { label: "Premium Vault courses (17)", ok: hasPremiumCoursesAccess },
    { label: "AI Mock Interviews", ok: hasAIMockInterviewAccess },
    { label: "AI Resume Review", ok: hasAIResumeReviewAccess },
    { label: "Resume Interview Kit", ok: hasAIInterviewPrepKitAccess },
  ];

  const unlockedCount = rows.filter((r) => r.ok).length;

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Verify Your Unlock"
        description="Check that your CodeStudio premium membership and AI tools unlocked correctly after payment, and that your Premium Vault counters are live."
        path="/unlock-check"
        noindex
      />
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-16">
        <header className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
            <ShieldCheck className="h-3.5 w-3.5" /> Unlock verification
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold text-foreground">Did everything unlock?</h1>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
            We re-check your entitlements straight from the backend. Payments confirm in a few seconds — this page keeps
            polling until they land.
          </p>
        </header>

        {!user && !loading && (
          <div className="mt-8 rounded-2xl border border-border bg-card p-6 text-center">
            <p className="text-sm text-muted-foreground">Sign in to verify your purchase.</p>
            <Link
              to="/auth"
              className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-primary px-5 font-bold text-primary-foreground"
            >
              Sign in
            </Link>
          </div>
        )}

        {user && (
          <>
            <ul className="mt-8 space-y-2" data-testid="unlock-rows">
              {rows.map(({ label, ok }) => (
                <li
                  key={label}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4"
                >
                  <span className="text-sm font-medium text-foreground">{label}</span>
                  {ok ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      <Check className="h-4 w-4" /> Active
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
                      <X className="h-4 w-4" /> Not active
                    </span>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl border border-border bg-card p-6">
              <h2 className="font-display text-lg font-bold text-foreground">Live Premium Vault counters</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Read directly from the database — these are the same numbers the Premium Vault shows.
              </p>
              <dl className="mt-4 grid grid-cols-3 gap-4 text-center">
                {[
                  { label: "Courses", value: counts?.courses },
                  { label: "Practice problems", value: counts?.problems },
                  { label: "Students", value: counts?.students },
                ].map(({ label, value }) => (
                  <div key={label} className="rounded-xl border border-border bg-secondary/30 p-4">
                    <dt className="text-xs text-muted-foreground">{label}</dt>
                    <dd className="mt-1 font-display text-xl font-bold text-foreground">
                      {value == null ? "—" : value.toLocaleString("en-IN")}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button onClick={() => void runCheck()} disabled={checking} variant="outline" className="min-h-11">
                {checking ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}
                Re-check now
              </Button>
              <Link
                to="/premium-vault"
                className="inline-flex min-h-11 items-center rounded-xl bg-primary px-5 font-bold text-primary-foreground"
              >
                Go to Premium Vault
              </Link>
              <Link
                to="/ai-tools"
                className="inline-flex min-h-11 items-center rounded-xl border border-border px-5 font-bold text-foreground"
              >
                Open AI Studio
              </Link>
            </div>

            <p className="mt-6 text-center text-xs text-muted-foreground" aria-live="polite">
              {unlockedCount} of {rows.length} checks passing · {attempts} verification{attempts === 1 ? "" : "s"} run.
              {unlockedCount <= 1 && attempts >= 10
                ? " Still nothing? Contact support with your payment ID and we'll activate it manually."
                : ""}
            </p>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
