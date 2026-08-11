import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { PageHero } from "@/components/PageHero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Seo, { breadcrumbLd, itemListLd } from "@/components/Seo";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2, Search, Building2, ArrowRight, Clock } from "lucide-react";
import { SHEET_TYPES, SHEET_SHORT, SheetType, companyLabel } from "@/lib/companySheets";
import { CompanyLogo } from "@/components/CompanyLogo";


interface CompanyRow {
  slug: string;
  name: string;
  total: number;
  sheets: SheetType[];
}

type SortKey = "alpha" | "most" | "popular";

const PAGE_SIZE = 60;

export default function CompanySheetsIndex() {
  const [companies, setCompanies] = useState<CompanyRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("popular");
  const [visible, setVisible] = useState(PAGE_SIZE);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("companies_index")
        .select("company, sheet_type, problem_count")
        .limit(10000);
      const map = new Map<string, CompanyRow>();
      (data || []).forEach((r: any) => {
        const slug = r.company as string;
        const entry = map.get(slug) || { slug, name: companyLabel(slug), total: 0, sheets: [] };
        if (r.sheet_type === "all") entry.total = Number(r.problem_count);
        if (!entry.sheets.includes(r.sheet_type)) entry.sheets.push(r.sheet_type);
        map.set(slug, entry);
      });
      const rows = Array.from(map.values()).map((c) => ({
        ...c,
        sheets: SHEET_TYPES.filter((s) => c.sheets.includes(s)),
      }));
      setCompanies(rows);
      setLoading(false);
    })();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let rows = companies.filter((c) => !q || c.name.toLowerCase().includes(q) || c.slug.includes(q));
    if (sort === "alpha") rows = [...rows].sort((a, b) => a.name.localeCompare(b.name));
    else rows = [...rows].sort((a, b) => b.total - a.total || a.name.localeCompare(b.name));
    return rows;
  }, [companies, query, sort]);

  useEffect(() => setVisible(PAGE_SIZE), [query, sort]);

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="LeetCode Company-Wise Questions — 650+ Company DSA Sheets"
        description="Practice LeetCode questions asked by 650+ companies. Filter by last 30 days, 3 months, 6 months or all time, sorted by interview frequency."
        path="/leetcode-premium-company-wise-sheet"
        jsonLd={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Company Sheets", path: "/leetcode-premium-company-wise-sheet" },
          ]),
          itemListLd(
            "LeetCode company-wise practice sheets",
            filtered.map((c) => ({ name: c.name, url: `/leetcode-premium-company-wise-sheet/${c.slug}` })),
            filtered.length,
          ),
        ]}
      />
      <Navbar />
      <PageHero
        eyebrow="LeetCode Company Sheets"
        title="LeetCode Company-Wise"
        highlight="Practice Sheets"
        subtitle="Real interview questions grouped by company and recency, sorted by how often they show up. Track what you solve and focus only on what matters for your target company."
        accent="emerald"
        chips={[{ icon: Building2, label: "650+ companies" }, { icon: Clock, label: "30 days · 3 / 6 months · all time" }]}
      />
      <main className="max-w-6xl mx-auto px-4 py-12">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground mb-4">
          <Link to="/" className="hover:text-primary">Home</Link> <span className="mx-1">›</span>
          <span className="text-foreground">Company Sheets</span>
        </nav>

        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 650+ companies…"
              className="pl-9"
              aria-label="Search companies"
            />
          </div>
          <div className="flex gap-2">
            {([["popular", "Most Popular"], ["most", "Most Problems"], ["alpha", "A–Z"]] as [SortKey, string][]).map(
              ([key, label]) => (
                <Button
                  key={key}
                  size="sm"
                  variant={sort === key ? "default" : "outline"}
                  onClick={() => setSort(key)}
                >
                  {label}
                </Button>
              ),
            )}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-24"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
        ) : (
          <>
            <p className="text-sm text-muted-foreground mb-4">{filtered.length} companies</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.slice(0, visible).map((c) => (
                <Link
                  key={c.slug}
                  to={`/leetcode-premium-company-wise-sheet/${c.slug}`}
                  className="group rounded-xl border border-border bg-card p-4 hover:border-primary/50 hover:shadow-lg transition-all"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <CompanyLogo slug={c.slug} name={c.name} size={40} />

                    <div className="min-w-0">
                      <h2 className="font-semibold text-foreground truncate group-hover:text-primary transition-colors">{c.name}</h2>
                      <p className="text-xs text-muted-foreground">{c.total} problems</p>
                    </div>
                    <ArrowRight className="w-4 h-4 ml-auto text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {c.sheets.map((s) => (
                      <span key={s} className="text-[10px] px-2 py-0.5 rounded-full bg-secondary text-muted-foreground border border-border">
                        {SHEET_SHORT[s]}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
            {visible < filtered.length && (
              <div className="text-center mt-8">
                <Button variant="outline" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                  Load more companies
                </Button>
              </div>
            )}
            {filtered.length === 0 && (
              <div className="text-center py-20 text-muted-foreground">
                <Building2 className="w-10 h-10 mx-auto mb-3 opacity-50" />
                No company matches “{query}”.
              </div>
            )}
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
