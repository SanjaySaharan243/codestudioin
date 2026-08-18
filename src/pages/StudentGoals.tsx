import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Loader2, Save, Target } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { SpecSeo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { useStudentProfile } from "@/hooks/useStudentProfile";
import {
  GRADUATION_YEARS,
  SKILL_LEVELS,
  TARGET_ROLES,
  WEEKLY_HOURS,
} from "@/components/student/OnboardingDialog";

const TIMELINES = ["Placements in 3 months", "Placements in 6 months", "Placements in 1 year", "Just exploring"];
const LANGUAGES = ["C++", "Java", "Python", "JavaScript", "C"];

export default function StudentGoals() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { profile, loading, available, save } = useStudentProfile();

  const [graduationYear, setGraduationYear] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [companies, setCompanies] = useState("");
  const [skillLevel, setSkillLevel] = useState("");
  const [weeklyHours, setWeeklyHours] = useState("");
  const [timeline, setTimeline] = useState("");
  const [language, setLanguage] = useState("");
  const [weeklyGoal, setWeeklyGoal] = useState("15");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) navigate("/auth");
  }, [authLoading, user, navigate]);

  useEffect(() => {
    if (!profile) return;
    setGraduationYear(profile.graduation_year ?? "");
    setTargetRole(profile.target_role ?? "");
    setCompanies((profile.target_companies ?? []).join(", "));
    setSkillLevel(profile.skill_level ?? "");
    setWeeklyHours(profile.weekly_hours ? String(profile.weekly_hours) : "");
    setTimeline(profile.placement_timeline ?? "");
    setLanguage(profile.preferred_language ?? "");
    setWeeklyGoal(String(profile.weekly_goal_problems ?? 15));
  }, [profile]);

  async function handleSave() {
    setSaving(true);
    const { error } = await save({
      graduation_year: graduationYear || null,
      target_role: targetRole || null,
      target_companies: companies
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean)
        .slice(0, 12),
      skill_level: skillLevel || null,
      weekly_hours: weeklyHours ? Number(weeklyHours) : null,
      placement_timeline: timeline || null,
      preferred_language: language || null,
      weekly_goal_problems: Math.max(1, Math.min(200, Number(weeklyGoal) || 15)),
      onboarding_completed: true,
      onboarding_skipped: false,
    });
    setSaving(false);
    if (error) {
      toast({ title: "Couldn't save", description: error, variant: "destructive" });
      return;
    }
    toast({ title: "Goals saved", description: "Your overview is now personalised." });
  }

  return (
    <div className="min-h-screen bg-background">
      <SpecSeo path="/dashboard/goals" noindex />
      <Navbar />

      <PageHero
        eyebrow="Personalised"
        title="My Placement"
        highlight="Goals"
        subtitle="Tell us where you're headed and we'll shape your recommendations around it."
        accent="primary"
        align="left"
        chips={[{ icon: Target, label: "Used across your dashboard" }]}
      />

      <main className="px-4 pt-10 pb-16">
        <div className="mx-auto max-w-3xl space-y-6">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/dashboard/overview">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to overview
            </Link>
          </Button>

          {!available && (
            <Card className="border-border bg-card">
              <CardContent className="pt-6 text-sm text-muted-foreground">
                Goal saving isn't available right now. Your existing dashboard is unaffected.
              </CardContent>
            </Card>
          )}

          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="font-display">Your goals</CardTitle>
              <CardDescription>Every field is optional — fill in what you know today.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              {loading ? (
                <Skeleton className="h-64 w-full" />
              ) : (
                <>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="g-grad">Graduation year</Label>
                      <Select value={graduationYear} onValueChange={setGraduationYear}>
                        <SelectTrigger id="g-grad">
                          <SelectValue placeholder="Select year" />
                        </SelectTrigger>
                        <SelectContent>
                          {GRADUATION_YEARS.map((y) => (
                            <SelectItem key={y} value={y}>
                              {y}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="g-role">Target role</Label>
                      <Select value={targetRole} onValueChange={setTargetRole}>
                        <SelectTrigger id="g-role">
                          <SelectValue placeholder="Select role" />
                        </SelectTrigger>
                        <SelectContent>
                          {TARGET_ROLES.map((r) => (
                            <SelectItem key={r} value={r}>
                              {r}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="g-skill">Skill level</Label>
                      <Select value={skillLevel} onValueChange={setSkillLevel}>
                        <SelectTrigger id="g-skill">
                          <SelectValue placeholder="Select level" />
                        </SelectTrigger>
                        <SelectContent>
                          {SKILL_LEVELS.map((s) => (
                            <SelectItem key={s} value={s}>
                              {s}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="g-hours">Weekly study hours</Label>
                      <Select value={weeklyHours} onValueChange={setWeeklyHours}>
                        <SelectTrigger id="g-hours">
                          <SelectValue placeholder="Select hours" />
                        </SelectTrigger>
                        <SelectContent>
                          {WEEKLY_HOURS.map((h) => (
                            <SelectItem key={h} value={String(h)}>
                              {h} hours / week
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="g-timeline">Placement timeline</Label>
                      <Select value={timeline} onValueChange={setTimeline}>
                        <SelectTrigger id="g-timeline">
                          <SelectValue placeholder="Select timeline" />
                        </SelectTrigger>
                        <SelectContent>
                          {TIMELINES.map((t) => (
                            <SelectItem key={t} value={t}>
                              {t}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="g-lang">Preferred coding language</Label>
                      <Select value={language} onValueChange={setLanguage}>
                        <SelectTrigger id="g-lang">
                          <SelectValue placeholder="Select language" />
                        </SelectTrigger>
                        <SelectContent>
                          {LANGUAGES.map((l) => (
                            <SelectItem key={l} value={l}>
                              {l}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="g-companies">Dream companies (comma separated)</Label>
                    <Input
                      id="g-companies"
                      value={companies}
                      onChange={(e) => setCompanies(e.target.value.slice(0, 200))}
                      placeholder="Google, Microsoft, Razorpay"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="g-goal">Weekly problem goal</Label>
                    <Input
                      id="g-goal"
                      type="number"
                      min={1}
                      max={200}
                      value={weeklyGoal}
                      onChange={(e) => setWeeklyGoal(e.target.value)}
                    />
                  </div>

                  <Button onClick={handleSave} disabled={saving || !available}>
                    {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                    Save goals
                  </Button>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
