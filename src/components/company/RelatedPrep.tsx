import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { examPrepCompanies, type ExamPrepCompany } from "@/data/examPrepCompanies";
import { getCompanySegment, getHiringMeta } from "@/data/companySegments";

interface RelatedLink {
  to: string;
  title: string;
  description: string;
}

/** Core CS / fundamentals pages, matched against a company's own syllabus text. */
const SUBJECT_CATALOG: { keywords: string[]; to: string; title: string; description: string }[] = [
  {
    keywords: ["sql", "query", "database", "dbms", "rdbms", "normalis", "normaliz"],
    to: "/courses/dbms-essentials",
    title: "DBMS & SQL Essentials",
    description: "Normalisation, keys, transactions and the SQL queries asked in written rounds.",
  },
  {
    keywords: ["oop", "oops", "object", "inheritance", "polymorph"],
    to: "/courses/oops-essentials",
    title: "OOPs Essentials for Interviews",
    description: "The four pillars with the exact code snippets interviewers ask you to explain.",
  },
  {
    keywords: ["operating system", "os ", "process", "deadlock", "scheduling", "memory"],
    to: "/courses/os-essentials",
    title: "Operating System Essentials",
    description: "Processes, scheduling, deadlock and memory management in interview-ready form.",
  },
  {
    keywords: ["network", "tcp", "osi", "http", "dns"],
    to: "/courses/computer-networks-essentials",
    title: "Computer Networks Essentials",
    description: "OSI vs TCP/IP, HTTP, DNS and the networking questions freshers actually get.",
  },
  {
    keywords: ["aptitude", "quantitative", "numerical", "percentage", "ratio", "time and work"],
    to: "/courses/aptitude-essentials",
    title: "Quantitative Aptitude Essentials",
    description: "Shortcut-driven revision for the aptitude section of the online test.",
  },
  {
    keywords: ["pseudo", "pseudocode"],
    to: "/courses/pseudocode-essentials",
    title: "Pseudocode Essentials",
    description: "Dry-run technique for the pseudocode MCQs in Indian IT assessments.",
  },
  {
    keywords: ["system design", "lld", "hld", "scalab", "architecture"],
    to: "/system-design",
    title: "System Design for Freshers",
    description: "Low-level and high-level design explained at fresher interview depth.",
  },
  {
    keywords: ["verbal", "english", "grammar", "reading comprehension"],
    to: "/core-cs",
    title: "Core CS Interview Question Bank",
    description: "260+ free OS, DBMS, networks and OOP questions with concise answers.",
  },
];

/** DSA practice destination, chosen by how coding-heavy the company's process is. */
function dsaLink(c: ExamPrepCompany): RelatedLink {
  const segment = getCompanySegment(c.slug, c.category);
  if (segment === "Big Tech / Product" || segment === "Finance & Quant") {
    return {
      to: "/dsa-sheets/faang",
      title: "FAANG DSA Sheet",
      description: `Pattern-first problem set for ${c.name}-style coding rounds.`,
    };
  }
  if (segment === "Indian Unicorn") {
    return {
      to: "/dsa-sheets/most-asked",
      title: "Most Asked DSA Questions Sheet",
      description: `High-frequency problems for candidates targeting ${c.name}.`,
    };
  }
  return {
    to: "/dsa-practice",
    title: "DSA 101 Practice Sheet",
    description: `Beginner-friendly problem set that matches the ${c.name} coding section.`,
  };
}

function subjectLinks(c: ExamPrepCompany): RelatedLink[] {
  const haystack = [
    ...c.syllabusSections.flatMap((s) => [s.section, ...s.groups.flatMap((g) => [g.title, ...g.items])]),
    ...c.mostAskedTopics.map((t) => `${t.topic} ${t.detail}`),
    c.examMode,
  ]
    .join(" ")
    .toLowerCase();

  const matched = SUBJECT_CATALOG.filter((s) => s.keywords.some((k) => haystack.includes(k)));
  const picked = (matched.length ? matched : SUBJECT_CATALOG.slice(0, 3)).slice(0, 3);
  return picked.map(({ to, title, description }) => ({ to, title, description }));
}

function companyLinks(c: ExamPrepCompany): RelatedLink[] {
  const segment = getCompanySegment(c.slug, c.category);
  return examPrepCompanies
    .filter((o) => o.slug !== c.slug && getCompanySegment(o.slug, o.category) === segment)
    .slice(0, 3)
    .map((o) => ({
      to: `/company-prep/${o.slug}`,
      title: `${o.name} Interview Prep Guide`,
      description: `${o.name} exam pattern, syllabus and previous year questions${
        getHiringMeta(o.slug)?.package ? ` · ${getHiringMeta(o.slug)!.package}` : ""
      }.`,
    }));
}

const Group = ({ label, links }: { label: string; links: RelatedLink[] }) =>
  links.length ? (
    <div>
      <p className="text-xs font-bold uppercase tracking-wide text-primary mb-3">{label}</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className="group rounded-2xl border border-border bg-card p-4 hover:border-primary/50 hover:shadow-md transition-all"
          >
            <p className="font-semibold text-foreground text-sm inline-flex items-center gap-1.5">
              {l.title}
              <ArrowRight className="w-3.5 h-3.5 text-primary opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
            </p>
            <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">{l.description}</p>
          </Link>
        ))}
      </div>
    </div>
  ) : null;

/**
 * Auto-generated internal linking block for company-prep pages. Everything is
 * derived from the company's own data — nothing is hardcoded per company.
 */
export function RelatedPrep({ c }: { c: ExamPrepCompany }) {
  const segment = getCompanySegment(c.slug, c.category);
  return (
    <section aria-labelledby="related-prep" className="rounded-3xl border border-border bg-card/60 p-6 md:p-8 space-y-7">
      <div>
        <h2 id="related-prep" className="text-xl md:text-2xl font-display font-bold text-foreground">
          Related Prep
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Next steps chosen from the {c.name} pattern and other {segment} recruiters.
        </p>
      </div>
      <Group label={`Other ${segment} companies`} links={companyLinks(c)} />
      <Group label="Core CS subjects for this pattern" links={subjectLinks(c)} />
      <Group label="Recommended practice path" links={[dsaLink(c)]} />
    </section>
  );
}

export default RelatedPrep;
