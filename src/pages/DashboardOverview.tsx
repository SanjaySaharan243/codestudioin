import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Bot,
  BookOpen,
  Building2,
  CheckCircle2,
  FileSearch,
  Flame,
  Map,
  Settings2,
  Target,
  Trophy,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { SpecSeo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/contexts/AuthContext";
import { useStudentProfile } from "@/hooks/useStudentProfile";
import { fetchStudentMetrics, pct, type StudentMetrics } from "@/lib/studentMetrics";
import { StatCard } from "@/components/student/StatCard";
import { OnboardingDialog } from "@/components/student/OnboardingDialog";

const QUICK_LINKS = [
  { href: "/dsa-practice", label: "DSA Practice", desc: "Solve today's problems", icon: Target },
  { href: "/roadmaps", label: "Roadmaps", desc: "Continue your path", icon: Map },
  { href: "/mock-interviews", label: "Mock Interviews", desc: "Practice with AI", icon: Bot },
  { href: "/resume-review", label: "Resume Review", desc: "Improve your ATS score", icon: FileSearch },
  { href: "/company-problems", label: "Company Prep", desc: "Target-company guides", icon: Building2 },
  { href: "/premium-vault", label: "Premium Vault", desc: "17 placement courses", icon: BookOpen },
];

export default function DashboardOverview() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { profile, available, needsOnboarding, save, loading: profileLoading } = useStudentProfile();
  const [metrics, setMetrics] = useState<StudentMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [onboardingOpen, setOnboardingOpen] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) navigate("/auth");
  }, [authLoading, user, navigate]);

  useEffect(() => {
    if (needsOnboarding) setOnboardingOpen(true);
  }, [needsOnboarding]);

  useEffect(() => {
    let cancelled = false;
    if (!user) return;
    setLoading(true);
    fetchStudentMetrics(user.id)
      .then((m) => !cancelled && setMetrics(m))
      .catch(() => !cancelled && setMetrics(null))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [user]);

  const weeklyGoal = profile?.weekly_goal_problems ?? 15;
  const solvedThisWeek = metrics?.solvedThisWeek ?? 0;

  return (
    <div className="min-h-screen bg-background">
      <SpecSeo path="/dashboard/overview" noindex />
      <Navbar />

      <PageHero
        eyebrow="Personalised"
        title="Your Placement"
        highlight="Overview"
        subtitle="A single view of your progress, this week's goal and what to pick up next."
        accent="primary"
        align="left"
        chips={[
          { icon: Flame, label: `${metrics?.streakDays ?? 0}-day streak` },
          { icon: Trophy, label: `${metrics?.problemsSolved ?? 0} problems solved` },
        ]}
      />

      <main className="px-4 pt-10 pb-16">
        <div className="mx-auto max-w-6xl space-y-8">
          {/* Goal summary */}
          <Card className="border-border bg-card">
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="font-display text-lg">Your goals</CardTitle>
                <CardDescription>
                  {profile?.target_role || profile?.graduation_year
                    ? "Used to personalise your recommendations."
                    : "Set your goals to personalise this page."}
                </CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" asChild>
                  <Link to="/dashboard/goals">
                    <Settings2 className="mr-2 h-4 w-4" />
                    Edit goals
                  </Link>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/dashboard">Classic dashboard</Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {profileLoading ? (
                <Skeleton className="h-6 w-64" />
              ) : (
                <>
                  {profile?.target_role && <Badge variant="secondary">{profile.target_role}</Badge>}
                  {profile?.graduation_year && <Badge variant="secondary">Class of {profile.graduation_year}</Badge>}
                  {profile?.skill_level && <Badge variant="secondary">{profile.skill_level}</Badge>}
                  {profile?.weekly_hours && <Badge variant="secondary">{profile.weekly_hours} hrs/week</Badge>}
                  {(profile?.target_companies ?? []).map((c) => (
                    <Badge key={c} variant="outline">
                      {c}
                    </Badge>
                  ))}
                  {!profile && (
                    <Button size="sm" onClick={() => setOnboardingOpen(true)} disabled={!available}>
                      Personalise in 30 seconds
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  )}
                </>
              )}
            </CardContent>
          </Card>

          {/* Metrics */}
          {loading ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {[1, 2, 3, 4].map((i) => (
                <Card key={i} className="border-border bg-card">
                  <CardContent className="pt-6">
                    <Skeleton className="h-12 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              <StatCard
                icon={Target}
                label="Weekly goal"
                value={`${solvedThisWeek}/${weeklyGoal}`}
                hint="Problems solved in the last 7 days"
                progress={pct(solvedThisWeek, weeklyGoal)}
              />
              <StatCard
                icon={Trophy}
                label="Total solved"
                value={String(metrics?.problemsSolved ?? 0)}
                hint="Across sheets and practice"
                tone="green"
              />
              <StatCard
                icon={Flame}
                label="Current streak"
                value={`${metrics?.streakDays ?? 0} days`}
                hint="Keep solving daily"
                tone="orange"
              />
              <StatCard
                icon={BookOpen}
                label="Lessons completed"
                value={String(metrics?.lessonsCompleted ?? 0)}
                hint="Roadmap checkpoints"
                tone="blue"
              />
            </div>
          )}

          {/* Two-column detail */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="font-display text-lg">Today's tasks</CardTitle>
                <CardDescription>From your weekly planner.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {loading ? (
                  <Skeleton className="h-20 w-full" />
                ) : metrics?.tasksToday.length ? (
                  metrics.tasksToday.map((t) => (
                    <div key={t.id} className="flex items-center gap-2 rounded-lg border border-border p-2.5">
                      <CheckCircle2
                        className={t.completed ? "h-4 w-4 text-emerald-500" : "h-4 w-4 text-muted-foreground"}
                        aria-hidden="true"
                      />
                      <span className="truncate text-sm text-foreground">{t.title}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No tasks yet.{" "}
                    <Link to="/weekly-planner" className="text-primary underline">
                      Plan your week
                    </Link>
                    .
                  </p>
                )}
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="font-display text-lg">Recent activity</CardTitle>
                <CardDescription>Assessments, mock interviews and resume reviews.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {loading ? (
                  <Skeleton className="h-20 w-full" />
                ) : (
                  <>
                    {metrics?.coreCsAssessments.slice(0, 3).map((a) => (
                      <div
                        key={`${a.title}-${a.created_at}`}
                        className="flex items-center justify-between rounded-lg border border-border p-2.5 text-sm"
                      >
                        <span className="truncate text-foreground">{a.title}</span>
                        <Badge variant="secondary">{a.percentage}%</Badge>
                      </div>
                    ))}
                    {metrics?.mockInterviews.slice(0, 2).map((m) => (
                      <div
                        key={m.id}
                        className="flex items-center justify-between rounded-lg border border-border p-2.5 text-sm"
                      >
                        <span className="truncate text-foreground">Mock: {m.interview_type}</span>
                        <Badge variant="secondary">{m.overall_score ?? "—"}</Badge>
                      </div>
                    ))}
                    {metrics?.resumeReviews.slice(0, 2).map((r) => (
                      <div
                        key={r.id}
                        className="flex items-center justify-between rounded-lg border border-border p-2.5 text-sm"
                      >
                        <span className="truncate text-foreground">Resume: {r.target_role}</span>
                        <Badge variant="secondary">{r.score !== null ? `${r.score}` : r.status}</Badge>
                      </div>
                    ))}
                    {!metrics?.coreCsAssessments.length &&
                      !metrics?.mockInterviews.length &&
                      !metrics?.resumeReviews.length && (
                        <p className="text-sm text-muted-foreground">
                          Nothing yet — start with an{" "}
                          <Link to="/assessment" className="text-primary underline">
                            assessment
                          </Link>
                          .
                        </p>
                      )}
                  </>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Quick links */}
          <section>
            <h2 className="mb-3 font-display text-lg font-bold text-foreground">Jump back in</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {QUICK_LINKS.map((q) => {
                const Icon = q.icon;
                return (
                  <Link
                    key={q.href}
                    to={q.href}
                    className="group flex items-start gap-3 rounded-xl border border-border bg-card p-4 transition-all hover:border-primary hover:shadow-md"
                  >
                    <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-foreground">{q.label}</div>
                      <div className="text-xs text-muted-foreground">{q.desc}</div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        </div>
      </main>

      <OnboardingDialog open={onboardingOpen} onOpenChange={setOnboardingOpen} save={save} profile={profile} />
      <Footer />
    </div>
  );
}
