import { supabase } from "@/integrations/supabase/client";

/**
 * Read-only aggregation of a student's real progress from the tables that
 * already exist. Nothing here invents numbers — when a table has no rows for
 * the user the returned value is 0/null and the UI shows an empty state.
 */
export interface StudentMetrics {
  problemsSolved: number;
  problemsTotalTracked: number;
  dsaSolved: number;
  coreCsAssessments: { title: string; percentage: number; created_at: string }[];
  aptitudeBest: number | null;
  coreCsBest: number | null;
  lessonsCompleted: number;
  recentLessons: { slug: string; count: number; updated_at: string }[];
  streakDays: number;
  solvedThisWeek: number;
  tasksToday: { id: string; title: string; completed: boolean; week_day: string | null }[];
  savedProblems: { id: string; title: string; difficulty: string | null; is_checked: boolean }[];
  resumeReviews: { id: string; status: string; target_role: string; created_at: string; score: number | null }[];
  mockInterviews: { id: string; interview_type: string; overall_score: number | null; created_at: string }[];
  jobClicks: number;
}

const DAY = 24 * 60 * 60 * 1000;

function dayKey(d: Date) {
  return d.toISOString().slice(0, 10);
}

/** Consecutive-day streak ending today or yesterday. */
export function computeStreak(dates: string[]): number {
  const days = new Set(dates.map((d) => dayKey(new Date(d))));
  if (days.size === 0) return 0;
  const today = new Date();
  let cursor = days.has(dayKey(today)) ? today : new Date(today.getTime() - DAY);
  if (!days.has(dayKey(cursor))) return 0;
  let streak = 0;
  while (days.has(dayKey(cursor))) {
    streak += 1;
    cursor = new Date(cursor.getTime() - DAY);
  }
  return streak;
}

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export async function fetchStudentMetrics(userId: string): Promise<StudentMetrics> {
  const weekAgo = new Date(Date.now() - 7 * DAY).toISOString();

  const [problems, progress, companyProgress, assessments, roadmap, tasks, reviews, mocks, clicks] =
    await Promise.all([
      supabase.from("problems").select("id,title,difficulty,is_checked,solved_at").eq("user_id", userId),
      supabase.from("problem_progress").select("solved_at,difficulty").eq("firebase_uid", userId),
      supabase.from("user_problem_progress").select("solved,updated_at").eq("user_id", userId).eq("solved", true),
      supabase
        .from("assessment_results")
        .select("category_id,category_title,percentage,created_at")
        .eq("user_id", userId)
        .order("created_at", { ascending: false }),
      supabase.from("roadmap_progress").select("roadmap_slug,completed_keys,updated_at").eq("user_id", userId),
      supabase.from("tasks").select("id,title,completed,week_day").eq("user_id", userId),
      supabase
        .from("resume_reviews")
        .select("id,status,target_role,created_at,analysis_result")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(5),
      supabase
        .from("ai_interview_sessions")
        .select("id,interview_type,overall_score,created_at")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(5),
      supabase.from("job_clicks").select("id", { count: "exact", head: true }).eq("user_id", userId),
    ]);

  const problemRows = problems.data ?? [];
  const progressRows = progress.data ?? [];
  const assessmentRows = assessments.data ?? [];
  const roadmapRows = roadmap.data ?? [];
  const taskRows = tasks.data ?? [];

  const solvedDates = [
    ...problemRows.filter((p: any) => p.is_checked && p.solved_at).map((p: any) => p.solved_at as string),
    ...progressRows.map((p: any) => p.solved_at as string),
  ];

  const isApt = (t: string) => /aptitude|reasoning|quant|verbal/i.test(t);
  const best = (pred: (t: string) => boolean) => {
    const vals = assessmentRows.filter((a: any) => pred(a.category_title || a.category_id)).map((a: any) => a.percentage);
    return vals.length ? Math.max(...vals) : null;
  };

  const todayLabel = WEEKDAYS[new Date().getDay()];

  return {
    problemsSolved: problemRows.filter((p: any) => p.is_checked).length + progressRows.length + (companyProgress.data?.length ?? 0),
    problemsTotalTracked: problemRows.length,
    dsaSolved: problemRows.filter((p: any) => p.is_checked).length + progressRows.length,
    coreCsAssessments: assessmentRows.slice(0, 5).map((a: any) => ({
      title: a.category_title || a.category_id,
      percentage: a.percentage,
      created_at: a.created_at,
    })),
    aptitudeBest: best(isApt),
    coreCsBest: best((t) => !isApt(t)),
    lessonsCompleted: roadmapRows.reduce((n: number, r: any) => n + (r.completed_keys?.length ?? 0), 0),
    recentLessons: [...roadmapRows]
      .sort((a: any, b: any) => (a.updated_at < b.updated_at ? 1 : -1))
      .slice(0, 4)
      .map((r: any) => ({ slug: r.roadmap_slug, count: r.completed_keys?.length ?? 0, updated_at: r.updated_at })),
    streakDays: computeStreak(solvedDates),
    solvedThisWeek: solvedDates.filter((d) => d >= weekAgo).length,
    tasksToday: taskRows.filter((t: any) => !t.week_day || t.week_day === todayLabel).slice(0, 6) as any,
    savedProblems: problemRows.filter((p: any) => !p.is_checked).slice(0, 6) as any,
    resumeReviews: (reviews.data ?? []).map((r: any) => ({
      id: r.id,
      status: r.status,
      target_role: r.target_role,
      created_at: r.created_at,
      score: typeof r.analysis_result?.ats_score === "number" ? r.analysis_result.ats_score : null,
    })),
    mockInterviews: (mocks.data ?? []) as any,
    jobClicks: clicks.count ?? 0,
  };
}

/** Rounded percentage helper that never divides by zero. */
export function pct(part: number, whole: number) {
  if (!whole) return 0;
  return Math.min(100, Math.round((part / whole) * 100));
}
