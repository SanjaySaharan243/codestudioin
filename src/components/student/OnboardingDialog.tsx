import { useState } from "react";
import { Loader2, GraduationCap, Target, Clock, Check } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import type { StudentProfile } from "@/hooks/useStudentProfile";

export const GRADUATION_YEARS = ["2026", "2027", "2028", "2029", "2030", "Already graduated"];
export const TARGET_ROLES = [
  "SDE / Software Engineer",
  "Full Stack Developer",
  "Data Analyst",
  "Data Scientist / ML Engineer",
  "SDET / QA Engineer",
  "DevOps / Cloud Engineer",
  "Product / Business Analyst",
];
export const SKILL_LEVELS = ["Beginner", "Intermediate", "Advanced"];
export const WEEKLY_HOURS = [5, 10, 15, 20, 30, 40];

type Save = (patch: Partial<Omit<StudentProfile, "id" | "user_id">>) => Promise<{ error?: string }>;

/**
 * Skippable 3-step onboarding. Nothing is mandatory — "Skip for now" records
 * `onboarding_skipped` so the dialog does not nag the student again.
 */
export function OnboardingDialog({
  open,
  onOpenChange,
  save,
  profile,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  save: Save;
  profile?: StudentProfile | null;
}) {
  const { toast } = useToast();
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);

  const [graduationYear, setGraduationYear] = useState(profile?.graduation_year ?? "");
  const [targetRole, setTargetRole] = useState(profile?.target_role ?? "");
  const [companies, setCompanies] = useState((profile?.target_companies ?? []).join(", "));
  const [skillLevel, setSkillLevel] = useState(profile?.skill_level ?? "");
  const [weeklyHours, setWeeklyHours] = useState(profile?.weekly_hours ? String(profile.weekly_hours) : "");
  const [weeklyGoal, setWeeklyGoal] = useState(String(profile?.weekly_goal_problems ?? 15));

  const steps = [
    { title: "Where are you in your journey?", icon: GraduationCap },
    { title: "What are you aiming for?", icon: Target },
    { title: "How much time can you invest?", icon: Clock },
  ];

  async function persist(completed: boolean) {
    setBusy(true);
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
      weekly_goal_problems: Math.max(1, Math.min(200, Number(weeklyGoal) || 15)),
      onboarding_completed: completed,
      onboarding_skipped: !completed,
    });
    setBusy(false);
    if (error) {
      toast({ title: "Couldn't save", description: error, variant: "destructive" });
      return;
    }
    toast({
      title: completed ? "You're all set" : "Saved for later",
      description: completed
        ? "Your dashboard is now personalised to your goals."
        : "You can set your goals any time from Dashboard → Goals.",
    });
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display">Personalise your prep</DialogTitle>
          <DialogDescription>
            Three quick questions so we can tailor your plan. You can skip and change these later.
          </DialogDescription>
        </DialogHeader>

        {/* Stepper */}
        <div className="flex items-center gap-2" aria-hidden="true">
          {steps.map((s, i) => (
            <div
              key={s.title}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors",
                i <= step ? "bg-primary" : "bg-secondary",
              )}
            />
          ))}
        </div>
        <p className="text-sm font-semibold text-foreground">
          Step {step + 1} of 3 — {steps[step].title}
        </p>

        <div className="space-y-4 py-1">
          {step === 0 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="onb-grad">Graduation year</Label>
                <Select value={graduationYear} onValueChange={setGraduationYear}>
                  <SelectTrigger id="onb-grad">
                    <SelectValue placeholder="Select your graduation year" />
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
                <Label htmlFor="onb-skill">Current comfort with DSA</Label>
                <Select value={skillLevel} onValueChange={setSkillLevel}>
                  <SelectTrigger id="onb-skill">
                    <SelectValue placeholder="Select your level" />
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
            </>
          )}

          {step === 1 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="onb-role">Target role</Label>
                <Select value={targetRole} onValueChange={setTargetRole}>
                  <SelectTrigger id="onb-role">
                    <SelectValue placeholder="Select your target role" />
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
                <Label htmlFor="onb-companies">Dream companies (optional, comma separated)</Label>
                <Input
                  id="onb-companies"
                  value={companies}
                  onChange={(e) => setCompanies(e.target.value.slice(0, 200))}
                  placeholder="Google, Razorpay, Zomato"
                />
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="onb-hours">Hours you can study each week</Label>
                <Select value={weeklyHours} onValueChange={setWeeklyHours}>
                  <SelectTrigger id="onb-hours">
                    <SelectValue placeholder="Select weekly hours" />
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
                <Label htmlFor="onb-goal">Weekly problem goal</Label>
                <Input
                  id="onb-goal"
                  type="number"
                  min={1}
                  max={200}
                  value={weeklyGoal}
                  onChange={(e) => setWeeklyGoal(e.target.value)}
                />
              </div>
            </>
          )}
        </div>

        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
          <Button variant="ghost" onClick={() => persist(false)} disabled={busy}>
            Skip for now
          </Button>
          <div className="flex gap-2">
            {step > 0 && (
              <Button variant="outline" onClick={() => setStep((s) => s - 1)} disabled={busy}>
                Back
              </Button>
            )}
            {step < 2 ? (
              <Button onClick={() => setStep((s) => s + 1)} disabled={busy}>
                Continue
              </Button>
            ) : (
              <Button onClick={() => persist(true)} disabled={busy}>
                {busy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Check className="mr-2 h-4 w-4" />}
                Finish
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
