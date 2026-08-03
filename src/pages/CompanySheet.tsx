import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Seo, { breadcrumbLd } from "@/components/Seo";
import { RelatedLinks, practiceHubLinksExcept } from "@/components/RelatedLinks";
import { CalendarDays } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { ExternalLink, Loader2, Lock, ArrowUpDown, Crown } from "lucide-react";
import { toast } from "sonner";
import { getCompanyBySlug } from "@/data/companyDetails";
import {
  SHEET_TYPES, SHEET_LABELS, SheetType, FREE_SHEET, FREE_ROW_LIMIT,
  CompanyProblem, pctToNumber, companyLabel, difficultyClasses,
} from "@/lib/companySheets";

const ROWS_PER_PAGE = 50;

export default function CompanySheet() {
  const { company = "" } = useParams();
  const { user, isPremium } = useAuth();
  const name = companyLabel(company);
  const interviewPage = getCompanyBySlug(company);

  const [available, setAvailable] = useState<SheetType[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [tab, setTab] = useState<SheetType | null>(null);
  const [rows, setRows] = useState<CompanyProblem[]>([]);
  const [loading, setLoading] = useState(true);
  const [rowsLoading, setRowsLoading] = useState(false);
  const [difficulty, setDifficulty] = useState<string>("All");
  const [sortDesc, setSortDesc] = useState(true);
  const [page, setPage] = useState(1);
  const [solved, setSolved] = useState<Set<string>>(new Set());
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  const locked = !isPremium && tab !== null && tab !== FREE_SHEET;

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { data } = await supabase
        .from("companies_index")
        .select("sheet_type, problem_count")
        .eq("company", company);
      const c: Record<string, number> = {};
      (data || []).forEach((r: any) => { c[r.sheet_type] = Number(r.problem_count); });
      const avail = SHEET_TYPES.filter((s) => c[s]);
      setCounts(c);
      setAvailable(avail);
      setTab(avail.includes(FREE_SHEET) ? FREE_SHEET : avail[0] || null);
      setLoading(false);
    })();
  }, [company]);

  useEffect(() => {
    if (!tab) return;
    (async () => {
      setRowsLoading(true);
      setPage(1);
      const isLocked = !isPremium && tab !== FREE_SHEET;
      let q = supabase
        .from("company_problems")
        .select("id, problem_id, title, url, difficulty, acceptance_pct, frequency_pct, last_updated")
        .eq("company", company)
        .eq("sheet_type", tab)
        .order("frequency_pct", { ascending: false });
      if (isLocked) q = q.limit(FREE_ROW_LIMIT);
      else q = q.limit(5000);
      const { data } = await q;
      const fetched = (data || []) as (CompanyProblem & { last_updated?: string })[];
      setRows(fetched as CompanyProblem[]);
      const newest = fetched
        .map((r) => r.last_updated)
        .filter(Boolean)
        .sort()
        .pop();
      setLastUpdated(newest || null);
      setRowsLoading(false);
    })();
  }, [company, tab, isPremium]);

  useEffect(() => {
    if (!user) { setSolved(new Set()); return; }
    (async () => {
      const { data } = await supabase
        .from("user_problem_progress")
        .select("problem_id")
        .eq("user_id", user.id)
        .eq("company", company);
      setSolved(new Set((data || []).map((r: any) => r.problem_id)));
    })();
  }, [user, company]);

  const toggleSolved = async (problemId: string, next: boolean) => {
    if (!user) { toast.error("Sign in to track your progress"); return; }
    setSolved((prev) => {
      const s = new Set(prev);
      next ? s.add(problemId) : s.delete(problemId);
      return s;
    });
    if (next) {
      const { error } = await supabase
        .from("user_problem_progress")
        .upsert({ user_id: user.id, problem_id: problemId, company, solved: true }, { onConflict: "user_id,problem_id" });
      if (error) toast.error("Could not save progress");
    } else {
      await supabase.from("user_problem_progress").delete().eq("user_id", user.id).eq("problem_id", problemId);
    }
  };

  const visibleRows = useMemo(() => {
    let r = rows;
    if (difficulty !== "All") r = r.filter((p) => (p.difficulty || "").toLowerCase() === difficulty.toLowerCase());
    return [...r].sort((a, b) => {
      const diff = pctToNumber(b.frequency_pct) - pctToNumber(a.frequency_pct);
      return sortDesc ? diff : -diff;
    });
  }, [rows, difficulty, sortDesc]);

  const pageRows = visibleRows.slice((page - 1) * ROWS_PER_PAGE, page * ROWS_PER_PAGE);
  const totalPages = Math.max(1, Math.ceil(visibleRows.length / ROWS_PER_PAGE));
  const totalForSheet = tab ? counts[tab] || rows.length : 0;
  const solvedInSheet = rows.filter((r) => solved.has(r.problem_id)).length;

  const jsonLd = [
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Company Sheets", path: "/leetcode-premium-company-wise-sheet" },
      { name, path: `/leetcode-premium-company-wise-sheet/${company}` },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `${name} LeetCode Interview Questions`,
      numberOfItems: counts["all"] || rows.length,
      itemListElement: rows.slice(0, 20).map((r, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: r.title,
        url: r.url || undefined,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: `How many LeetCode questions does ${name} ask?`,
          acceptedAnswer: { "@type": "Answer", text: `${counts["all"] || rows.length} LeetCode questions have been reported in ${name} interviews across all time periods.` },
        },
        {
          "@type": "Question",
          name: `Which ${name} questions should I practise first?`,
          acceptedAnswer: { "@type": "Answer", text: `Start with the "Last 30 Days" sheet sorted by frequency — those are the questions most recently and most often asked at ${name}.` },
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={`${name} LeetCode Questions — Company-wise DSA Sheet`}
        description={`Practice the ${counts["all"] || ""} LeetCode questions asked in ${name} interviews. Filter by last 30 days, 3 months, 6 months or all time, sorted by frequency.`}
        path={`/leetcode-premium-company-wise-sheet/${company}`}
        noindex={!loading && (counts["all"] || rows.length) < 10}
        jsonLd={jsonLd}
      />
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-10">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground mb-4">
          <Link to="/" className="hover:text-primary">Home</Link> <span className="mx-1">›</span>
          <Link to="/leetcode-premium-company-wise-sheet" className="hover:text-primary">Company Sheets</Link>
          <span className="mx-1">›</span>
          <span className="text-foreground">{name}</span>
        </nav>

        <div className="flex flex-wrap items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center text-xl font-bold">
            {name.charAt(0).toUpperCase()}
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            {name} Interview Questions — Practice Sheet
          </h1>
        </div>
        {lastUpdated && (
          <p className="text-xs text-muted-foreground mt-2 inline-flex items-center gap-1.5">
            <CalendarDays className="w-3.5 h-3.5" />
            Last updated:{" "}
            <time dateTime={lastUpdated}>
              {new Date(lastUpdated).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
            </time>
          </p>
        )}
        <br />
        {interviewPage && (
          <Link to={`/company-problems/${company}`} className="text-sm text-primary hover:underline">
            See {name}'s interview process & topic-wise problems →
          </Link>
        )}

        {/* Progress */}
        <div className="mt-6 mb-6 rounded-xl border border-border bg-card p-4">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="font-medium text-foreground">
              {solvedInSheet} of {rows.length} solved{tab ? ` · ${SHEET_LABELS[tab]}` : ""}
            </span>
            <span className="text-muted-foreground">
              {rows.length ? Math.round((solvedInSheet / rows.length) * 100) : 0}%
            </span>
          </div>
          <Progress value={rows.length ? (solvedInSheet / rows.length) * 100 : 0} className="h-2" />
          {!user && <p className="text-xs text-muted-foreground mt-2">Sign in to save your progress.</p>}
        </div>

        {loading ? (
          <div className="flex justify-center py-24"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
        ) : available.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground mb-4">No sheets found for this company.</p>
            <Link to="/leetcode-premium-company-wise-sheet"><Button variant="outline">Browse all companies</Button></Link>
          </div>
        ) : (
          <>
            {/* Sheet tabs */}
            <div className="flex flex-wrap gap-2 mb-4">
              {available.map((s) => (
                <button
                  key={s}
                  onClick={() => setTab(s)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors ${
                    tab === s ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground border-border hover:border-primary/50"
                  }`}
                >
                  {SHEET_LABELS[s]} <span className="opacity-70">({counts[s]})</span>
                  {!isPremium && s !== FREE_SHEET && <Lock className="inline w-3 h-3 ml-1" />}
                </button>
              ))}
            </div>

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
              {["All", "Easy", "Medium", "Hard"].map((d) => (
                <Button key={d} size="sm" variant={difficulty === d ? "default" : "outline"} onClick={() => { setDifficulty(d); setPage(1); }}>
                  {d}
                </Button>
              ))}
              <Button size="sm" variant="ghost" onClick={() => setSortDesc((v) => !v)} className="ml-auto">
                <ArrowUpDown className="w-3.5 h-3.5 mr-1" />
                Frequency {sortDesc ? "high → low" : "low → high"}
              </Button>
            </div>

            {/* Table */}
            {rowsLoading ? (
              <div className="flex justify-center py-16"><Loader2 className="w-6 h-6 animate-spin text-primary" /></div>
            ) : (
              <div className="rounded-xl border border-border overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-secondary/50">
                      <tr className="text-left text-xs uppercase text-muted-foreground">
                        <th className="p-3 w-10"></th>
                        <th className="p-3">Problem</th>
                        <th className="p-3 w-24">Difficulty</th>
                        <th className="p-3 w-24">Acceptance</th>
                        <th className="p-3 w-24">Frequency</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pageRows.map((p) => (
                        <tr key={p.id} className="border-t border-border hover:bg-secondary/30">
                          <td className="p-3">
                            <Checkbox
                              checked={solved.has(p.problem_id)}
                              onCheckedChange={(v) => toggleSolved(p.problem_id, !!v)}
                              aria-label={`Mark ${p.title} solved`}
                            />
                          </td>
                          <td className="p-3">
                            <a
                              href={p.url || "#"}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-1.5 hover:text-primary ${solved.has(p.problem_id) ? "text-muted-foreground line-through" : "text-foreground"}`}
                            >
                              {p.title}
                              <ExternalLink className="w-3 h-3 opacity-60" />
                            </a>
                          </td>
                          <td className="p-3">
                            <span className={`px-2 py-0.5 rounded-full text-xs border ${difficultyClasses(p.difficulty)}`}>
                              {p.difficulty || "—"}
                            </span>
                          </td>
                          <td className="p-3 text-muted-foreground">{p.acceptance_pct || "—"}</td>
                          <td className="p-3 text-muted-foreground">{p.frequency_pct || "—"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Locked overlay */}
                {locked && (
                  <div className="relative">
                    <div className="pointer-events-none select-none blur-sm opacity-60 p-3 space-y-3" aria-hidden="true">
                      {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="h-5 rounded bg-secondary" />
                      ))}
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center p-4">
                      <div className="rounded-xl border border-primary/30 bg-card/95 backdrop-blur px-5 py-4 text-center shadow-lg max-w-sm">
                        <Crown className="w-5 h-5 text-primary mx-auto mb-2" />
                        <p className="text-sm font-semibold text-foreground mb-1">
                          {Math.max(0, totalForSheet - FREE_ROW_LIMIT)} more questions locked
                        </p>
                        <p className="text-xs text-muted-foreground mb-3">
                          Unlock the full {tab ? SHEET_LABELS[tab] : ""} sheet for {name} with Premium.
                        </p>
                        <Link to="/premium-vault">
                          <Button size="sm">Unlock full sheet with Premium</Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Pagination */}
            {!locked && totalPages > 1 && (
              <div className="flex items-center justify-center gap-3 mt-6">
                <Button size="sm" variant="outline" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>Previous</Button>
                <span className="text-sm text-muted-foreground">Page {page} of {totalPages}</span>
                <Button size="sm" variant="outline" disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}>Next</Button>
              </div>
            )}
          </>
        )}
        <RelatedLinks links={practiceHubLinksExcept("/leetcode-premium-company-wise-sheet")} />
      </main>
      <Footer />
    </div>
  );
}
