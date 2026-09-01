import { useMemo, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ExternalLink, LayoutGrid, Rows3, Search, Shuffle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import {
  ALL_COMPANIES,
  ALL_PLATFORMS,
  patternName,
  patternsFor,
  problemsFor,
  hasEditorial,
  type Problem,
  type Sheet,
} from "@/data/interview90";
import type { Interview90Api } from "@/hooks/useInterview90";
import { BookmarkIcon, DifficultyBadge, PatternChip, StatusIcon, statusLabel } from "./shared";
import { PatternCard } from "./PatternCard";

const sheetSegment = (s: Sheet) => (s === "array" ? "arrays" : "strings");

const SELECT =
  "rounded-lg border border-border bg-card px-2.5 py-2 text-xs font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40";

export function SheetTable({ sheet, api }: { sheet: Sheet; api: Interview90Api }) {
  const navigate = useNavigate();
  const all = problemsFor(sheet);
  const patterns = patternsFor(sheet);

  const [search, setSearch] = useState("");
  const [pattern, setPattern] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [status, setStatus] = useState("all");
  const [platform, setPlatform] = useState("all");
  const [company, setCompany] = useState("all");
  const [sort, setSort] = useState("sheet");
  const [view, setView] = useState<"table" | "patterns">("table");

  const done = all.filter((p) => api.get(p.id).status === "completed").length;
  const pct = all.length ? Math.round((done / all.length) * 100) : 0;

  const openProblem = (p: Problem) =>
    navigate({
      to: "/practice/interview-90/$sheet/$slug",
      params: { sheet: sheetSegment(p.sheet), slug: p.slug },
    });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = all.filter((p) => {
      const st = api.get(p.id);
      const due = api.isRevisionDue(p.id) && st.status === "completed";
      if (q && !p.title.toLowerCase().includes(q) && !patternName(p.pattern).toLowerCase().includes(q)) return false;
      if (pattern !== "all" && p.pattern !== pattern && !p.alsoAppearsIn?.includes(pattern)) return false;
      if (difficulty !== "all" && p.difficulty !== difficulty) return false;
      if (platform !== "all" && p.platform !== platform) return false;
      if (company !== "all" && !p.companyTags.some((c) => c.toLowerCase().includes(company.toLowerCase()))) return false;
      if (status === "revision") return due;
      if (status !== "all" && st.status !== status) return false;
      return true;
    });

    const order = ["easy", "medium", "hard"];
    const sorted = [...list];
    if (sort === "difficulty") sorted.sort((a, b) => order.indexOf(a.difficulty) - order.indexOf(b.difficulty));
    else if (sort === "pattern") sorted.sort((a, b) => patternName(a.pattern).localeCompare(patternName(b.pattern)));
    else if (sort === "updated")
      sorted.sort((a, b) => (api.get(b.id).lastAttemptedAt ?? "").localeCompare(api.get(a.id).lastAttemptedAt ?? ""));
    else if (sort === "bookmarked")
      sorted.sort((a, b) => Number(!!api.get(b.id).bookmarked) - Number(!!api.get(a.id).bookmarked));
    else sorted.sort((a, b) => a.number - b.number);
    return sorted;
  }, [all, api, search, pattern, difficulty, status, platform, company, sort]);

  const pickRandom = () => {
    const p = api.randomUnsolved(sheet);
    if (p) openProblem(p);
  };

  return (
    <div>
      {/* Progress header */}
      <div className="mb-6 rounded-2xl border border-border bg-card/80 p-5 backdrop-blur">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold text-foreground">
            {sheet === "array" ? "Array Sheet" : "String Sheet"} — {done} of {all.length} Solved ({pct}%)
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={pickRandom}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border px-3 py-2 text-xs font-semibold text-foreground hover:border-primary"
            >
              <Shuffle className="h-3.5 w-3.5" /> Pick Random Unsolved
            </button>
            <div className="inline-flex overflow-hidden rounded-xl border border-border" role="group" aria-label="View mode">
              <button
                onClick={() => setView("table")}
                aria-pressed={view === "table"}
                className={cn("inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold", view === "table" ? "bg-primary text-primary-foreground" : "text-muted-foreground")}
              >
                <Rows3 className="h-3.5 w-3.5" /> Table View
              </button>
              <button
                onClick={() => setView("patterns")}
                aria-pressed={view === "patterns"}
                className={cn("inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold", view === "patterns" ? "bg-primary text-primary-foreground" : "text-muted-foreground")}
              >
                <LayoutGrid className="h-3.5 w-3.5" /> Pattern Card View
              </button>
            </div>
          </div>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
          <div className="h-full rounded-full bg-primary transition-[width]" style={{ width: `${pct}%` }} />
        </div>
      </div>

      {view === "patterns" ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {patterns.map((pt) => (
            <PatternCard
              key={pt.id}
              pattern={pt}
              problems={all.filter((p) => p.pattern === pt.id || p.alsoAppearsIn?.includes(pt.id))}
              progressOf={api.get}
              onStart={openProblem}
            />
          ))}
        </div>
      ) : (
        <>
          {/* Filters */}
          <div className="mb-5 grid gap-3 lg:grid-cols-[minmax(220px,1fr)_auto]">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={sheet === "array" ? "Search Array problems…" : "Search String problems…"}
                aria-label={sheet === "array" ? "Search Array problems" : "Search String problems"}
                className="pl-9"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <select aria-label="Filter by pattern" className={SELECT} value={pattern} onChange={(e) => setPattern(e.target.value)}>
                <option value="all">All patterns</option>
                {patterns.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
              <select aria-label="Filter by difficulty" className={SELECT} value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
                <option value="all">All difficulty</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
              <select aria-label="Filter by status" className={SELECT} value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="all">All status</option>
                <option value="not-started">Not Started</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="revision">Revision Due</option>
              </select>
              <select aria-label="Filter by platform" className={SELECT} value={platform} onChange={(e) => setPlatform(e.target.value)}>
                <option value="all">All platforms</option>
                {ALL_PLATFORMS.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
              <select aria-label="Filter by company relevance" className={SELECT} value={company} onChange={(e) => setCompany(e.target.value)}>
                <option value="all">All companies</option>
                {[...ALL_COMPANIES.service, ...ALL_COMPANIES.product].map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <select aria-label="Sort problems" className={SELECT} value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="sheet">Sheet order</option>
                <option value="difficulty">Difficulty</option>
                <option value="pattern">Pattern</option>
                <option value="updated">Recently updated</option>
                <option value="bookmarked">Most bookmarked</option>
              </select>
            </div>
          </div>

          <p className="mb-3 text-sm text-muted-foreground">
            Showing {filtered.length} of {all.length} problems
          </p>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border p-10 text-center">
              <p className="font-semibold text-foreground">No problems match these filters</p>
              <p className="mt-1 text-sm text-muted-foreground">Clear the search box or reset a filter to see the full sheet.</p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-border">
              <table className="w-full min-w-[1000px] text-sm">
                <caption className="sr-only">
                  {sheet === "array" ? "Array" : "String"} problems with status, pattern, difficulty and revision schedule
                </caption>
                <thead className="bg-secondary/60 text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <tr>
                    <th scope="col" className="px-3 py-3">Status</th>
                    <th scope="col" className="px-3 py-3">#</th>
                    <th scope="col" className="px-3 py-3">Problem</th>
                    <th scope="col" className="px-3 py-3">Pattern</th>
                    <th scope="col" className="px-3 py-3">Difficulty</th>
                    <th scope="col" className="px-3 py-3">Platform</th>
                    <th scope="col" className="px-3 py-3">Companies</th>
                    <th scope="col" className="px-3 py-3">Revision</th>
                    <th scope="col" className="px-3 py-3">Save</th>
                    <th scope="col" className="px-3 py-3">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filtered.map((p) => {
                    const st = api.get(p.id);
                    const due = api.isRevisionDue(p.id) && st.status === "completed";
                    const next =
                      st.status === "not-started" ? "in-progress" : st.status === "in-progress" ? "completed" : "not-started";
                    return (
                      <tr key={p.id} className="transition-colors hover:bg-secondary/40">
                        <td className="px-3 py-3">
                          <button
                            onClick={() => api.setStatus(p.id, next)}
                            title={`${statusLabel(st.status, due)} — click to mark ${next.replace("-", " ")}`}
                            aria-label={`${p.title}: ${statusLabel(st.status, due)}. Click to mark ${next.replace("-", " ")}`}
                            className="rounded-md p-1 hover:bg-secondary"
                          >
                            <StatusIcon status={st.status} revisionDue={due} />
                          </button>
                        </td>
                        <td className="px-3 py-3 font-mono text-xs text-muted-foreground">
                          {String(p.number).padStart(2, "0")}
                        </td>
                        <td className="px-3 py-3">
                          <Link
                            to="/practice/interview-90/$sheet/$slug"
                            params={{ sheet: sheetSegment(p.sheet), slug: p.slug }}
                            className="font-medium text-foreground hover:text-primary"
                          >
                            {p.title}
                          </Link>
                          {!hasEditorial(p) && (
                            <span className="ml-2 rounded-full border border-border bg-secondary/70 px-1.5 py-0.5 text-[10px] text-muted-foreground">
                              editorial soon
                            </span>
                          )}
                        </td>
                        <td className="px-3 py-3"><PatternChip id={p.pattern} /></td>
                        <td className="px-3 py-3"><DifficultyBadge difficulty={p.difficulty} /></td>
                        <td className="px-3 py-3 text-xs text-muted-foreground">{p.platform}</td>
                        <td className="px-3 py-3">
                          <div className="flex flex-wrap gap-1">
                            {p.companyTags.slice(0, 3).map((c) => (
                              <span key={c} className="rounded-full border border-border bg-secondary/70 px-1.5 py-0.5 text-[10px] text-muted-foreground">
                                {c}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-3 py-3 text-xs">
                          {st.revisionDueDate ? (
                            <span className={due ? "font-semibold text-orange-500" : "text-muted-foreground"}>
                              {st.revisionDueDate}
                            </span>
                          ) : (
                            <span className="text-muted-foreground">—</span>
                          )}
                        </td>
                        <td className="px-3 py-3">
                          <button
                            onClick={() => api.toggleBookmark(p.id)}
                            aria-label={`${st.bookmarked ? "Remove bookmark from" : "Bookmark"} ${p.title}`}
                            aria-pressed={!!st.bookmarked}
                            className="rounded-md p-1 hover:bg-secondary"
                          >
                            <BookmarkIcon active={st.bookmarked} />
                          </button>
                        </td>
                        <td className="px-3 py-3">
                          <div className="flex items-center gap-2">
                            <Link
                              to="/practice/interview-90/$sheet/$slug"
                              params={{ sheet: sheetSegment(p.sheet), slug: p.slug }}
                              className="rounded-lg border border-border px-2 py-1 text-xs font-semibold text-foreground hover:border-primary"
                            >
                              Solve
                            </Link>
                            <a
                              href={p.officialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Open ${p.title} on ${p.platform}`}
                              className="text-muted-foreground hover:text-primary"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default SheetTable;
