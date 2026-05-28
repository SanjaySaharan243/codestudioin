import { useState, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, ExternalLink, Building2, ArrowLeft, Github } from "lucide-react";
import { companies, CompanyTier } from "@/data/companyProblems";

const tiers: ("All" | CompanyTier)[] = ["All", "FAANG", "Product", "Indian IT", "Startup"];

const DiffBar = ({ split }: { split: { easy: number; medium: number; hard: number } }) => (
  <div className="flex h-1.5 w-full rounded-full overflow-hidden bg-secondary">
    <div style={{ width: `${split.easy}%` }} className="bg-emerald-500" />
    <div style={{ width: `${split.medium}%` }} className="bg-yellow-500" />
    <div style={{ width: `${split.hard}%` }} className="bg-red-500" />
  </div>
);

const CompanyDetail = ({ slug }: { slug: string }) => {
  const company = companies.find((c) => c.slug === slug);
  const [diff, setDiff] = useState<"All" | "Easy" | "Medium" | "Hard">("All");
  if (!company) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-3">Company not found</h1>
          <Link to="/company-problems" className="text-primary underline">Back to companies</Link>
        </div>
        <Footer />
      </div>
    );
  }
  const filtered = company.problems.filter((p) => diff === "All" || p.difficulty === diff);
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 pt-28 pb-16">
        <Link to="/company-problems" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6">
          <ArrowLeft className="w-4 h-4" /> All companies
        </Link>
        <div className="flex items-start gap-4 mb-6">
          <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
            <Building2 className="w-7 h-7 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-display font-bold text-foreground">{company.name}</h1>
            <p className="text-sm text-muted-foreground">{company.count} problems • {company.tier}</p>
          </div>
        </div>
        <div className="flex gap-2 mb-6 flex-wrap">
          {(["All", "Easy", "Medium", "Hard"] as const).map((d) => (
            <Button key={d} size="sm" variant={diff === d ? "default" : "outline"} onClick={() => setDiff(d)}>{d}</Button>
          ))}
        </div>
        <div className="rounded-xl border border-border overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-secondary/50">
              <tr>
                <th className="px-4 py-3 font-semibold">Problem</th>
                <th className="px-4 py-3 font-semibold">Difficulty</th>
                <th className="px-4 py-3 font-semibold">Topic</th>
                <th className="px-4 py-3 font-semibold text-right">Link</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p, i) => (
                <tr key={i} className={i % 2 ? "bg-secondary/20" : ""}>
                  <td className="px-4 py-3 text-foreground">{p.name}</td>
                  <td className="px-4 py-3">
                    <Badge className={p.difficulty === "Easy" ? "badge-easy" : p.difficulty === "Medium" ? "badge-medium" : "badge-hard"} variant="outline">{p.difficulty}</Badge>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{p.topic}</td>
                  <td className="px-4 py-3 text-right">
                    <a href={p.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">
                      Solve <ExternalLink className="w-3 h-3" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted-foreground mt-4 text-center">
          Problems are always free to attempt on LeetCode. Premium solutions and hints in our vault.
        </p>
      </main>
      <Footer />
    </div>
  );
};

const CompanyProblems = () => {
  const { slug } = useParams();
  const [tier, setTier] = useState<"All" | CompanyTier>("All");
  const [query, setQuery] = useState("");

  if (slug) return <CompanyDetail slug={slug} />;

  const filtered = useMemo(() => {
    return companies.filter((c) => {
      if (tier !== "All" && c.tier !== tier) return false;
      if (query && !c.name.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [tier, query]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 pt-28 pb-16">
        <header className="text-center mb-10">
          <h1 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-3">
            Company-Wise Interview Problems
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            200+ companies. LeetCode-tagged problems sourced from real interview experiences. Updated regularly.
          </p>
          <a href="https://github.com/liquidslr/interview-company-wise-problems" target="_blank" rel="noopener noreferrer"
             className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary">
            <Github className="w-3.5 h-3.5" /> Sourced from the open-source community repo (24.8k+ stars)
          </a>
        </header>

        <div className="max-w-xl mx-auto mb-6">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search company name..." className="pl-9" />
          </div>
        </div>

        <div className="flex gap-2 justify-center mb-8 flex-wrap">
          {tiers.map((t) => (
            <Button key={t} size="sm" variant={tier === t ? "default" : "outline"} onClick={() => setTier(t)}>{t}</Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((c) => (
            <Link key={c.slug} to={`/company-problems/${c.slug}`}
                  className="block p-5 rounded-xl border border-border bg-card hover:border-primary/50 transition-all">
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-semibold text-foreground text-base">{c.name}</h3>
                <Badge variant="outline" className="bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30">{c.count}</Badge>
              </div>
              <DiffBar split={c.split} />
              <div className="flex flex-wrap gap-1.5 mt-3">
                {c.topics.slice(0, 3).map((t) => (
                  <span key={t.name} className="text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">{t.name}</span>
                ))}
              </div>
              <div className="text-xs text-primary mt-3 font-medium">View Problems →</div>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CompanyProblems;
