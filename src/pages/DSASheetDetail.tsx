import { useCallback, useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { dsaSheetsData } from "@/data/dsaSheetsData";
import { ExternalLink, ArrowLeft, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useTrackView } from "@/hooks/useTrackView";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";

const DSASheetDetail = () => {
  const { sheetId } = useParams<{ sheetId: string }>();
  const sheet = dsaSheetsData.find((s) => s.id === sheetId);
  const [filter, setFilter] = useState<"all" | "easy" | "medium" | "hard">("all");
  const [search, setSearch] = useState("");
  const { user } = useAuth();
  const category = `sheet:${sheetId}`;
  const [solved, setSolved] = useState<Set<string>>(new Set());

  const loadSolved = useCallback(async () => {
    if (!user || !sheetId) { setSolved(new Set()); return; }
    const { data } = await supabase
      .from("problem_progress")
      .select("problem_name")
      .eq("firebase_uid", user.id)
      .eq("problem_category", `sheet:${sheetId}`);
    setSolved(new Set((data || []).map((r: any) => r.problem_name)));
  }, [user, sheetId]);

  useEffect(() => { loadSolved(); }, [loadSolved]);

  const toggleSolved = async (name: string, difficulty: string, next: boolean) => {
    if (!user) { toast.error("Sign in to track your progress"); return; }
    setSolved((prev) => {
      const s = new Set(prev);
      if (next) s.add(name); else s.delete(name);
      return s;
    });
    if (next) {
      const { error } = await supabase.from("problem_progress").insert({
        firebase_uid: user.id,
        problem_name: name,
        problem_category: category,
        difficulty,
      });
      if (error) { toast.error("Could not save progress"); loadSolved(); }
    } else {
      const { error } = await supabase
        .from("problem_progress")
        .delete()
        .eq("firebase_uid", user.id)
        .eq("problem_name", name)
        .eq("problem_category", category);
      if (error) { toast.error("Could not update progress"); loadSolved(); }
    }
  };

  useTrackView("dsa_sheet", sheet?.id, sheet?.name);


  if (!sheet) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-32 text-center">
          <h1 className="text-2xl font-bold text-foreground">Sheet not found</h1>
          <Link to="/dsa-sheets" className="text-primary mt-4 inline-block hover:underline">
            ← Back to Sheets
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const filtered = sheet.problems.filter((p) => {
    const matchesDifficulty = filter === "all" || p.difficulty === filter;
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchesDifficulty && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-8">
        <div className="max-w-5xl mx-auto px-4">
          <Link
            to="/dsa-sheets"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Sheets
          </Link>

          <h1 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-3">
            {sheet.name}
          </h1>
          <p className="text-muted-foreground mb-6">{sheet.description}</p>

          <div className="flex flex-wrap items-center gap-4 mb-8">
            <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-sm font-medium">
              {sheet.easy} Easy
            </span>
            <span className="px-3 py-1 rounded-full bg-yellow-500/10 text-yellow-400 text-sm font-medium">
              {sheet.medium} Medium
            </span>
            <span className="px-3 py-1 rounded-full bg-red-500/10 text-red-400 text-sm font-medium">
              {sheet.hard} Hard
            </span>
          </div>

          {/* Progress */}
          <div className="mb-6 rounded-xl border border-border bg-card p-4">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="font-medium text-foreground">
                {sheet.problems.filter((p) => solved.has(p.name)).length} of {sheet.problems.length} solved
              </span>
              <span className="text-muted-foreground">
                {sheet.problems.length
                  ? Math.round((sheet.problems.filter((p) => solved.has(p.name)).length / sheet.problems.length) * 100)
                  : 0}%
              </span>
            </div>
            <Progress
              value={
                sheet.problems.length
                  ? (sheet.problems.filter((p) => solved.has(p.name)).length / sheet.problems.length) * 100
                  : 0
              }
              className="h-2"
            />
            {!user ? (
              <p className="text-xs text-muted-foreground mt-2">
                <Link to="/auth" className="text-primary hover:underline">Sign in</Link> to save your progress and see it on your dashboard.
              </p>
            ) : (
              <p className="text-xs text-muted-foreground mt-2">Progress syncs to your dashboard automatically.</p>
            )}
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            {(["all", "easy", "medium", "hard"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  filter === f
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
            <div className="relative ml-auto w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search problems..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          <p className="text-sm text-muted-foreground mb-4">
            Showing {filtered.length} of {sheet.problems.length} problems
          </p>
        </div>
      </section>

      {/* Problems List */}
      <section className="pb-16">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid gap-3">
            {filtered.map((problem, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 p-2 pl-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-all"
              >
                <Checkbox
                  checked={solved.has(problem.name)}
                  onCheckedChange={(v) => toggleSolved(problem.name, problem.difficulty, !!v)}
                  aria-label={`Mark ${problem.name} solved`}
                />
              <a
                href={problem.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 flex-1 min-w-0 p-2"
              >
                <span className="text-sm font-mono text-muted-foreground w-8 text-right shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className={`font-medium group-hover:text-primary transition-colors flex-1 min-w-0 truncate ${solved.has(problem.name) ? "text-muted-foreground line-through" : "text-foreground"}`}>
                  {problem.name}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-medium shrink-0 ${
                    problem.difficulty === "easy"
                      ? "bg-green-500/10 text-green-400"
                      : problem.difficulty === "medium"
                      ? "bg-yellow-500/10 text-yellow-400"
                      : "bg-red-500/10 text-red-400"
                  }`}
                >
                  {problem.difficulty}
                </span>
                <span className="text-xs text-muted-foreground shrink-0 hidden sm:block">
                  {problem.platform}
                </span>
                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
              </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DSASheetDetail;
