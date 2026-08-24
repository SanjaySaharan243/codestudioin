import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Seo, breadcrumbLd, itemListLd, faqLd } from "@/components/Seo";
import { getCompanySeo } from "@/data/companySeoConfig";
import { RelatedLinks } from "@/components/RelatedLinks";
import { InterviewExperiences } from "@/components/interview/InterviewExperiences";
import { companyDetails } from "@/data/companyDetails";
import { useTrackView } from "@/hooks/useTrackView";
import { getExamPrepCompany, type ExamPrepCompany } from "@/data/examPrepCompanies";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Clock,
  Code2,
  Database,
  ExternalLink,
  FileQuestion,
  Flame,
  ListChecks,
  Target,
  Timer,
  Users,
  MessageSquare,
} from "lucide-react";

// Bump when the exam-prep content in src/data/examPrepCompanies.ts changes.
const LAST_UPDATED_ISO = "2026-08-12T00:00:00.000Z";

const LOGO_TOKEN = import.meta.env.VITE_LOVABLE_CONNECTOR_LOGO_DEV_API_KEY as string | undefined;

const CompanyLogo = ({ domain, name, brandColor, size = 64 }: { domain: string; name: string; brandColor: string; size?: number }) => {
  const [failed, setFailed] = useState(false);
  if (failed || !LOGO_TOKEN) {
    return (
      <div
        style={{ width: size, height: size, backgroundColor: brandColor }}
        className="rounded-2xl flex items-center justify-center text-white font-bold"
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
      onError={() => setFailed(true)}
      className="rounded-2xl object-contain bg-white p-1.5 border border-border"
      style={{ width: size, height: size }}
    />
  );
};

const Section = ({
  id,
  icon: Icon,
  title,
  subtitle,
  children,
}: {
  id: string;
  icon: React.ElementType;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) => (
  <section id={id} className="scroll-mt-28">
    <div className="flex items-start gap-3 mb-5">
      <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5 text-primary" />
      </div>
      <div>
        <h2 className="text-xl md:text-2xl font-display font-bold text-foreground">{title}</h2>
        {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
      </div>
    </div>
    {children}
  </section>
);

const Code = ({ code }: { code: string }) => (
  <pre className="rounded-xl border border-border bg-muted/60 p-4 overflow-x-auto text-[13px] leading-relaxed">
    <code className="text-foreground font-mono whitespace-pre">{code}</code>
  </pre>
);

const NAV = [
  { id: "pattern", label: "Exam Pattern" },
  { id: "syllabus", label: "Syllabus" },
  { id: "asked", label: "Most Asked" },
  { id: "resources", label: "Resources" },
  { id: "dsa", label: "DSA Bank" },
  { id: "pyq", label: "PYQs" },
  { id: "sql", label: "SQL Bank" },
  { id: "dbms", label: "DBMS Q&A" },
  { id: "oops", label: "OOPs" },
  { id: "os", label: "OS Basics" },
  { id: "roadmap", label: "4-Week Plan" },
  { id: "strategy", label: "Exam Day" },
  { id: "interview", label: "Interview" },
  { id: "mocks", label: "Mocks" },
  { id: "checklist", label: "Checklist" },
  { id: "experiences", label: "Experiences" },
  { id: "faq", label: "FAQs" },
];

const CURRENT_YEAR = new Date().getFullYear();

/** Same-category companies, used for the "Similar companies" internal-linking row. */
function similarCompanies(c: ExamPrepCompany) {
  return companyDetails
    .filter((d) => d.tier === c.category && d.slug !== c.slug)
    .slice(0, 4)
    .map((d) => ({
      to: `/company-problems/${d.slug}`,
      title: `${d.name} Interview Questions`,
      description: `${d.name} rounds, high-frequency topics and a must-solve problem set.`,
    }));
}

/** Deterministic, company-driven title/description for every prep page. */
function companyMeta(c: ExamPrepCompany) {
  const pkg = getHiringMeta(c.slug)?.package.split("·")[0].trim();
  return {
    title: `${c.name} Interview Questions & Placement Prep ${CURRENT_YEAR} | CodeStudio`,
    description: `${c.name} hiring process, exam pattern, syllabus, and previous year questions for ${
      pkg ? `${pkg} ` : ""
    }freshers. Practice with CodeStudio's ${c.name} prep kit.`,
  };
}

const ExamPrepContent = ({ c }: { c: ExamPrepCompany }) => (
  <div className="min-h-screen bg-background">
    <Seo
      title={companyMeta(c).title}
      description={companyMeta(c).description}
      path={`/company-prep/${c.slug}`}
      jsonLd={[
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Company Prep", path: "/company-problems" },
          { name: c.name, path: `/company-prep/${c.slug}` },
        ]),
        faqLd(c.faqs),
        itemListLd(
          `${c.name} exam sections`,
          c.examStructure.map((s) => ({ name: `${s.name} — ${s.questions} questions in ${s.time}` })),
        ),
      ]}
    />
    <Navbar />
    <main className="max-w-6xl mx-auto px-4 pt-28 pb-20">
      <Link to="/company-problems" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary mb-6">
        <ArrowLeft className="w-4 h-4" /> All companies
      </Link>

      {/* Hero */}
      <header className="rounded-3xl border border-border bg-card p-6 md:p-8 mb-10">
        <div className="flex flex-col md:flex-row md:items-center gap-5">
          <CompanyLogo domain={c.domain} name={c.name} brandColor={c.brandColor} size={72} />
          <div className="flex-1">
            <div className="flex flex-wrap gap-2 mb-3">
              <Badge variant="outline" className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30">
                {c.category}
              </Badge>
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30">{c.role}</Badge>
              <Badge variant="outline">{c.examMode}</Badge>
            </div>
            <h1 className="text-2xl md:text-4xl font-display font-bold text-foreground leading-tight">
              {getCompanySeo(`/company-prep/${c.slug}`)?.h1 ?? c.h1}
            </h1>
            <p className="text-muted-foreground mt-3 max-w-3xl">{c.intro}</p>
            <p className="text-sm font-semibold text-primary mt-3 inline-flex items-center gap-1.5">
              <Timer className="w-4 h-4" /> {c.totalSummary}
            </p>
            <p className="text-xs text-muted-foreground mt-2 inline-flex items-center gap-1.5">
              <CalendarDays className="w-3.5 h-3.5" />
              Last updated:{" "}
              <time dateTime={LAST_UPDATED_ISO}>
                {new Date(LAST_UPDATED_ISO).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
              </time>
            </p>
          </div>
        </div>
      </header>

      {/* Jump nav */}
      <nav aria-label="Section navigation" className="flex flex-wrap gap-2 mb-12">
        {NAV.map((n) => (
          <a
            key={n.id}
            href={`#${n.id}`}
            className="text-xs font-semibold px-3 py-1.5 rounded-full border border-border bg-card text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
          >
            {n.label}
          </a>
        ))}
      </nav>

      <div className="space-y-14">
        {/* Exam pattern */}
        <Section id="pattern" icon={ClipboardList} title="Exam Pattern" subtitle={c.totalSummary}>
          <div className="overflow-x-auto rounded-2xl border border-border">
            <table className="w-full text-sm">
              <thead className="bg-muted/60">
                <tr className="text-left">
                  <th className="px-4 py-3 font-semibold">Section</th>
                  <th className="px-4 py-3 font-semibold">Questions</th>
                  <th className="px-4 py-3 font-semibold">Time</th>
                  <th className="px-4 py-3 font-semibold">Type</th>
                  <th className="px-4 py-3 font-semibold">Difficulty</th>
                </tr>
              </thead>
              <tbody>
                {c.examStructure.map((s) => (
                  <tr key={s.name} className="border-t border-border">
                    <td className="px-4 py-3 font-medium text-foreground">{s.name}</td>
                    <td className="px-4 py-3 text-muted-foreground">{s.questions}</td>
                    <td className="px-4 py-3 text-muted-foreground">{s.time}</td>
                    <td className="px-4 py-3 text-muted-foreground">{s.type}</td>
                    <td className="px-4 py-3 text-muted-foreground">{s.difficulty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        {/* Syllabus */}
        <Section id="syllabus" icon={BookOpen} title="Section-Wise Syllabus" subtitle="Everything that appears in the assessment, grouped by section.">
          <div className="space-y-5">
            {c.syllabusSections.map((s) => (
              <div key={s.section} className="rounded-2xl border border-border bg-card p-5">
                <h3 className="font-display font-bold text-foreground mb-4">{s.section}</h3>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {s.groups.map((g) => (
                    <div key={g.title}>
                      <p className="text-xs font-bold uppercase tracking-wide text-primary mb-2">{g.title}</p>
                      <ul className="space-y-1">
                        {g.items.map((i) => (
                          <li key={i} className="text-sm text-muted-foreground flex gap-2">
                            <span className="text-primary">•</span> {i}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Most asked */}
        <Section id="asked" icon={Flame} title="Most Asked Topics" subtitle="Highest-frequency areas across recent test papers.">
          <div className="grid gap-4 sm:grid-cols-2">
            {c.mostAskedTopics.map((t) => (
              <div key={t.topic} className="rounded-2xl border border-border bg-card p-5">
                <p className="font-semibold text-foreground mb-1">{t.topic}</p>
                <p className="text-sm text-muted-foreground">{t.detail}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Resources */}
        <Section id="resources" icon={ExternalLink} title="Free Resources" subtitle="Curated practice links per section.">
          <div className="grid gap-4 sm:grid-cols-2">
            {c.resources.map((r) => (
              <div key={r.group} className="rounded-2xl border border-border bg-card p-5">
                <p className="text-xs font-bold uppercase tracking-wide text-primary mb-3">{r.group}</p>
                <ul className="space-y-2">
                  {r.links.map((l) => (
                    <li key={l.url}>
                      <a
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-foreground hover:text-primary inline-flex items-center gap-1.5"
                      >
                        {l.label} <ExternalLink className="w-3 h-3" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* DSA bank */}
        <Section id="dsa" icon={Code2} title="50+ DSA Practice Problems" subtitle="Solve in order — arrays and strings first, then sorting and recursion.">
          <div className="grid gap-5 sm:grid-cols-2">
            {c.dsaProblems.map((g) => (
              <div key={g.group} className="rounded-2xl border border-border bg-card p-5">
                <p className="font-display font-bold text-foreground mb-3">{g.group}</p>
                <ol className="space-y-1.5 list-decimal list-inside">
                  {g.items.map((i) => (
                    <li key={i} className="text-sm text-muted-foreground">{i}</li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </Section>

        {/* PYQs */}
        <Section id="pyq" icon={FileQuestion} title="Previous Year Questions & Patterns" subtitle="Repeat coding questions with the expected approach.">
          <div className="space-y-5">
            {c.sampleQuestions.map((g) => (
              <div key={g.group} className="rounded-2xl border border-border bg-card p-5">
                <p className="text-xs font-bold uppercase tracking-wide text-primary mb-3">{g.group}</p>
                <ul className="grid gap-1.5 sm:grid-cols-2">
                  {g.items.map((i) => (
                    <li key={i} className="text-sm text-muted-foreground flex gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" /> {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* SQL */}
        <Section id="sql" icon={Database} title="20+ SQL Query Bank" subtitle="Write these out by hand — joins and subqueries are asked in both the test and the interview.">
          <div className="space-y-6">
            {c.sqlQuestionBank.map((g) => (
              <div key={g.category}>
                <p className="font-display font-bold text-foreground mb-3">{g.category}</p>
                <div className="space-y-3">
                  {g.queries.map((q, i) => (
                    <div key={i}>
                      {q.label && <p className="text-xs font-semibold text-primary mb-1.5">{q.label}</p>}
                      <Code code={q.sql} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* DBMS Q&A */}
        <Section id="dbms" icon={ListChecks} title="DBMS & Core Interview Q&A" subtitle="Short answers you should be able to say out loud.">
          <div className="space-y-3">
            {c.dbmsMcqs.map((m) => (
              <div key={m.q} className="rounded-xl border border-border bg-card p-4">
                <p className="font-semibold text-foreground text-sm mb-1">{m.q}</p>
                <p className="text-sm text-muted-foreground">{m.a}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* OOPs */}
        <Section id="oops" icon={Code2} title="OOPs Concepts + 10 Code Snippets" subtitle="Theory plus the exact snippets asked in the technical round.">
          <div className="grid gap-3 sm:grid-cols-2 mb-6">
            {c.oopConcepts.map((o) => (
              <div key={o.term} className="rounded-xl border border-border bg-card p-4">
                <p className="font-semibold text-foreground text-sm">{o.term}</p>
                <p className="text-sm text-muted-foreground mt-1">{o.detail}</p>
              </div>
            ))}
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            {c.oopSnippets.map((s) => (
              <div key={s.title}>
                <p className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                  {s.title}
                  <Badge variant="outline" className="text-[10px] uppercase">{s.language}</Badge>
                </p>
                <Code code={s.code} />
              </div>
            ))}
          </div>
        </Section>

        {/* OS */}
        <Section id="os" icon={BookOpen} title="Operating System Basics" subtitle="Scheduling, deadlock and memory management essentials.">
          <div className="grid gap-4 md:grid-cols-3">
            {c.osBasics.map((b) => (
              <div key={b.title} className="rounded-2xl border border-border bg-card p-5">
                <p className="font-display font-bold text-foreground mb-3">{b.title}</p>
                <ul className="space-y-1.5">
                  {b.points.map((p) => (
                    <li key={p} className="text-sm text-muted-foreground flex gap-2">
                      <span className="text-primary">•</span> {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* Roadmap */}
        <Section id="roadmap" icon={CalendarDays} title="4-Week Preparation Roadmap" subtitle="From zero to test-ready in 28 days.">
          <div className="grid gap-4 sm:grid-cols-2">
            {c.weekRoadmap.map((w) => (
              <div key={w.week} className="rounded-2xl border border-border bg-card p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Badge className="bg-primary text-primary-foreground">{w.week}</Badge>
                  <p className="font-display font-bold text-foreground">{w.title}</p>
                </div>
                <ul className="space-y-1.5 mb-4">
                  {w.daily.map((d) => (
                    <li key={d} className="text-sm text-muted-foreground flex gap-2">
                      <Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" /> {d}
                    </li>
                  ))}
                </ul>
                <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">Goal: {w.goal}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Exam day */}
        <Section id="strategy" icon={Target} title="Exam Day Strategy" subtitle="Score targets and time allocation.">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-5">
              <p className="font-display font-bold text-foreground mb-3">Section targets</p>
              <ul className="space-y-2">
                {c.examDayStrategy.map((s) => (
                  <li key={s.section} className="text-sm">
                    <span className="font-semibold text-foreground">{s.section}:</span>{" "}
                    <span className="text-muted-foreground">{s.target}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-card p-5">
              <p className="font-display font-bold text-foreground mb-3">Coding time split (50 min)</p>
              <ul className="space-y-2">
                {c.codingTimeSplit.map((s) => (
                  <li key={s} className="text-sm text-muted-foreground flex gap-2">
                    <Timer className="w-4 h-4 text-primary shrink-0 mt-0.5" /> {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* Interview */}
        <Section id="interview" icon={Users} title="Interview Process" subtitle="What follows the online test.">
          <div className="grid gap-4 md:grid-cols-3">
            {c.interviewProcess.map((p) => (
              <div key={p.title} className="rounded-2xl border border-border bg-card p-5">
                <p className="font-display font-bold text-foreground mb-3">{p.title}</p>
                <ul className="space-y-1.5">
                  {p.points.map((pt) => (
                    <li key={pt} className="text-sm text-muted-foreground flex gap-2">
                      <span className="text-primary">•</span> {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* Mocks */}
        <Section id="mocks" icon={ClipboardList} title="Mock Test Plan" subtitle="Four simulations to run before the real test.">
          <div className="grid gap-4 sm:grid-cols-2">
            {c.mocks.map((m) => (
              <div key={m.title} className="rounded-2xl border border-border bg-card p-5">
                <p className="font-display font-bold text-foreground mb-3">{m.title}</p>
                <ul className="space-y-1.5">
                  {m.details.map((d) => (
                    <li key={d} className="text-sm text-muted-foreground flex gap-2">
                      <span className="text-primary">•</span> {d}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* Checklist */}
        <Section id="checklist" icon={CheckCircle2} title="Final Checklist" subtitle="Tick all of these before test day.">
          <div className="rounded-2xl border border-border bg-card p-5 grid gap-2 sm:grid-cols-2">
            {c.finalChecklist.map((f) => (
              <div key={f} className="text-sm text-muted-foreground flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> {f}
              </div>
            ))}
          </div>
        </Section>

        {/* Interview experiences */}
        <Section
          id="experiences"
          icon={MessageSquare}
          title="Recent Interview Experiences"
          subtitle={`First-hand write-ups from students who actually sat the ${c.name} process.`}
        >
          <InterviewExperiences companySlug={c.slug} companyName={c.name} />
        </Section>

        {/* FAQ */}
        <Section id="faq" icon={FileQuestion} title="Frequently Asked Questions">
          <div className="space-y-3">
            {c.faqs.map((f) => (
              <details key={f.q} className="rounded-xl border border-border bg-card p-4 group">
                <summary className="font-semibold text-foreground text-sm cursor-pointer list-none flex items-center justify-between gap-3">
                  {f.q}
                  <ArrowRight className="w-4 h-4 text-primary shrink-0 group-open:rotate-90 transition-transform" />
                </summary>
                <p className="text-sm text-muted-foreground mt-3">{f.a}</p>
              </details>
            ))}
          </div>
        </Section>

        {/* CTA */}
        <div className="rounded-3xl border border-primary/30 bg-primary/5 p-6 md:p-8 text-center">
          <h2 className="text-xl md:text-2xl font-display font-bold text-foreground mb-2">
            Want the full structured prep for {c.name}?
          </h2>
          <p className="text-muted-foreground mb-5 max-w-xl mx-auto">
            The Premium Vault covers Aptitude, Core CS, DSA, SQL and HR rounds with module-wise courses and drill sheets.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button asChild size="lg">
              <Link to="/premium-vault">Explore Premium Vault</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to={`/leetcode-premium-company-wise-sheet/${c.slug}`}>{c.name} Company Sheet</Link>
            </Button>
          </div>
        </div>
        <RelatedLinks
          heading={`Similar companies to ${c.name}`}
          subheading={`Other ${c.category} recruiters with a comparable hiring pattern.`}
          links={similarCompanies(c)}
        />
      </div>
    </main>
    <Footer />
  </div>
);

export default function CompanyExamPrep() {
  const { slug } = useParams();
  const company = slug ? getExamPrepCompany(slug) : undefined;
  useTrackView("company", company ? slug : undefined, company?.name);

  if (!company) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="max-w-3xl mx-auto px-4 pt-32 pb-20 text-center">
          <h1 className="text-2xl font-display font-bold text-foreground mb-3">Prep page not found</h1>
          <Link to="/company-problems" className="text-primary underline">
            Back to all companies
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return <ExamPrepContent c={company} />;
}
