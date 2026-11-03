import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Trophy,
  Instagram,
  Code2,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Share2,
  IndianRupee,
  UserCheck,
  Send,
  ListFilter,
  Loader2,
} from "lucide-react";
import {
  submitChallenge,
  getMySubmissions,
  getReelPoolProgress,
  adminListSubmissions,
  adminUpdateSubmission,
  REEL_POOL_TOTAL,
} from "@/lib/challenges.functions";

type SubmissionRow = {
  id: string;
  challenge_type: "frontend" | "reel";
  name: string;
  email?: string;
  fields: Record<string, string>;
  status: "pending" | "approved" | "rejected" | "paid";
  verified_views: number | null;
  payout_amount: number | null;
  created_at: string;
};

const REEL_TIERS = [
  { views: "5,000 views", amount: "₹250" },
  { views: "10,000 views", amount: "₹500" },
  { views: "50,000 views", amount: "₹1,000" },
  { views: "100,000 views", amount: "₹2,000" },
];

const FRONTEND_RULES = [
  "Original work only — no copied templates or themes.",
  "Your GitHub repository must be public.",
  "The live demo link must be working.",
  "One submission per person.",
  "The CodeStudio team's decision is final.",
];

const REEL_RULES = [
  "Content must be original, honest and not misleading — no fake claims about placements or guarantees.",
  "Views must be organic. Bought or fake views lead to disqualification.",
  "The reel must stay public for at least 30 days.",
  "The team verifies views using Instagram Insights screenshots or a screen recording.",
  "The reel must carry a clear paid-partnership or #ad label.",
  "CodeStudio may remove the reel from promotion if it breaks the rules.",
];

const FAQS = [
  {
    q: "Who can join the challenges?",
    a: "Any student or developer with a CodeStudio account can join. Just log in, pick a challenge and submit your entry before the challenge closes.",
  },
  {
    q: "How is the Frontend Builder winner chosen?",
    a: "Winners are chosen by the CodeStudio team based on creativity, design, interactivity and code quality. The team's decision is final.",
  },
  {
    q: "How do reel payouts work?",
    a: "Payout is based on the highest tier your reel reaches — tiers are not added together. For example, a reel with 60,000 views earns ₹1,000, not ₹250 + ₹500 + ₹1,000. Rewards are paid until the ₹10,000 pool is used up.",
  },
  {
    q: "How are my reel views verified?",
    a: "The team checks views using Instagram Insights screenshots or a screen recording before any payout is made. Bought or fake views lead to disqualification.",
  },
  {
    q: "When and how do I get paid?",
    a: "Once your submission is verified and marked as paid, the reward is sent to the UPI ID you provided (for reels) or after the team contacts you (for the frontend challenge).",
  },
  {
    q: "Can I submit more than once?",
    a: "The Frontend Builder Challenge allows one submission per person. For the Reel Challenge, each reel link can be submitted only once.",
  },
];

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

function StatusTag({ status }: { status: SubmissionRow["status"] }) {
  const styles: Record<string, string> = {
    pending: "border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400",
    approved: "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    rejected: "border-destructive/40 bg-destructive/10 text-destructive",
    paid: "border-primary/40 bg-primary/10 text-primary",
  };
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${styles[status]}`}>
      {status}
    </span>
  );
}

function RulesAccordion({ id, rules }: { id: string; rules: string[] }) {
  return (
    <Accordion type="single" collapsible>
      <AccordionItem value={id} className="border-border">
        <AccordionTrigger className="text-sm font-medium">Rules & fair play</AccordionTrigger>
        <AccordionContent>
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
            {rules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

function FrontendForm({ onDone }: { onDone: () => void }) {
  const { toast } = useToast();
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    project_title: "",
    idea_description: "",
    github_link: "",
    demo_link: "",
    tech_stack: "",
    confirm_own_work: false,
  });

  const set = (key: keyof typeof form, value: string | boolean) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.github_link.startsWith("https://github.com/")) {
      toast({ title: "GitHub link must start with https://github.com/", variant: "destructive" });
      return;
    }
    if (!form.demo_link.startsWith("https://")) {
      toast({ title: "Live demo link must be a valid https URL", variant: "destructive" });
      return;
    }
    setBusy(true);
    try {
      await submitChallenge({ data: { challenge_type: "frontend", ...form } });
      setSuccess(true);
      onDone();
    } catch (err) {
      toast({
        title: "Submission failed",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "destructive",
      });
    } finally {
      setBusy(false);
    }
  };

  if (success) {
    return (
      <div className="flex items-start gap-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
        <div>
          <p className="font-medium text-foreground">Submission received!</p>
          <p className="text-sm text-muted-foreground">
            Your entry is saved and now shows as <span className="font-medium">pending</span> in "My submissions" below.
            Winners are chosen by the CodeStudio team based on creativity, design, interactivity and code quality.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="fe-name" className="text-sm font-medium">Full name</label>
          <Input id="fe-name" required maxLength={100} value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Your full name" />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="fe-email" className="text-sm font-medium">Email</label>
          <Input id="fe-email" type="email" required maxLength={255} value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" />
        </div>
      </div>
      <div className="space-y-1.5">
        <label htmlFor="fe-title" className="text-sm font-medium">Project title</label>
        <Input id="fe-title" required maxLength={120} value={form.project_title} onChange={(e) => set("project_title", e.target.value)} placeholder="Name of your project" />
      </div>
      <div className="space-y-1.5">
        <label htmlFor="fe-idea" className="text-sm font-medium">Short description of the idea</label>
        <Textarea
          id="fe-idea"
          required
          maxLength={300}
          rows={3}
          value={form.idea_description}
          onChange={(e) => set("idea_description", e.target.value)}
          placeholder="What does your page do? What makes it interesting? (max 300 characters)"
        />
        <p className="text-xs text-muted-foreground text-right">{form.idea_description.length}/300</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="fe-github" className="text-sm font-medium">GitHub repository link</label>
          <Input id="fe-github" type="url" required value={form.github_link} onChange={(e) => set("github_link", e.target.value)} placeholder="https://github.com/you/project" />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="fe-demo" className="text-sm font-medium">Live demo link</label>
          <Input id="fe-demo" type="url" required value={form.demo_link} onChange={(e) => set("demo_link", e.target.value)} placeholder="https://your-demo.com" />
        </div>
      </div>
      <div className="space-y-1.5">
        <label htmlFor="fe-stack" className="text-sm font-medium">Tech stack used <span className="text-muted-foreground">(optional)</span></label>
        <Input id="fe-stack" maxLength={200} value={form.tech_stack} onChange={(e) => set("tech_stack", e.target.value)} placeholder="React, Tailwind, Framer Motion…" />
      </div>
      <label htmlFor="fe-confirm" className="flex items-start gap-2.5 text-sm text-muted-foreground cursor-pointer">
        <Checkbox id="fe-confirm" checked={form.confirm_own_work} onCheckedChange={(v) => set("confirm_own_work", v === true)} required className="mt-0.5" />
        I built this myself and agree to the challenge rules.
      </label>
      <button
        type="submit"
        disabled={busy || !form.confirm_own_work}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        Submit entry
      </button>
    </form>
  );
}

function ReelForm({ onDone }: { onDone: () => void }) {
  const { toast } = useToast();
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    instagram_username: "",
    reel_link: "",
    upi_id: "",
    confirm_ad_label: false,
    confirm_rules: false,
  });

  const set = (key: keyof typeof form, value: string | boolean) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.reel_link.includes("instagram.com/reel") && !form.reel_link.includes("instagram.com/p")) {
      toast({ title: "Link must be an Instagram reel or post", variant: "destructive" });
      return;
    }
    setBusy(true);
    try {
      await submitChallenge({ data: { challenge_type: "reel", ...form } });
      setSuccess(true);
      onDone();
    } catch (err) {
      toast({
        title: "Submission failed",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "destructive",
      });
    } finally {
      setBusy(false);
    }
  };

  if (success) {
    return (
      <div className="flex items-start gap-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
        <div>
          <p className="font-medium text-foreground">Reel submitted!</p>
          <p className="text-sm text-muted-foreground">
            Your entry is saved. The team checks your views (via Instagram Insights screenshots or a screen
            recording) before any payout is made. Keep the reel public for at least 30 days.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="re-name" className="text-sm font-medium">Full name</label>
          <Input id="re-name" required maxLength={100} value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Your full name" />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="re-email" className="text-sm font-medium">Email</label>
          <Input id="re-email" type="email" required maxLength={255} value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="re-username" className="text-sm font-medium">Instagram username</label>
          <Input id="re-username" required maxLength={60} value={form.instagram_username} onChange={(e) => set("instagram_username", e.target.value)} placeholder="@yourhandle" />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="re-upi" className="text-sm font-medium">UPI ID for payout</label>
          <Input id="re-upi" required maxLength={60} value={form.upi_id} onChange={(e) => set("upi_id", e.target.value)} placeholder="yourname@upi" />
        </div>
      </div>
      <div className="space-y-1.5">
        <label htmlFor="re-link" className="text-sm font-medium">Instagram reel link</label>
        <Input id="re-link" type="url" required value={form.reel_link} onChange={(e) => set("reel_link", e.target.value)} placeholder="https://www.instagram.com/reel/…" />
      </div>
      <label htmlFor="re-ad" className="flex items-start gap-2.5 text-sm text-muted-foreground cursor-pointer">
        <Checkbox id="re-ad" checked={form.confirm_ad_label} onCheckedChange={(v) => set("confirm_ad_label", v === true)} required className="mt-0.5" />
        I added the paid partnership or #ad label as required.
      </label>
      <label htmlFor="re-rules" className="flex items-start gap-2.5 text-sm text-muted-foreground cursor-pointer">
        <Checkbox id="re-rules" checked={form.confirm_rules} onCheckedChange={(v) => set("confirm_rules", v === true)} required className="mt-0.5" />
        I agree to the challenge rules.
      </label>
      <button
        type="submit"
        disabled={busy || !form.confirm_ad_label || !form.confirm_rules}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        Submit reel
      </button>
    </form>
  );
}

function AdminPanel() {
  const { toast } = useToast();
  const [rows, setRows] = useState<SubmissionRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [drafts, setDrafts] = useState<Record<string, { views: string; payout: string }>>({});
  const [savingId, setSavingId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminListSubmissions({
        data: {
          challenge_type: typeFilter === "all" ? undefined : (typeFilter as "frontend" | "reel"),
          status: statusFilter === "all" ? undefined : (statusFilter as SubmissionRow["status"]),
        },
      });
      setRows(res.submissions as SubmissionRow[]);
    } catch {
      toast({ title: "Could not load submissions", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }, [typeFilter, statusFilter, toast]);

  useEffect(() => {
    load();
  }, [load]);

  const update = async (id: string, status: SubmissionRow["status"]) => {
    const draft = drafts[id] ?? { views: "", payout: "" };
    setSavingId(id);
    try {
      await adminUpdateSubmission({
        data: {
          id,
          status,
          verified_views: draft.views === "" ? null : Number(draft.views),
          payout_amount: draft.payout === "" ? null : Number(draft.payout),
        },
      });
      toast({ title: `Marked as ${status}` });
      await load();
    } catch (err) {
      toast({
        title: "Update blocked",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "destructive",
      });
    } finally {
      setSavingId(null);
    }
  };

  return (
    <section className="mx-auto mt-14 max-w-6xl px-4" aria-labelledby="admin-heading">
      <div className="rounded-2xl border border-border bg-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="admin-heading" className="flex items-center gap-2 text-xl font-bold text-foreground">
            <ShieldCheck className="h-5 w-5 text-primary" /> All submissions (owner only)
          </h2>
          <div className="flex items-center gap-2">
            <ListFilter className="h-4 w-4 text-muted-foreground" />
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-36" aria-label="Filter by challenge">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All challenges</SelectItem>
                <SelectItem value="frontend">Frontend</SelectItem>
                <SelectItem value="reel">Reel</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-32" aria-label="Filter by status">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All statuses</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {loading ? (
          <div className="mt-6 space-y-3">
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} className="h-16 w-full rounded-xl" />
            ))}
          </div>
        ) : rows.length === 0 ? (
          <p className="mt-6 text-sm text-muted-foreground">No submissions match these filters yet.</p>
        ) : (
          <ul className="mt-6 space-y-4">
            {rows.map((row) => {
              const draft = drafts[row.id] ?? { views: String(row.verified_views ?? ""), payout: String(row.payout_amount ?? "") };
              return (
                <li key={row.id} className="rounded-xl border border-border bg-background p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-medium text-foreground">
                        {row.name} <span className="text-sm font-normal text-muted-foreground">· {row.email}</span>
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {row.challenge_type === "frontend" ? "Frontend Builder" : "Reel Challenge"} · {new Date(row.created_at).toLocaleString("en-IN")}
                      </p>
                    </div>
                    <StatusTag status={row.status} />
                  </div>
                  <div className="mt-2 break-all text-sm text-muted-foreground">
                    {row.challenge_type === "frontend" ? (
                      <>
                        <p><span className="font-medium text-foreground">{row.fields.project_title}</span> — {row.fields.idea_description}</p>
                        <p>Repo: {row.fields.github_link} · Demo: {row.fields.demo_link}{row.fields.tech_stack ? ` · Stack: ${row.fields.tech_stack}` : ""}</p>
                      </>
                    ) : (
                      <p>@{row.fields.instagram_username} · {row.fields.reel_link} · UPI: {row.fields.upi_id}</p>
                    )}
                  </div>
                  <div className="mt-3 flex flex-wrap items-end gap-2">
                    {row.challenge_type === "reel" && (
                      <>
                        <div className="space-y-1">
                          <label htmlFor={`views-${row.id}`} className="text-xs text-muted-foreground">Verified views</label>
                          <Input
                            id={`views-${row.id}`}
                            type="number"
                            min={0}
                            className="w-32"
                            value={draft.views}
                            onChange={(e) => setDrafts((d) => ({ ...d, [row.id]: { ...draft, views: e.target.value } }))}
                          />
                        </div>
                        <div className="space-y-1">
                          <label htmlFor={`payout-${row.id}`} className="text-xs text-muted-foreground">Payout (₹)</label>
                          <Input
                            id={`payout-${row.id}`}
                            type="number"
                            min={0}
                            className="w-28"
                            value={draft.payout}
                            onChange={(e) => setDrafts((d) => ({ ...d, [row.id]: { ...draft, payout: e.target.value } }))}
                          />
                        </div>
                      </>
                    )}
                    {(["approved", "rejected", "paid"] as const).map((s) => (
                      <button
                        key={s}
                        type="button"
                        disabled={savingId === row.id}
                        onClick={() => update(row.id, s)}
                        className="rounded-lg border border-border px-3 py-2 text-xs font-semibold capitalize text-foreground transition hover:bg-accent disabled:opacity-50"
                      >
                        {savingId === row.id ? "…" : `Mark ${s}`}
                      </button>
                    ))}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}

export default function Challenges() {
  const { user, isOwner, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const [openForm, setOpenForm] = useState<"frontend" | "reel" | null>(null);
  const [mySubs, setMySubs] = useState<SubmissionRow[] | null>(null);
  const [pool, setPool] = useState<{ paid: number; total: number } | null>(null);

  const loadMine = useCallback(async () => {
    if (!user) {
      setMySubs(null);
      return;
    }
    try {
      const res = await getMySubmissions();
      setMySubs(res.submissions as SubmissionRow[]);
    } catch {
      setMySubs([]);
    }
  }, [user]);

  useEffect(() => {
    loadMine();
  }, [loadMine]);

  useEffect(() => {
    getReelPoolProgress().then(setPool).catch(() => setPool({ paid: 0, total: REEL_POOL_TOTAL }));
  }, []);

  const poolPct = useMemo(
    () => (pool ? Math.min(100, Math.round((pool.paid / pool.total) * 100)) : 0),
    [pool],
  );

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const share = async () => {
    const url = `${window.location.origin}/challenges`;
    try {
      await navigator.clipboard.writeText(url);
      toast({ title: "Link copied", description: "Share this challenge with your friends." });
    } catch {
      toast({ title: url });
    }
  };

  const joinButton = (type: "frontend" | "reel") =>
    authLoading ? (
      <Skeleton className="h-10 w-full rounded-xl" />
    ) : user ? (
      <button
        type="button"
        onClick={() => setOpenForm(openForm === type ? null : type)}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
      >
        <Send className="h-4 w-4" />
        {openForm === type ? "Close form" : "Join / Submit"}
      </button>
    ) : (
      <Link
        to="/auth"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
      >
        <UserCheck className="h-4 w-4" />
        Log in to submit
      </Link>
    );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <PageHero
        eyebrow="CodeStudio Challenges"
        badge="LIVE"
        title="Build. Create."
        highlight="Get Paid."
        subtitle="Join CodeStudio challenges, show your skills and earn real rewards."
        chips={[
          { icon: Code2, label: "₹500 Frontend Builder" },
          { icon: Instagram, label: "₹10,000 Reel Pool" },
          { icon: Trophy, label: "Real cash rewards" },
        ]}
      >
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => scrollTo("frontend-challenge")}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          >
            <Code2 className="h-4 w-4" /> Frontend Challenge
          </button>
          <button
            type="button"
            onClick={() => scrollTo("reel-challenge")}
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition hover:bg-accent"
          >
            <Instagram className="h-4 w-4" /> Reel Challenge
          </button>
          <button
            type="button"
            onClick={share}
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-muted-foreground transition hover:bg-accent hover:text-foreground"
            aria-label="Share this challenge"
          >
            <Share2 className="h-4 w-4" /> Share
          </button>
        </div>
      </PageHero>

      {/* Challenges */}
      <section className="mx-auto max-w-6xl px-4 py-14" aria-labelledby="challenges-heading">
        <h2 id="challenges-heading" className="sr-only">Challenges</h2>
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Challenge 1: Frontend Builder */}
          <article
            id="frontend-challenge"
            className="scroll-mt-24 rounded-2xl border border-border bg-card p-6 shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <Badge className="border-primary/40 bg-primary/10 text-primary hover:bg-primary/10">
                <IndianRupee className="mr-1 h-3.5 w-3.5" /> Prize: ₹500
              </Badge>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Open
              </span>
            </div>
            <h3 className="mt-4 flex items-center gap-2 text-xl font-bold text-foreground">
              <Code2 className="h-5 w-5 text-primary" /> ₹500 Frontend Builder Challenge
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Build an interactive, good-looking frontend page around any new idea of your own. ₹500 goes to the
              winning submission.
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Winners are chosen by the CodeStudio team based on creativity, design, interactivity and code quality.
            </p>
            <div className="mt-4">
              <RulesAccordion id="frontend-rules" rules={FRONTEND_RULES} />
            </div>
            <div className="mt-4">{joinButton("frontend")}</div>
            {user && openForm === "frontend" && (
              <div className="mt-5 border-t border-border pt-5">
                <FrontendForm onDone={loadMine} />
              </div>
            )}
          </article>

          {/* Challenge 2: Reel */}
          <article
            id="reel-challenge"
            className="scroll-mt-24 rounded-2xl border border-border bg-card p-6 shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <Badge className="border-primary/40 bg-primary/10 text-primary hover:bg-primary/10">
                <IndianRupee className="mr-1 h-3.5 w-3.5" /> Reward pool: ₹10,000
              </Badge>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Open
              </span>
            </div>
            <h3 className="mt-4 flex items-center gap-2 text-xl font-bold text-foreground">
              <Instagram className="h-5 w-5 text-primary" /> ₹10,000 Reel Challenge
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Create a reel promoting CodeStudio and earn money based on the views it gets.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {REEL_TIERS.map((tier) => (
                <div key={tier.views} className="rounded-xl border border-border bg-background p-3 text-center">
                  <p className="text-xs text-muted-foreground">{tier.views}</p>
                  <p className="mt-1 text-sm font-bold text-foreground">{tier.amount}</p>
                </div>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Payout is based on the highest tier your reel reaches. Tiers are not added together. Rewards are paid
              until the ₹10,000 pool is used up.
            </p>

            <div className="mt-4 rounded-xl border border-border bg-background p-3">
              {pool ? (
                <>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-foreground">
                      {inr(pool.paid)} of {inr(pool.total)} paid
                    </span>
                    <span className="text-muted-foreground">{poolPct}%</span>
                  </div>
                  <Progress value={poolPct} className="mt-2 h-2" aria-label="Reel reward pool progress" />
                </>
              ) : (
                <Skeleton className="h-8 w-full rounded-lg" />
              )}
            </div>

            <div className="mt-4">
              <RulesAccordion id="reel-rules" rules={REEL_RULES} />
            </div>
            <div className="mt-4">{joinButton("reel")}</div>
            {user && openForm === "reel" && (
              <div className="mt-5 border-t border-border pt-5">
                <ReelForm onDone={loadMine} />
              </div>
            )}
          </article>
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-border bg-card/50" aria-labelledby="how-heading">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 id="how-heading" className="text-center text-2xl font-bold text-foreground">How it works</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { icon: UserCheck, step: "1. Join", body: "Log in to your CodeStudio account and pick a challenge." },
              { icon: Send, step: "2. Submit", body: "Send your project or reel through the submission form." },
              { icon: IndianRupee, step: "3. Get verified & paid", body: "The team verifies your entry and pays out the reward." },
            ].map(({ icon: Icon, step, body }) => (
              <div key={step} className="rounded-2xl border border-border bg-card p-5 text-center">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="mt-3 font-semibold text-foreground">{step}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* My submissions */}
      {user && (
        <section className="mx-auto max-w-6xl px-4 py-14" aria-labelledby="my-subs-heading">
          <h2 id="my-subs-heading" className="flex items-center gap-2 text-2xl font-bold text-foreground">
            <Sparkles className="h-5 w-5 text-primary" /> My submissions
          </h2>
          {mySubs === null ? (
            <div className="mt-6 space-y-3">
              {[0, 1].map((i) => (
                <Skeleton key={i} className="h-16 w-full rounded-xl" />
              ))}
            </div>
          ) : mySubs.length === 0 ? (
            <p className="mt-4 rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
              You haven't submitted anything yet. Join a challenge above to get started.
            </p>
          ) : (
            <ul className="mt-6 space-y-3">
              {mySubs.map((sub) => (
                <li
                  key={sub.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-4"
                >
                  <div>
                    <p className="font-medium text-foreground">
                      {sub.challenge_type === "frontend" ? sub.fields.project_title : `@${sub.fields.instagram_username}`}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {sub.challenge_type === "frontend" ? "Frontend Builder Challenge" : "Reel Challenge"} ·{" "}
                      {new Date(sub.created_at).toLocaleDateString("en-IN")}
                      {sub.payout_amount != null && sub.payout_amount > 0 ? ` · Payout: ${inr(sub.payout_amount)}` : ""}
                    </p>
                  </div>
                  <StatusTag status={sub.status} />
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 pb-14" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="text-center text-2xl font-bold text-foreground">Frequently asked questions</h2>
        <Accordion type="single" collapsible className="mt-6 rounded-2xl border border-border bg-card px-5">
          {FAQS.map((faq, i) => (
            <AccordionItem key={faq.q} value={`faq-${i}`} className="border-border">
              <AccordionTrigger className="text-left text-sm font-medium">{faq.q}</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* Fair play note */}
      <section className="mx-auto max-w-3xl px-4 pb-16" aria-labelledby="fairplay-heading">
        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 id="fairplay-heading" className="flex items-center gap-2 font-semibold text-foreground">
            <ShieldCheck className="h-5 w-5 text-primary" /> Rules & fair play
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            CodeStudio can stop or change a challenge at any time and can reject submissions that break the rules.
            Rewards are paid only after verification, and the team's decision on winners and payouts is final. Keep it
            honest — original work, organic views and clear ad labels keep the challenges fair for everyone.
          </p>
        </div>
      </section>

      {isOwner && <AdminPanel />}
      <div className="pb-10" />
      <Footer />
    </div>
  );
}
