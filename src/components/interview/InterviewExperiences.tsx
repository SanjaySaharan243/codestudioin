import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { CalendarDays, Loader2, MessageSquarePlus, Users } from "lucide-react";

export interface InterviewExperience {
  id: string;
  company_slug: string;
  display_name: string | null;
  role: string;
  batch_year: string;
  rounds_description: string;
  tips: string | null;
  outcome: string;
  approved: boolean;
  submitted_at: string;
}

const OUTCOMES = [
  { value: "selected", label: "Selected" },
  { value: "rejected", label: "Not selected" },
  { value: "pending", label: "Result awaited" },
] as const;

const experienceSchema = z.object({
  display_name: z.string().trim().max(80, "Keep the name under 80 characters.").optional(),
  role: z.string().trim().min(2, "Enter the role you interviewed for.").max(120, "Keep the role under 120 characters."),
  batch_year: z
    .string()
    .trim()
    .regex(/^(19|20)\d{2}$/, "Enter a 4-digit batch year, e.g. 2026."),
  rounds_description: z
    .string()
    .trim()
    .min(40, "Add at least 40 characters describing the rounds you faced.")
    .max(8000, "Keep the description under 8000 characters."),
  tips: z.string().trim().max(4000, "Keep tips under 4000 characters.").optional(),
  outcome: z.enum(["selected", "rejected", "pending"]),
});

const outcomeStyles: Record<string, string> = {
  selected: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  rejected: "bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30",
  pending: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
};

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export function ExperienceForm({ companySlug, onSubmitted }: { companySlug?: string; onSubmitted: () => void }) {
  const [company, setCompany] = useState("");
  const { user } = useAuth();
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    display_name: "",
    role: "",
    batch_year: "",
    rounds_description: "",
    tips: "",
    outcome: "pending" as "selected" | "rejected" | "pending",
  });

  const set = (key: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async () => {
    if (!user) return;
    const parsed = experienceSchema.safeParse(form);
    if (!parsed.success) {
      const flat = parsed.error.flatten().fieldErrors;
      setErrors(Object.fromEntries(Object.entries(flat).map(([k, v]) => [k, v?.[0] ?? ""])));
      return;
    }
    const slug = companySlug || company.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);
    if (!slug) { setErrors({ company: "Enter the company name." }); return; }
    setErrors({});
    setSaving(true);
    const { error } = await supabase.from("interview_experiences").insert({
      company_slug: slug,
      user_id: user.id,
      display_name: parsed.data.display_name || null,
      role: parsed.data.role,
      batch_year: parsed.data.batch_year,
      rounds_description: parsed.data.rounds_description,
      tips: parsed.data.tips || null,
      outcome: parsed.data.outcome,
    });
    setSaving(false);
    if (error) {
      // Never surface raw database errors to the user.
      console.error("[interview-experience] insert failed:", error.message);
      toast.error("We couldn't save your experience. Please try again.");
      return;
    }
    toast.success("Thanks! Your experience is queued and goes live within 24 hours.");
    setForm({ display_name: "", role: "", batch_year: "", rounds_description: "", tips: "", outcome: "pending" });
    onSubmitted();
  };

  if (!user) {
    return (
      <div className="text-sm text-muted-foreground">
        <p className="mb-4">Sign in to share your interview experience — it helps the next batch prepare better.</p>
        <Button asChild>
          <Link to="/auth">Sign in to continue</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {!companySlug && <div>
        <Label htmlFor="ie-company">Company *</Label>
        <Input id="ie-company" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="TCS, Amazon, Infosys…" maxLength={80} />
        {errors.company && <p className="text-xs text-destructive mt-1">{errors.company}</p>}
      </div>}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="ie-role">Role interviewed for *</Label>
          <Input id="ie-role" value={form.role} onChange={set("role")} placeholder="Software Engineer Trainee" maxLength={120} />
          {errors.role && <p className="text-xs text-destructive mt-1">{errors.role}</p>}
        </div>
        <div>
          <Label htmlFor="ie-batch">Batch year *</Label>
          <Input id="ie-batch" value={form.batch_year} onChange={set("batch_year")} placeholder="2026" maxLength={4} inputMode="numeric" />
          {errors.batch_year && <p className="text-xs text-destructive mt-1">{errors.batch_year}</p>}
        </div>
      </div>

      <div>
        <Label htmlFor="ie-name">Display name (optional)</Label>
        <Input id="ie-name" value={form.display_name} onChange={set("display_name")} placeholder="Leave blank to post as Anonymous" maxLength={80} />
        {errors.display_name && <p className="text-xs text-destructive mt-1">{errors.display_name}</p>}
      </div>

      <div>
        <Label htmlFor="ie-rounds">Rounds you faced *</Label>
        <Textarea
          id="ie-rounds"
          value={form.rounds_description}
          onChange={set("rounds_description")}
          rows={7}
          maxLength={8000}
          placeholder="Round 1 — online assessment: 54 MCQs + 2 coding questions…&#10;Round 2 — technical interview: DBMS joins, OOP, one DSA question…"
        />
        <p className="text-xs text-muted-foreground mt-1">{form.rounds_description.length}/8000 characters</p>
        {errors.rounds_description && <p className="text-xs text-destructive mt-1">{errors.rounds_description}</p>}
      </div>

      <div>
        <Label htmlFor="ie-tips">Tips for the next batch (optional)</Label>
        <Textarea id="ie-tips" value={form.tips} onChange={set("tips")} rows={3} maxLength={4000} placeholder="What you'd do differently…" />
        {errors.tips && <p className="text-xs text-destructive mt-1">{errors.tips}</p>}
      </div>

      <div>
        <Label>Outcome *</Label>
        <div className="flex flex-wrap gap-2 mt-2">
          {OUTCOMES.map((o) => (
            <Button
              key={o.value}
              type="button"
              size="sm"
              variant={form.outcome === o.value ? "default" : "outline"}
              onClick={() => setForm((f) => ({ ...f, outcome: o.value }))}
            >
              {o.label}
            </Button>
          ))}
        </div>
      </div>

      <DialogFooter>
        <Button onClick={submit} disabled={saving}>
          {saving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
          Submit experience
        </Button>
      </DialogFooter>
      <p className="text-xs text-muted-foreground">
        Submissions are reviewed and publish automatically within 24 hours unless flagged.
      </p>
    </div>
  );
}

/**
 * Public list of approved (or auto-published) interview experiences for a company,
 * plus the submission dialog. Row visibility is enforced by row-level security.
 */
export function InterviewExperiences({ companySlug, companyName }: { companySlug?: string; companyName: string }) {
  const [rows, setRows] = useState<InterviewExperience[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    let query = supabase
      .from("interview_experiences")
      .select("id,company_slug,display_name,role,batch_year,rounds_description,tips,outcome,approved,submitted_at")
      .order("submitted_at", { ascending: false })
      .limit(companySlug ? 30 : 60);
    if (companySlug) query = query.eq("company_slug", companySlug);
    const { data, error } = await query;
    if (error) console.error("[interview-experience] load failed:", error.message);
    setRows((data || []) as InterviewExperience[]);
    setLoading(false);
  }, [companySlug]);

  useEffect(() => { load(); }, [load]);

  const published = useMemo(
    () => rows.filter((r) => r.approved || Date.now() - new Date(r.submitted_at).getTime() > 24 * 3600 * 1000),
    [rows],
  );

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <p className="text-sm text-muted-foreground">
          {published.length
            ? `${published.length} experience${published.length === 1 ? "" : "s"} shared by students, newest first.`
            : `Be the first to share a ${companyName} interview experience.`}
        </p>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>
              <MessageSquarePlus className="w-4 h-4 mr-2" />
              Share Your Interview Experience
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Share your {companyName} interview experience</DialogTitle>
              <DialogDescription>
                Describe the rounds you faced so the next batch knows exactly what to expect.
              </DialogDescription>
            </DialogHeader>
            <ExperienceForm companySlug={companySlug} onSubmitted={() => { setOpen(false); load(); }} />
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <div className="flex justify-center py-10">
          <Loader2 className="w-6 h-6 animate-spin text-primary" />
        </div>
      ) : published.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card/50 p-8 text-center">
          <Users className="w-6 h-6 text-muted-foreground mx-auto mb-3" />
          <p className="text-sm text-muted-foreground">
            No experiences yet. If you've interviewed at {companyName}, your write-up will be the most useful page on the internet for the next candidate.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {published.map((r) => (
            <article key={r.id} className="rounded-2xl border border-border bg-card p-5">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                {!companySlug && <Badge className="capitalize">{r.company_slug.replace(/-/g, " ")}</Badge>}
                <span className="font-semibold text-foreground">{r.display_name?.trim() || "Anonymous"}</span>
                <Badge variant="outline">{r.role}</Badge>
                <Badge variant="outline">Batch {r.batch_year}</Badge>
                <Badge variant="outline" className={outcomeStyles[r.outcome] || ""}>
                  {OUTCOMES.find((o) => o.value === r.outcome)?.label || r.outcome}
                </Badge>
                <span className="ml-auto text-xs text-muted-foreground inline-flex items-center gap-1.5 font-medium">
                  <CalendarDays className="w-3.5 h-3.5" />
                  <time dateTime={r.submitted_at}>{formatDate(r.submitted_at)}</time>
                </span>
              </div>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{r.rounds_description}</p>
              {r.tips && (
                <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 p-3">
                  <p className="text-xs font-bold uppercase tracking-wide text-primary mb-1">Tips</p>
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap">{r.tips}</p>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default InterviewExperiences;
