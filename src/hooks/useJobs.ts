import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { PUBLIC_JOB_COLUMNS, type JobRow } from "@/lib/jobs";
import type { JobFilterState } from "@/components/jobs/JobFilters";

const DATABASE_PAGE_SIZE = 1000;

const CHIP_RULES: Record<string, Partial<JobFilterState>> = {
  internships: { employment: ["Internship"] },
  fresher: { employment: ["Full-time"], experience: ["0 years"] },
  software: { roles: ["Software Development"] },
  data: { roles: ["Data / AI / ML"] },
  web: { roles: ["Web Development"] },
  qa: { roles: ["QA / Testing"] },
  remote: { workModes: ["Remote"] },
};

/** Merges quick-chip presets into the explicit filter selections. */
function effective(filters: JobFilterState): JobFilterState {
  const preset = CHIP_RULES[filters.chip] || {};
  return {
    ...filters,
    roles: Array.from(new Set([...(filters.roles || []), ...(preset.roles || [])])),
    employment: Array.from(new Set([...(filters.employment || []), ...(preset.employment || [])])),
    workModes: Array.from(new Set([...(filters.workModes || []), ...(preset.workModes || [])])),
    experience: Array.from(new Set([...(filters.experience || []), ...(preset.experience || [])])),
  };
}

export function useJobsList(filters: JobFilterState) {
  const [jobs, setJobs] = useState<JobRow[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const f = effective(filters);

    (async () => {
      setLoading(true);
      setError(null);

      const allRows: JobRow[] = [];
      let expectedTotal: number | null = null;

      while (expectedTotal == null || allRows.length < expectedTotal) {
        let query = supabase
          .from("jobs")
          .select(PUBLIC_JOB_COLUMNS, { count: "exact" });

        if (f.q.trim()) {
          const term = `%${f.q.trim()}%`;
          query = query.or(
            `job_title.ilike.${term},company_name.ilike.${term},location_city.ilike.${term}`,
          );
        }
        if (f.roles.length) query = query.in("role_category", f.roles);
        if (f.employment.length) query = query.in("employment_type", f.employment);
        if (f.workModes.length) query = query.in("work_mode", f.workModes);
        if (f.sourceTypes.length) query = query.in("source_type", f.sourceTypes);
        if (f.batches.length) query = query.overlaps("eligible_batches", f.batches);
        if (f.city.trim()) query = query.ilike("location_city", `%${f.city.trim()}%`);
        if (f.chip === "india") query = query.eq("location_country", "India");
        if (f.chip === "remote") query = query.eq("is_remote", true);
        if (f.experience.includes("0 years")) query = query.lte("experience_min", 0);
        else if (f.experience.includes("0–1 years")) query = query.lte("experience_min", 1);
        else if (f.experience.includes("1–2 years")) query = query.lte("experience_min", 2);
        if (f.datePosted) {
          const since = new Date(Date.now() - Number(f.datePosted) * 86400000).toISOString();
          query = query.gte("published_at", since);
        }
        if (f.chip === "closing") {
          query = query
            .not("valid_through", "is", null)
            .lte("valid_through", new Date(Date.now() + 7 * 86400000).toISOString())
            .gte("valid_through", new Date().toISOString());
        }

        if (f.sort === "deadline") query = query.order("valid_through", { ascending: true, nullsFirst: false });
        else if (f.sort === "pay") query = query.order("stipend_max", { ascending: false, nullsFirst: false });
        else query = query.order("published_at", { ascending: false, nullsFirst: false });

        const from = allRows.length;
        const { data, count, error: err } = await query.range(from, from + DATABASE_PAGE_SIZE - 1);
        if (cancelled) return;
        if (err) {
          setError("We couldn't load opportunities right now. Please try again.");
          setJobs([]);
          setTotal(0);
          setLoading(false);
          return;
        }

        const rows = (data || []) as unknown as JobRow[];
        expectedTotal = count ?? allRows.length + rows.length;
        allRows.push(...rows);
        if (rows.length === 0) break;
      }

      if (!cancelled) {
        setJobs(allRows);
        setTotal(expectedTotal ?? allRows.length);
        setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(filters)]);

  return {
    jobs,
    total,
    loading,
    error,
  };
}

export function useSavedJobs() {
  const { user } = useAuth();
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());

  const refresh = useCallback(async () => {
    if (!user) {
      setSavedIds(new Set());
      return;
    }
    const { data } = await supabase.from("saved_jobs").select("job_id").eq("user_id", user.id);
    setSavedIds(new Set((data || []).map((r) => r.job_id)));
  }, [user]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const toggleSave = useCallback(
    async (jobId: string) => {
      if (!user) return "unauthenticated" as const;
      if (savedIds.has(jobId)) {
        await supabase.from("saved_jobs").delete().eq("user_id", user.id).eq("job_id", jobId);
        setSavedIds((prev) => {
          const next = new Set(prev);
          next.delete(jobId);
          return next;
        });
        return "removed" as const;
      }
      await supabase.from("saved_jobs").insert({ user_id: user.id, job_id: jobId });
      setSavedIds((prev) => new Set(prev).add(jobId));
      return "saved" as const;
    },
    [user, savedIds],
  );

  return { savedIds, toggleSave, refresh, canSave: !!user };
}
