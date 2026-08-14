import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { PageHero } from "@/components/PageHero";
import { getCompanySeo } from "@/data/companySeoConfig";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Target,
  Sparkles,
  ListChecks,
  Trophy,
  Clock,
  Building2,
  Zap,
  BookOpen,
  ChevronRight,
} from "lucide-react";
import { companyDetails, CompanyDetail, getCompanyBySlug } from "@/data/companyDetails";
import { examPrepCompanies } from "@/data/examPrepCompanies";
import {
  COMPANY_SEGMENTS,
  segmentColors,
  getCompanySegment,
  getHiringMeta,
  type CompanySegment,
} from "@/data/companySegments";

import { useTrackView } from "@/hooks/useTrackView";

const LOGO_TOKEN = import.meta.env.VITE_LOVABLE_CONNECTOR_LOGO_DEV_API_KEY as string | undefined;

const CompanyLogo = ({
  domain,
  name,
  size = 48,
  brandColor,
  rounded = "rounded-xl",
}: {
  domain: string;
  name: string;
  size?: number;
  brandColor?: string;
  rounded?: string;
}) => {
  const [failed, setFailed] = useState(false);
  if (failed || !LOGO_TOKEN) {
    return (
      <div
        style={{ width: size, height: size, backgroundColor: brandColor ?? "#334155" }}
        className={`${rounded} flex items-center justify-center text-white font-bold`}
      >
        <span style={{ fontSize: size * 0.42 }}>{name.charAt(0)}</span>
      </div>
    );
  }
  return (
    <img
      src={`https://img.logo.dev/${domain}?token=${LOGO_TOKEN}&size=${size * 2}&format=png`}
      alt={`${name} logo`}
      width={size}
      height={size}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`${rounded} object-contain bg-white p-1 border border-border`}
      style={{ width: size, height: size }}
    />
  );
};

const tiers = ["All", ...COMPANY_SEGMENTS] as const;
type Tier = (typeof tiers)[number];

const tierColors: Record<string, string> = {
  FAANG: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
  Product: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30",
  "Indian IT": "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  Startup: "bg-purple-500/15 text-purple-600 dark:text-purple-400 border-purple-500/30",
  ...segmentColors,
};

/* ---------------- LIST PAGE ---------------- */
const CompanyList = () => {
  const [tier, setTier] = useState<Tier>("All");
  const [query, setQuery] = useState("");

  const matches = (name: string, slug: string, segment: CompanySegment) => {
    if (tier !== "All" && segment !== tier) return false;
    if (!query) return true;
    const q = query.toLowerCase();
    const meta = getHiringMeta(slug);
    return (
      name.toLowerCase().includes(q) ||
      segment.toLowerCase().includes(q) ||
      (meta?.roles.toLowerCase().includes(q) ?? false) ||
      (meta?.package.toLowerCase().includes(q) ?? false)
    );
  };

  const filtered = useMemo(
    () => companyDetails.filter((c) => matches(c.name, c.slug, getCompanySegment(c.slug, c.tier))),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tier, query],
  );

  const filteredExams = useMemo(
    () =>
      examPrepCompanies.filter((e) => matches(e.name, e.slug, getCompanySegment(e.slug, e.category))),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tier, query],
  );


  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PageHero
        eyebrow="Company-Wise Interview Prep"
        title="Prepare for Your"
        highlight="Target Company"
        subtitle="Overview • Interview strategy • Pattern map • Must-solve problems • Year-wise trends • Practice sets."
        chips={[{ icon: Target, label: "Product & service companies" }]}
      />
      <main className="max-w-7xl mx-auto px-4 pt-10 pb-16">
        <div className="max-w-xl mx-auto mb-6">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search company, role or package (e.g. SDE-1, unicorn, 30 LPA)..."
              className="pl-9 h-11"
            />
          </div>
        </div>

        <div className="flex gap-2 justify-center mb-3 flex-wrap">
          {tiers.map((t) => (
            <Button
              key={t}
              size="sm"
              variant={tier === t ? "default" : "outline"}
              onClick={() => setTier(t)}
            >
              {t}
            </Button>
          ))}
        </div>
        <p className="text-center text-xs text-muted-foreground mb-8">
          {filteredExams.length + filtered.length} companies • peak fresher hiring window Aug–Dec
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredExams.map((e) => {
            const meta = getHiringMeta(e.slug);
            return (
              <Link
                key={e.slug}
                to={`/company-prep/${e.slug}`}
                className="group block p-5 rounded-2xl border border-primary/40 bg-primary/5 hover:border-primary hover:-translate-y-1 hover:shadow-xl transition-all"
              >
                <div className="flex items-start gap-4 mb-4">
                  <CompanyLogo domain={e.domain} name={e.name} brandColor={e.brandColor} size={52} />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display font-bold text-lg text-foreground group-hover:text-primary transition-colors truncate">
                      {e.name}
                    </h3>
                    <Badge
                      variant="outline"
                      className={`text-[10px] mt-1 ${tierColors[getCompanySegment(e.slug, e.category)]}`}
                    >
                      {getCompanySegment(e.slug, e.category)}
                    </Badge>
                  </div>
                  <span className="text-xs font-bold text-primary shrink-0">Exam</span>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{e.intro}</p>
                {meta && (
                  <div className="text-[11px] text-muted-foreground mb-3 space-y-0.5">
                    <p className="truncate">
                      <span className="font-semibold text-foreground/80">Roles:</span> {meta.roles}
                    </p>
                    <p className="truncate">
                      <span className="font-semibold text-foreground/80">Package:</span> {meta.package}
                    </p>
                  </div>
                )}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {e.examStructure.map((s) => (
                    <span key={s.name} className="text-[11px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
                      {s.name}
                    </span>
                  ))}
                </div>
                <span className="text-sm text-primary font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                  View exam pattern & roadmap <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            );
          })}
          {filtered.map((c) => {
            const meta = getHiringMeta(c.slug);
            const segment = getCompanySegment(c.slug, c.tier);
            return (
              <Link
                key={c.slug}
                to={`/company-problems/${c.slug}`}
                className="group block p-5 rounded-2xl border border-border bg-card hover:border-primary/50 hover:-translate-y-1 hover:shadow-xl transition-all"
              >
                <div className="flex items-start gap-4 mb-4">
                  <CompanyLogo domain={c.domain} name={c.name} brandColor={c.brandColor} size={52} />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display font-bold text-lg text-foreground group-hover:text-primary transition-colors truncate">
                      {c.name}
                    </h3>
                    <Badge variant="outline" className={`text-[10px] mt-1 ${tierColors[segment]}`}>
                      {segment}
                    </Badge>
                  </div>
                  <span className="text-xs font-bold text-primary shrink-0">{c.totalProblems}Q</span>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                  {c.overview || c.strategy}
                </p>
                {meta && (
                  <div className="text-[11px] text-muted-foreground mb-3 space-y-0.5">
                    <p className="truncate">
                      <span className="font-semibold text-foreground/80">Roles:</span> {meta.roles}
                    </p>
                    <p className="truncate">
                      <span className="font-semibold text-foreground/80">Package:</span> {meta.package}
                    </p>
                  </div>
                )}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {c.topics.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="text-[11px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <span className="text-sm text-primary font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                  View full prep <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            );
          })}
        </div>

      </main>
      <Footer />
    </div>
  );
};

/* ---------------- DETAIL PAGE ---------------- */
const SectionCard = ({
  icon: Icon,
  title,
  children,
  accent = "text-primary",
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
  accent?: string;
}) => (
  <section className="rounded-2xl border border-border bg-card/70 backdrop-blur-xl p-6 md:p-7">
    <div className="flex items-center gap-2 mb-4">
      <Icon className={`w-5 h-5 ${accent}`} />
      <h2 className="text-xl font-display font-bold">{title}</h2>
    </div>
    {children}
  </section>
);

const CompanyDetailPage = ({ company }: { company: CompanyDetail }) => {
  const totalProblems = company.groups.reduce((s, g) => s + g.problems.length, 0);
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section
        className="relative pt-28 pb-12"
        style={{
          background: `linear-gradient(180deg, ${company.brandColor}22 0%, transparent 100%)`,
        }}
      >
        <div className="max-w-6xl mx-auto px-4">
          <Link
            to="/company-problems"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-5"
          >
            <ArrowLeft className="w-4 h-4" /> All companies
          </Link>
          <Link
            to={`/leetcode-premium-company-wise-sheet/${company.slug}`}
            className="inline-flex items-center gap-2 text-sm text-primary hover:underline mb-5 ml-4"
          >
            {company.name} LeetCode company-wise sheet →
          </Link>


          <div className="flex flex-col md:flex-row md:items-center gap-5 mb-6">
            <CompanyLogo
              domain={company.domain}
              name={company.name}
              brandColor={company.brandColor}
              size={80}
              rounded="rounded-2xl"
            />
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <Badge className={tierColors[company.tier]} variant="outline">
                  {company.tier}
                </Badge>
                <Badge variant="outline" className="bg-secondary/50">
                  {totalProblems} curated problems
                </Badge>
                <Badge variant="outline" className="bg-secondary/50">
                  {company.groups.length} topic buckets
                </Badge>
              </div>
              <h1 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-1">
                {getCompanySeo(`/company-problems/${company.slug}`)?.h1 ??
                  `${company.name} Interview Questions & Placement Prep (${new Date().getFullYear()})`}
              </h1>
              <p className="text-muted-foreground max-w-2xl">
                A structured, pattern-first roadmap — everything you need to crack {company.name}
                &nbsp;coding rounds.
              </p>
            </div>
          </div>

          {/* Quick section nav */}
          <nav className="flex flex-wrap gap-2">
            {[
              ["overview", "Overview"],
              ["strategy", "Strategy"],
              ["patterns", "Pattern Map"],
              ["problems", "Must-Solve"],
              ["year", "Year-Wise"],
              ["practice", "Practice Set"],
            ].map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className="px-3 py-1.5 rounded-full text-xs font-semibold border border-border bg-background/70 hover:bg-primary hover:text-primary-foreground hover:border-primary transition"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4 pb-20 space-y-8">
        {/* Overview */}
        <div id="overview" />
        <SectionCard icon={BookOpen} title="Overview">
          <p className="text-foreground/90 leading-relaxed mb-4">{company.overview}</p>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                Most-asked topics
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {company.topics.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                How to prepare
              </h3>
              <ul className="space-y-1.5">
                {company.prep.map((p, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <ChevronRight className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </SectionCard>

        {/* Strategy */}
        <div id="strategy" />
        <SectionCard icon={Target} title="Interview Strategy" accent="text-emerald-500">
          <p className="text-foreground/90 leading-relaxed mb-4">{company.strategy}</p>
          {company.tips.length > 0 && (
            <>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                {company.name}-style solving tips
              </h3>
              <div className="grid md:grid-cols-2 gap-2">
                {company.tips.map((t, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2 p-3 rounded-lg bg-secondary/40 text-sm"
                  >
                    <Sparkles className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </SectionCard>

        {/* Pattern Map */}
        <div id="patterns" />
        <SectionCard icon={Zap} title="Pattern Map" accent="text-amber-500">
          <p className="text-sm text-muted-foreground mb-4">
            Recurring patterns you'll see repeatedly in {company.name} rounds. Master these first.
          </p>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
            {company.patterns.map((p, i) => (
              <div
                key={i}
                className="p-3 rounded-lg border border-border bg-background/60 text-sm flex items-start gap-2"
              >
                <div className="w-6 h-6 rounded-md bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center text-xs font-bold shrink-0">
                  {i + 1}
                </div>
                <span className="text-foreground/90">{p}</span>
              </div>
            ))}
          </div>
          {company.table.length > 0 && (
            <div className="mt-6 rounded-xl border border-border overflow-hidden">
              <table className="w-full text-sm">
                <tbody>
                  {company.table.map(([k, v], i) => (
                    <tr key={i} className={i % 2 ? "bg-secondary/30" : ""}>
                      <td className="px-4 py-3 font-semibold text-foreground w-1/3">{k}</td>
                      <td className="px-4 py-3 text-muted-foreground">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </SectionCard>

        {/* Must-Solve Problems */}
        <div id="problems" />
        <SectionCard icon={ListChecks} title="Must-Solve Problems" accent="text-blue-500">
          <p className="text-sm text-muted-foreground mb-4">
            Curated {company.name}-style problem set — grouped by topic bucket. All links are free on
            LeetCode.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {company.groups.map((g) => (
              <div
                key={g.topic}
                className="rounded-xl border border-border bg-background/60 overflow-hidden"
              >
                <div className="px-4 py-2.5 border-b border-border bg-secondary/40 flex items-center justify-between">
                  <span className="font-semibold text-sm text-foreground">{g.topic}</span>
                  <span className="text-[11px] text-muted-foreground">{g.problems.length}</span>
                </div>
                <ul className="divide-y divide-border">
                  {g.problems.map((p, i) => (
                    <li key={i}>
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 text-sm flex items-center justify-between gap-2 hover:bg-primary/5 hover:text-primary transition"
                      >
                        <span className="truncate">{p.name}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-60" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Year-Wise */}
        <div id="year" />
        <SectionCard icon={Clock} title="Year-Wise Question Trends" accent="text-purple-500">
          <p className="text-sm text-muted-foreground mb-4">
            The most trustworthy way to present recency for {company.name} is by trend buckets — not
            fake exact yearly dates.
          </p>
          <div className="grid md:grid-cols-3 gap-3">
            {company.year.map((y, i) => {
              const yr = y.match(/^\d{4}/)?.[0];
              return (
                <div
                  key={i}
                  className="rounded-xl border border-border bg-gradient-to-br from-purple-500/5 to-transparent p-4"
                >
                  <div className="text-xs font-bold text-purple-500 mb-2">
                    {yr ?? "Evergreen"}
                  </div>
                  <p className="text-sm text-foreground/90 leading-relaxed">{y}</p>
                </div>
              );
            })}
          </div>
        </SectionCard>

        {/* Practice Set / Revision Checklist */}
        <div id="practice" />
        <SectionCard icon={Trophy} title="Practice Set & Revision Checklist" accent="text-rose-500">
          <p className="text-sm text-muted-foreground mb-4">
            Use this checklist for last-mile revision — tick items as you clear them.
          </p>
          <div className="grid md:grid-cols-2 gap-2">
            {company.checklist.map((c, i) => (
              <label
                key={i}
                className="flex items-start gap-2.5 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition cursor-pointer text-sm"
              >
                <input type="checkbox" className="mt-1 accent-rose-500" />
                <span>{c}</span>
              </label>
            ))}
          </div>
        </SectionCard>

        {/* Bottom CTA */}
        <div className="rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 via-purple-500/5 to-transparent p-8 text-center">
          <Building2 className="w-8 h-8 text-primary mx-auto mb-3" />
          <h3 className="text-xl md:text-2xl font-display font-bold mb-2">
            Ready for other companies?
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            Explore prep tracks for all top hirers — FAANG, product companies, and Indian IT.
          </p>
          <Link to="/company-problems">
            <Button size="lg" className="btn-neon neon-glow">
              Browse all companies <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
};

const CompanyProblems = () => {
  const { slug } = useParams();
  const company = slug ? getCompanyBySlug(slug) : undefined;
  useTrackView("company", company ? slug : undefined, company?.name);
  if (!slug) return <CompanyList />;

  if (!company) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-3xl mx-auto pt-32 pb-20 px-4 text-center">
          <h1 className="text-2xl font-bold mb-3">Company not found</h1>
          <Link to="/company-problems" className="text-primary underline">
            Back to companies
          </Link>
        </div>
        <Footer />
      </div>
    );
  }
  return <CompanyDetailPage company={company} />;
};

export default CompanyProblems;
