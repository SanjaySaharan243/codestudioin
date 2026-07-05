import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Database,
  BookOpen,
  ListChecks,
  Timer,
  Award,
  GraduationCap,
  Trophy,
  Play,
  ArrowLeft,
  Copy,
  Check,
  Lightbulb,
  AlertTriangle,
  Info,
  Code2,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import rawContent from "@/data/sqlPlacementRaw.txt?raw";

/* -------------------------------------------------------------------------- */
/*  Parser                                                                    */
/* -------------------------------------------------------------------------- */

type Block =
  | { kind: "h2"; text: string }
  | { kind: "h3"; text: string }
  | { kind: "label"; label: string; text: string }
  | { kind: "code"; lang: string; text: string }
  | { kind: "bullet"; text: string }
  | { kind: "p"; text: string };

interface ParsedModule {
  id: string;
  number: number;
  title: string;
  blocks: Block[];
}

const LABEL_RE =
  /^(Title|Definition|Definition \(interview style\)|Purpose|Example query|Result|Step‑by‑step explanation|Step-by-step explanation|Note|Notes|Interview shortcut rules|Check your understanding|Common mistakes|Typical questions|Concepts to revise|Approach|Goal|Rule|Explanation|Syntax|Use case|When to use|Best practice|Pros|Cons|Example|Examples|Analogy|Relational DB vs NoSQL|SQL Dialects|Common patterns|Interview talking point|Interview angle|Assume|Sample data|Answer)\b\s*(?:\(.*?\))?\s*:?\s*(.*)$/;

const SUBHEADING_RE = /^(\d+(?:\.\d+)*)[\.\)]?\s+(.+)$/;
const MODULE_RE = /^Module\s+(\d+)[:\s–-]+(.+)$/;

function cleanCitation(s: string): string {
  // Strip citation tokens like "geeksforgeeks", "scribd+1", "medium+1", "datacamp+2youtube", "youtubesql-practice"
  return s.replace(
    /(geeksforgeeks|scribd|medium|datacamp|youtube|sql-practice)(\+\d+)?(?:(?:geeksforgeeks|scribd|medium|datacamp|youtube|sql-practice)(?:\+\d+)?)*\.?$/gi,
    "",
  ).replace(/\s+$/,"").trim();
}

function parseModules(): {
  modules: ParsedModule[];
  checklist: string;
  interviewQA: string;
} {
  const lines = rawContent.split(/\r?\n/);
  const modules: ParsedModule[] = [];
  let current: ParsedModule | null = null;

  // Find split points for tail sections
  let tailStart = lines.length;
  let checklistStart = -1;
  let interviewStart = -1;
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i].trim();
    if (checklistStart === -1 && /^SQL Revision Checklist/i.test(l)) checklistStart = i;
    if (
      interviewStart === -1 &&
      /Here are all the interview[-\s]style SQL practice questions/i.test(l)
    )
      interviewStart = i;
  }
  tailStart = Math.min(
    ...[checklistStart, interviewStart].filter((n) => n >= 0),
  );

  const coreEnd = Number.isFinite(tailStart) ? tailStart : lines.length;

  let i = 0;
  while (i < coreEnd) {
    const raw = lines[i];
    const line = cleanCitation(raw.trim());
    if (!line) {
      i++;
      continue;
    }

    const modMatch = raw.match(MODULE_RE);
    if (modMatch) {
      if (current) modules.push(current);
      current = {
        id: `module-${modMatch[1]}`,
        number: parseInt(modMatch[1], 10),
        title: cleanCitation(modMatch[2].trim()),
        blocks: [],
      };
      i++;
      continue;
    }

    if (!current) {
      i++;
      continue;
    }

    // Code block: lone "sql" marker
    if (/^sql\s*$/i.test(line)) {
      const codeLines: string[] = [];
      i++;
      while (i < coreEnd) {
        const cLine = lines[i];
        const trimmed = cLine.trim();
        if (!trimmed) break;
        // stop when we hit a labeled line or a subheading or a check prompt
        if (LABEL_RE.test(trimmed) && !/^SELECT|^UPDATE|^INSERT|^DELETE|^CREATE|^ALTER|^DROP|^WITH|^FROM|^WHERE|^GROUP|^ORDER|^HAVING|^JOIN/i.test(trimmed)) {
          const looksLikeSql = /[();]|=|,\s*$/.test(trimmed);
          if (!looksLikeSql) break;
        }
        if (SUBHEADING_RE.test(trimmed) && !/[();]/.test(trimmed)) break;
        codeLines.push(cLine);
        if (/;\s*$/.test(trimmed)) {
          i++;
          // consume one blank line after code
          break;
        }
        i++;
      }
      current.blocks.push({
        kind: "code",
        lang: "sql",
        text: codeLines.join("\n").replace(/^\n+|\n+$/g, ""),
      });
      continue;
    }

    // Labeled block
    const lblMatch = line.match(LABEL_RE);
    if (lblMatch) {
      const label = lblMatch[1];
      let text = lblMatch[2] || "";
      // Collect follow-on non-heading lines as body until blank or labeled/subheading
      i++;
      while (i < coreEnd) {
        const nxt = lines[i];
        const nxtT = cleanCitation(nxt.trim());
        if (!nxtT) break;
        if (/^sql\s*$/i.test(nxtT)) break;
        if (MODULE_RE.test(nxt)) break;
        if (LABEL_RE.test(nxtT)) break;
        if (SUBHEADING_RE.test(nxtT)) break;
        text += (text ? "\n" : "") + nxtT;
        i++;
      }
      current.blocks.push({ kind: "label", label, text });
      continue;
    }

    // Subheading
    const subMatch = line.match(SUBHEADING_RE);
    if (subMatch) {
      const [, num, rest] = subMatch;
      const level = num.split(".").length;
      current.blocks.push({
        kind: level === 1 ? "h2" : "h3",
        text: `${num}. ${rest}`,
      });
      i++;
      continue;
    }

    // Plain paragraph line — collect consecutive plain lines as bullets
    // Each source paragraph tends to be a single line. Treat as bullet if short-ish and part of a list-ish context.
    // Simpler: if line ends with '.' and short (< 200) treat as bullet, else paragraph
    if (line.length < 220 && /[.:)]$/.test(line)) {
      current.blocks.push({ kind: "bullet", text: line });
    } else {
      current.blocks.push({ kind: "p", text: line });
    }
    i++;
  }
  if (current) modules.push(current);

  const checklist =
    checklistStart >= 0
      ? lines
          .slice(
            checklistStart,
            interviewStart > checklistStart ? interviewStart : lines.length,
          )
          .join("\n")
      : "";
  const interviewQA =
    interviewStart >= 0 ? lines.slice(interviewStart).join("\n") : "";

  return { modules, checklist, interviewQA };
}

/* -------------------------------------------------------------------------- */
/*  Sub-components                                                            */
/* -------------------------------------------------------------------------- */

function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const lines = code.split("\n");
  return (
    <div className="my-4 rounded-lg border border-border bg-muted/40 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-muted/60">
        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
          <Code2 className="w-3.5 h-3.5" /> SQL
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="h-7 px-2 text-xs"
          onClick={() => {
            navigator.clipboard.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          <span className="ml-1">{copied ? "Copied" : "Copy"}</span>
        </Button>
      </div>
      <pre className="p-4 text-xs md:text-sm overflow-x-auto font-mono leading-relaxed">
        <code className="text-foreground">
          {lines.map((ln, idx) => (
            <div key={idx} className="flex">
              <span className="select-none text-muted-foreground/60 pr-4 text-right w-8 shrink-0">
                {idx + 1}
              </span>
              <span className="whitespace-pre">{ln}</span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}

const LABEL_STYLES: Record<
  string,
  { icon: any; className: string; title: string }
> = {
  Note: { icon: Info, className: "border-blue-500/30 bg-blue-500/5", title: "Note" },
  Notes: { icon: Info, className: "border-blue-500/30 bg-blue-500/5", title: "Notes" },
  "Check your understanding": {
    icon: Lightbulb,
    className: "border-amber-500/30 bg-amber-500/5",
    title: "Check Your Understanding",
  },
  "Common mistakes": {
    icon: AlertTriangle,
    className: "border-red-500/30 bg-red-500/5",
    title: "Common Mistakes",
  },
  "Interview shortcut rules": {
    icon: Sparkles,
    className: "border-purple-500/30 bg-purple-500/5",
    title: "Interview Shortcut",
  },
  "Interview talking point": {
    icon: Sparkles,
    className: "border-purple-500/30 bg-purple-500/5",
    title: "Interview Talking Point",
  },
  "Interview angle": {
    icon: Sparkles,
    className: "border-purple-500/30 bg-purple-500/5",
    title: "Interview Angle",
  },
  "Best practice": {
    icon: Trophy,
    className: "border-emerald-500/30 bg-emerald-500/5",
    title: "Best Practice",
  },
};

function LabeledBlock({ label, text }: { label: string; text: string }) {
  const style = LABEL_STYLES[label];
  const bodyLines = text.split("\n").filter(Boolean);
  if (style) {
    const Icon = style.icon;
    return (
      <div className={`my-4 rounded-lg border p-4 ${style.className}`}>
        <div className="flex items-center gap-2 mb-2 font-semibold text-sm">
          <Icon className="w-4 h-4" /> {style.title}
        </div>
        <div className="text-sm text-foreground/90 space-y-1.5">
          {bodyLines.map((l, i) => (
            <p key={i}>{l}</p>
          ))}
        </div>
      </div>
    );
  }
  // Generic label
  return (
    <div className="my-3">
      <div className="text-xs font-semibold uppercase tracking-wide text-primary mb-1">
        {label}
      </div>
      <div className="text-sm text-foreground/90 space-y-1.5">
        {bodyLines.map((l, i) => (
          <p key={i}>{l}</p>
        ))}
      </div>
    </div>
  );
}

function RenderBlocks({ blocks }: { blocks: Block[] }) {
  // Group consecutive bullets
  const grouped: (Block | { kind: "bulletGroup"; items: string[] })[] = [];
  for (const b of blocks) {
    if (b.kind === "bullet") {
      const last = grouped[grouped.length - 1];
      if (last && (last as any).kind === "bulletGroup") {
        (last as any).items.push(b.text);
      } else {
        grouped.push({ kind: "bulletGroup", items: [b.text] });
      }
    } else {
      grouped.push(b);
    }
  }
  return (
    <div className="prose prose-sm dark:prose-invert max-w-none">
      {grouped.map((b, idx) => {
        if ((b as any).kind === "bulletGroup") {
          return (
            <ul key={idx} className="list-disc pl-5 space-y-1.5 my-3 text-sm">
              {(b as any).items.map((t: string, i: number) => (
                <li key={i} className="text-foreground/90">{t}</li>
              ))}
            </ul>
          );
        }
        switch (b.kind) {
          case "h2":
            return (
              <h3
                key={idx}
                className="text-lg md:text-xl font-display font-semibold mt-6 mb-2 text-foreground scroll-mt-24"
              >
                {b.text}
              </h3>
            );
          case "h3":
            return (
              <h4
                key={idx}
                className="text-base font-semibold mt-4 mb-1.5 text-foreground/90"
              >
                {b.text}
              </h4>
            );
          case "code":
            return <CodeBlock key={idx} code={b.text} />;
          case "label":
            return <LabeledBlock key={idx} label={b.label} text={b.text} />;
          case "p":
            return (
              <p key={idx} className="text-sm text-foreground/90 my-2 leading-relaxed">
                {b.text}
              </p>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Static data                                                               */
/* -------------------------------------------------------------------------- */

const MODULE_META: Record<
  number,
  { desc: string; topics: number; time: string; difficulty: string; emoji: string }
> = {
  1: { desc: "SQL fundamentals, DDL commands, data types & constraints.", topics: 5, time: "45 min", difficulty: "Beginner", emoji: "📚" },
  2: { desc: "DML operations, SELECT queries, filtering & aggregations.", topics: 6, time: "60 min", difficulty: "Beginner", emoji: "🔍" },
  3: { desc: "All joins, subqueries, correlated queries & CTEs.", topics: 5, time: "70 min", difficulty: "Intermediate", emoji: "🔗" },
  4: { desc: "Window functions, string/date functions & CASE.", topics: 5, time: "75 min", difficulty: "Intermediate", emoji: "🚀" },
  5: { desc: "Indexes, views, transactions & stored procedures.", topics: 4, time: "60 min", difficulty: "Intermediate", emoji: "⚙️" },
  6: { desc: "Top interview challenges: Nth salary, duplicates, optimization.", topics: 4, time: "80 min", difficulty: "Advanced", emoji: "🏆" },
};

const QUIZZES: Record<number, { q: string; opts: string[]; a: number; exp: string }[]> = {
  1: [
    {
      q: "Which command permanently removes a table structure and its data?",
      opts: ["DELETE", "TRUNCATE", "DROP", "ALTER"],
      a: 2,
      exp: "DROP removes the table itself. DELETE/TRUNCATE only remove rows.",
    },
    {
      q: "Which constraint ensures a column has no NULL and no duplicates?",
      opts: ["UNIQUE", "NOT NULL", "PRIMARY KEY", "CHECK"],
      a: 2,
      exp: "PRIMARY KEY = NOT NULL + UNIQUE combined.",
    },
    {
      q: "Ideal type to store monetary values?",
      opts: ["FLOAT", "DOUBLE", "DECIMAL", "REAL"],
      a: 2,
      exp: "DECIMAL is exact; FLOAT/DOUBLE cause rounding errors.",
    },
  ],
  2: [
    {
      q: "Which clause filters GROUPED rows?",
      opts: ["WHERE", "HAVING", "GROUP BY", "ORDER BY"],
      a: 1,
      exp: "HAVING filters after aggregation; WHERE filters before.",
    },
    {
      q: "COUNT(column) ignores which values?",
      opts: ["0", "Empty strings", "NULLs", "Negative numbers"],
      a: 2,
      exp: "COUNT(col) skips NULLs; COUNT(*) counts every row.",
    },
    {
      q: "Which operator matches a pattern like 'A%'?",
      opts: ["IN", "BETWEEN", "LIKE", "IS"],
      a: 2,
      exp: "LIKE with wildcards % and _.",
    },
  ],
  3: [
    {
      q: "Which join returns all rows from the left table plus matched rows from the right?",
      opts: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "CROSS JOIN"],
      a: 1,
      exp: "LEFT JOIN keeps all left rows; unmatched right = NULL.",
    },
    {
      q: "A subquery that references the outer query is called?",
      opts: ["Scalar", "Nested", "Correlated", "Derived"],
      a: 2,
      exp: "Correlated subqueries reference outer table columns.",
    },
    {
      q: "Which construct creates a temporary named result set for a query?",
      opts: ["View", "CTE", "Index", "Trigger"],
      a: 1,
      exp: "CTE (WITH ... AS) exists for one query only.",
    },
  ],
  4: [
    {
      q: "Which window function assigns same rank with gaps for ties?",
      opts: ["ROW_NUMBER", "RANK", "DENSE_RANK", "NTILE"],
      a: 1,
      exp: "RANK gives gaps; DENSE_RANK has none; ROW_NUMBER is unique.",
    },
    {
      q: "LAG(salary,1) returns?",
      opts: ["Next row's salary", "Previous row's salary", "Max salary", "Running total"],
      a: 1,
      exp: "LAG looks at previous row within partition.",
    },
    {
      q: "Best clause for conditional column values?",
      opts: ["IF", "CASE", "SWITCH", "WHEN"],
      a: 1,
      exp: "Standard SQL uses CASE WHEN ... THEN ... END.",
    },
  ],
  5: [
    {
      q: "Indexes primarily improve which operation?",
      opts: ["INSERT", "SELECT with WHERE", "DELETE", "TRUNCATE"],
      a: 1,
      exp: "Indexes speed up lookups but slow writes.",
    },
    {
      q: "Which ACID property ensures a transaction fully completes or fully rolls back?",
      opts: ["Atomicity", "Consistency", "Isolation", "Durability"],
      a: 0,
      exp: "Atomicity = all-or-nothing.",
    },
    {
      q: "Which stores the query result physically for fast reads?",
      opts: ["View", "Materialized View", "CTE", "Subquery"],
      a: 1,
      exp: "Materialized views store data on disk; must be refreshed.",
    },
  ],
  6: [
    {
      q: "Best pattern to find Nth highest salary?",
      opts: ["ORDER BY only", "DISTINCT + LIMIT/OFFSET or DENSE_RANK", "SELECT MAX twice", "GROUP BY salary"],
      a: 1,
      exp: "DENSE_RANK() or DISTINCT+OFFSET are standard interview answers.",
    },
    {
      q: "To delete duplicates keeping the latest, use?",
      opts: ["DELETE with LIMIT", "GROUP BY + DELETE", "CTE + ROW_NUMBER() then DELETE", "TRUNCATE"],
      a: 2,
      exp: "PARTITION duplicates, keep rn=1, delete the rest.",
    },
    {
      q: "First step to optimise a slow query?",
      opts: ["Add SELECT *", "Run EXPLAIN / query plan", "Drop indexes", "Rewrite in NoSQL"],
      a: 1,
      exp: "EXPLAIN reveals scans, join order and index usage.",
    },
  ],
};

const CHECKLIST_ITEMS: { module: string; items: string[] }[] = [
  {
    module: "Module 1 – SQL Basics & DDL",
    items: [
      "What is SQL, relational DB vs NoSQL, common dialects",
      "DDL: CREATE, ALTER, DROP, TRUNCATE",
      "Data types: INT, VARCHAR, DATE, DECIMAL, BOOLEAN",
      "Constraints: NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY, CHECK, DEFAULT",
      "Design a CREATE TABLE for a real scenario",
    ],
  },
  {
    module: "Module 2 – DML & SELECT",
    items: [
      "INSERT, UPDATE, DELETE with WHERE",
      "SELECT, aliases, DISTINCT, ORDER BY",
      "Filtering: WHERE, BETWEEN, IN, LIKE, IS NULL",
      "COUNT, SUM, AVG, MIN, MAX & NULL handling",
      "GROUP BY + HAVING",
    ],
  },
  {
    module: "Module 3 – Joins & Subqueries",
    items: [
      "INNER, LEFT, RIGHT, FULL OUTER, SELF JOIN",
      "Scalar, table, and correlated subqueries",
      "CTEs using WITH (single + multi-CTE)",
      "Find rows in one table not in another",
    ],
  },
  {
    module: "Module 4 – Advanced SQL",
    items: [
      "ROW_NUMBER, RANK, DENSE_RANK with PARTITION BY",
      "LAG / LEAD for row comparisons",
      "String functions: CONCAT, SUBSTRING, TRIM, REPLACE",
      "Date functions: NOW, DATEDIFF, EXTRACT",
      "CASE for conditional logic",
    ],
  },
  {
    module: "Module 5 – Indexes, Views & Transactions",
    items: [
      "Indexes: simple, composite, clustered vs non-clustered",
      "Views vs materialized views",
      "ACID + BEGIN, COMMIT, ROLLBACK, SAVEPOINT",
      "Stored procedures vs functions",
    ],
  },
  {
    module: "Module 6 – Interview Challenges",
    items: [
      "Nth highest salary & Top-N per group",
      "Duplicate detection & removal",
      "Query optimisation with EXPLAIN",
      "Explain a query design in an interview",
    ],
  },
];

const INTERVIEW_BANKS = [
  {
    title: "Module 1 – SQL Basics & DDL",
    difficulty: "Basic",
    questions: [
      "What is SQL, and how is it different from NoSQL?",
      "What are relational databases?",
      "What is a SQL dialect? Name any three.",
      "Write a CREATE TABLE query for an employees table with proper data types and constraints.",
      "What is the difference between CREATE, ALTER, DROP, and TRUNCATE?",
      "What happens if you use DROP TABLE on a table?",
      "What is the difference between DELETE and TRUNCATE?",
      "Why is PRIMARY KEY important?",
      "What is the difference between PRIMARY KEY and UNIQUE?",
      "What is a FOREIGN KEY and why is it used?",
      "What is the use of CHECK constraint?",
      "What is the purpose of DEFAULT constraint?",
      "Which data type would you use for salary: FLOAT or DECIMAL, and why?",
      "Which data type would you use for long text like comments?",
      "Design a students table with roll number, name, email, CGPA, and admission date.",
    ],
  },
  {
    title: "Module 2 – DML & SELECT",
    difficulty: "Basic",
    questions: [
      "What is DML?",
      "Write an INSERT INTO query for the employees table.",
      "What happens if you omit a column while inserting data?",
      "What is the purpose of UPDATE?",
      "What is the danger of running UPDATE without WHERE?",
      "How do you fetch specific columns instead of SELECT *?",
      "What is DISTINCT used for?",
      "What does ORDER BY do?",
      "How do you sort by multiple columns?",
      "What is the difference between WHERE and HAVING?",
      "How do BETWEEN, IN, and LIKE work?",
      "Which aggregate functions exist and how do they treat NULL?",
      "How does GROUP BY change a query's output?",
      "Write a query for total sales per customer.",
    ],
  },
  {
    title: "Module 3 – Joins & Subqueries",
    difficulty: "Intermediate",
    questions: [
      "Explain INNER, LEFT, RIGHT, FULL OUTER, SELF joins.",
      "Which join keeps unmatched rows from both sides?",
      "What is a subquery? Give an example.",
      "What is a correlated subquery? Why is it slower?",
      "What is a CTE and when would you use one?",
      "Find employees earning above their department's average.",
      "Find departments with no employees.",
      "Combine customer and order data using JOIN.",
    ],
  },
  {
    title: "Module 4 – Advanced SQL",
    difficulty: "Intermediate",
    questions: [
      "Difference between ROW_NUMBER, RANK, DENSE_RANK.",
      "What does PARTITION BY do inside a window function?",
      "What do LAG and LEAD return?",
      "Common string functions: CONCAT, SUBSTRING, UPPER, LOWER, TRIM, LENGTH, REPLACE.",
      "Common date functions: NOW, DATE, DATEDIFF, EXTRACT.",
      "Difference between simple CASE and searched CASE.",
      "Classify salary into Low, Medium, High bands.",
      "Classify students based on CGPA using CASE.",
    ],
  },
  {
    title: "Module 5 – Indexes, Views & Transactions",
    difficulty: "Advanced",
    questions: [
      "What is an index and why is it used?",
      "Trade-off of using indexes on write-heavy tables.",
      "On which columns should you create indexes?",
      "Difference between clustered and non-clustered indexes.",
      "What is a composite index?",
      "What is a view? When is it updatable?",
      "What is a materialized view?",
      "Explain ACID properties.",
      "Purpose of BEGIN, COMMIT, ROLLBACK, SAVEPOINT.",
      "Difference between stored procedure and function.",
      "When would you use IN vs OUT parameters?",
    ],
  },
  {
    title: "Module 6 – Interview SQL Challenges",
    difficulty: "Advanced",
    questions: [
      "Find the 2nd, 3rd and Nth highest salary.",
      "Find top 3 salaries per department.",
      "Find duplicates in a table using GROUP BY + HAVING.",
      "Delete duplicates keeping the latest using ROW_NUMBER().",
      "Find rows in one table but not another.",
      "How do you optimise a slow SQL query? Steps.",
      "Why avoid SELECT * in production queries?",
      "Explain how you would approach a top-N per group problem.",
      "What is EXPLAIN used for?",
      "Common SQL interview traps to watch out for.",
    ],
  },
  {
    title: "Mixed Placement Practice",
    difficulty: "Scenario",
    questions: [
      "Design a table with proper constraints for a real-world scenario.",
      "Write queries combining WHERE, GROUP BY, and HAVING.",
      "Use joins to combine customer and order data.",
      "Use a correlated subquery to compare a row with its group average.",
      "Use ROW_NUMBER() to rank rows within categories.",
      "Use CASE to classify values into categories.",
      "Explain how indexes improve query speed.",
      "Explain a transaction with money transfer example.",
      "Find duplicates and remove them safely.",
      "Write a query for top-N results in each group.",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export default function SQLPlacementCourse() {
  const { modules } = useMemo(() => parseModules(), []);

  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try {
      return JSON.parse(localStorage.getItem("sql-course-progress") || "{}");
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem("sql-course-progress", JSON.stringify(checked));
  }, [checked]);

  // SEO
  useEffect(() => {
    const prevTitle = document.title;
    document.title = "SQL Placement Course – 6 Modules · CodeStudio Premium";
    const setMeta = (name: string, content: string, attr: "name" | "property" = "name") => {
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    const desc =
      "Master SQL for placements — 6 modules, 30 topics, DDL/DML, joins, subqueries, window functions, indexes, transactions & top interview challenges.";
    setMeta("description", desc);
    setMeta("og:title", "SQL Placement Course · CodeStudio Premium", "property");
    setMeta("og:description", desc, "property");
    setMeta("og:type", "website", "property");
    setMeta("twitter:card", "summary_large_image");
    return () => { document.title = prevTitle; };
  }, []);

  const totalChecklist = CHECKLIST_ITEMS.reduce((s, m) => s + m.items.length, 0);
  const doneChecklist = Object.values(checked).filter(Boolean).length;
  const progressPct = totalChecklist ? Math.round((doneChecklist / totalChecklist) * 100) : 0;

  const navSections = [
    { id: "hero", label: "Introduction" },
    ...modules.map((m) => ({ id: m.id, label: `Module ${m.number}` })),
    { id: "interview", label: "Interview Questions" },
    { id: "checklist", label: "Revision Checklist" },
    { id: "final-quiz", label: "Final CTA" },
  ];

  const [activeSection, setActiveSection] = useState<string>("hero");
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    navSections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modules.length]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 pt-20">
        {/* Hero */}
        <section
          id="hero"
          className="relative overflow-hidden border-b border-border bg-gradient-to-br from-blue-500/10 via-primary/5 to-transparent"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--primary)/0.12),transparent_60%)]" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
            <Link
              to="/premium-vault"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Premium Vault
            </Link>
            <div className="grid md:grid-cols-[1fr_auto] gap-8 items-center">
              <div>
                <Badge className="mb-4" variant="secondary">
                  <Sparkles className="w-3 h-3 mr-1" /> Premium SQL Course
                </Badge>
                <h1 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4 leading-tight">
                  SQL for Placements
                  <span className="block text-primary">Complete Condensed Syllabus</span>
                </h1>
                <p className="text-base md:text-lg text-muted-foreground max-w-2xl mb-6">
                  A focused 6-module playbook covering everything you need for
                  campus placements, product-based SDE rounds and analyst
                  interviews — from DDL fundamentals to window functions and
                  optimisation challenges.
                </p>
                <div className="flex flex-wrap gap-3 mb-6 text-sm">
                  <Badge variant="outline" className="gap-1">
                    <Timer className="w-3.5 h-3.5" /> ~6 hrs self-paced
                  </Badge>
                  <Badge variant="outline" className="gap-1">
                    <GraduationCap className="w-3.5 h-3.5" /> Beginner → Intermediate
                  </Badge>
                  <Badge variant="outline" className="gap-1">
                    <Award className="w-3.5 h-3.5" /> Interview Ready
                  </Badge>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button
                    size="lg"
                    onClick={() =>
                      document
                        .getElementById(modules[0]?.id)
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                  >
                    <Play className="w-4 h-4" /> Start Learning
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() =>
                      document
                        .getElementById("modules")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                  >
                    View Modules
                  </Button>
                </div>
              </div>
              <div className="hidden md:flex justify-center">
                <div className="w-48 h-48 rounded-3xl bg-gradient-to-br from-primary/20 to-blue-500/20 border border-primary/20 flex items-center justify-center backdrop-blur-sm">
                  <Database className="w-24 h-24 text-primary" strokeWidth={1.5} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { icon: BookOpen, label: "Modules", value: "6" },
              { icon: ListChecks, label: "Topics", value: "30" },
              { icon: Award, label: "Quizzes", value: "6" },
              { icon: Trophy, label: "Interview Ready", value: "✓" },
              { icon: Timer, label: "Self-paced", value: "6h" },
              { icon: GraduationCap, label: "Certificate", value: "Yes" },
            ].map((s) => (
              <Card
                key={s.label}
                className="text-center hover:shadow-md transition-all hover:-translate-y-0.5 animate-fade-in"
              >
                <CardContent className="p-4">
                  <s.icon className="w-5 h-5 mx-auto mb-2 text-primary" />
                  <div className="text-xl font-bold text-foreground">{s.value}</div>
                  <div className="text-xs text-muted-foreground">{s.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Progress */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <ListChecks className="w-4 h-4 text-primary" /> Your Learning Progress
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Progress value={progressPct} />
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                <div>
                  <div className="text-muted-foreground">Completed items</div>
                  <div className="font-semibold text-foreground">{doneChecklist} / {totalChecklist}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Modules</div>
                  <div className="font-semibold text-foreground">6</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Topics remaining</div>
                  <div className="font-semibold text-foreground">{totalChecklist - doneChecklist}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Completion</div>
                  <div className="font-semibold text-primary">{progressPct}%</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Body with sticky nav */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="grid lg:grid-cols-[220px_1fr] gap-8">
            {/* Sticky Sidebar */}
            <aside className="hidden lg:block">
              <nav className="sticky top-24 space-y-1">
                <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 px-3">
                  On this page
                </div>
                {navSections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors ${
                      activeSection === s.id
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    }`}
                  >
                    <ChevronRight className="w-3.5 h-3.5" /> {s.label}
                  </a>
                ))}
              </nav>
            </aside>

            {/* Content */}
            <div id="modules" className="min-w-0 space-y-6">
              {modules.map((m) => {
                const meta = MODULE_META[m.number];
                return (
                  <Card
                    key={m.id}
                    id={m.id}
                    className="scroll-mt-24 overflow-hidden"
                  >
                    <Accordion type="single" collapsible defaultValue={m.number === 1 ? m.id : undefined}>
                      <AccordionItem value={m.id} className="border-0">
                        <AccordionTrigger className="px-6 hover:no-underline">
                          <div className="flex-1 flex items-start gap-4 text-left">
                            <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-xl shrink-0">
                              {meta?.emoji || "📘"}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1 flex-wrap">
                                <Badge variant="secondary" className="text-[10px]">
                                  Module {m.number}
                                </Badge>
                                {meta && (
                                  <>
                                    <Badge variant="outline" className="text-[10px]">
                                      {meta.topics} topics
                                    </Badge>
                                    <Badge variant="outline" className="text-[10px]">
                                      <Timer className="w-3 h-3 mr-1" />
                                      {meta.time}
                                    </Badge>
                                    <Badge variant="outline" className="text-[10px]">
                                      {meta.difficulty}
                                    </Badge>
                                  </>
                                )}
                              </div>
                              <div className="text-base md:text-lg font-display font-semibold text-foreground">
                                {m.title}
                              </div>
                              {meta && (
                                <div className="text-xs text-muted-foreground mt-1">
                                  {meta.desc}
                                </div>
                              )}
                            </div>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-6">
                          <RenderBlocks blocks={m.blocks} />

                          {/* Module quiz */}
                          {QUIZZES[m.number] && (
                            <ModuleQuiz
                              moduleNum={m.number}
                              questions={QUIZZES[m.number]}
                            />
                          )}
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </Card>
                );
              })}

              {/* Interview Questions */}
              <section id="interview" className="scroll-mt-24 pt-6">
                <div className="flex items-center gap-2 mb-4">
                  <Trophy className="w-5 h-5 text-primary" />
                  <h2 className="text-2xl font-display font-bold text-foreground">
                    Interview Challenge Bank
                  </h2>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Every interview question from the syllabus, organised by
                  module and difficulty. Practise these out loud.
                </p>
                <Accordion type="multiple" className="space-y-3">
                  {INTERVIEW_BANKS.map((bank, i) => (
                    <Card key={i}>
                      <AccordionItem value={`bank-${i}`} className="border-0">
                        <AccordionTrigger className="px-5 hover:no-underline">
                          <div className="flex items-center gap-3 flex-1 text-left">
                            <Badge variant="secondary" className="text-[10px]">
                              {bank.difficulty}
                            </Badge>
                            <span className="font-semibold text-foreground">
                              {bank.title}
                            </span>
                            <span className="text-xs text-muted-foreground ml-auto pr-2">
                              {bank.questions.length} Qs
                            </span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-5 pb-5">
                          <ol className="list-decimal pl-5 space-y-2 text-sm text-foreground/90">
                            {bank.questions.map((q, qi) => (
                              <li key={qi}>{q}</li>
                            ))}
                          </ol>
                        </AccordionContent>
                      </AccordionItem>
                    </Card>
                  ))}
                </Accordion>
              </section>

              {/* Revision Checklist */}
              <section id="checklist" className="scroll-mt-24 pt-6">
                <div className="flex items-center gap-2 mb-4">
                  <ListChecks className="w-5 h-5 text-primary" />
                  <h2 className="text-2xl font-display font-bold text-foreground">
                    Final Revision Checklist
                  </h2>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Tick items as you master them — progress saves automatically.
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  {CHECKLIST_ITEMS.map((mod, mi) => (
                    <Card key={mi}>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">{mod.module}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        {mod.items.map((item, ii) => {
                          const key = `${mi}-${ii}`;
                          return (
                            <label
                              key={key}
                              className="flex items-start gap-2 text-sm cursor-pointer group"
                            >
                              <Checkbox
                                checked={!!checked[key]}
                                onCheckedChange={(v) =>
                                  setChecked((prev) => ({ ...prev, [key]: !!v }))
                                }
                                className="mt-0.5"
                              />
                              <span
                                className={`transition-colors ${
                                  checked[key]
                                    ? "line-through text-muted-foreground"
                                    : "text-foreground/90 group-hover:text-foreground"
                                }`}
                              >
                                {item}
                              </span>
                            </label>
                          );
                        })}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>

              {/* Final CTA */}
              <section
                id="final-quiz"
                className="scroll-mt-24 pt-6"
              >
                <Card className="bg-gradient-to-br from-primary/10 via-blue-500/5 to-transparent border-primary/20 overflow-hidden">
                  <CardContent className="p-8 md:p-12 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-primary/15 border border-primary/20 flex items-center justify-center mx-auto mb-4">
                      <Trophy className="w-8 h-8 text-primary" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-display font-bold mb-2 text-foreground">
                      Congratulations!
                    </h2>
                    <p className="text-muted-foreground max-w-xl mx-auto mb-6">
                      You've completed the CodeStudio SQL Placement Course. Take
                      the final quiz, revise, and lock in your placement round
                      confidence.
                    </p>
                    <div className="flex flex-wrap gap-3 justify-center">
                      <Button size="lg" onClick={() => document.getElementById("modules")?.scrollIntoView({ behavior: "smooth" })}>
                        <BookOpen className="w-4 h-4" /> Review Course
                      </Button>
                      <Button size="lg" variant="outline" asChild>
                        <Link to="/skill-quiz">Start Quiz</Link>
                      </Button>
                      <Button size="lg" variant="outline" asChild>
                        <Link to="/premium-vault"><ArrowLeft className="w-4 h-4" /> Back to Courses</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </section>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function ModuleQuiz({
  moduleNum,
  questions,
}: {
  moduleNum: number;
  questions: { q: string; opts: string[]; a: number; exp: string }[];
}) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const score = Object.entries(answers).filter(
    ([i, a]) => questions[Number(i)]?.a === a,
  ).length;

  return (
    <div className="mt-6 rounded-lg border border-primary/20 bg-primary/5 p-5">
      <div className="flex items-center gap-2 mb-4">
        <Award className="w-4 h-4 text-primary" />
        <h4 className="font-semibold text-foreground">
          Module {moduleNum} Quiz
        </h4>
      </div>
      <div className="space-y-5">
        {questions.map((q, i) => (
          <div key={i}>
            <div className="text-sm font-medium mb-2 text-foreground">
              {i + 1}. {q.q}
            </div>
            <div className="grid sm:grid-cols-2 gap-2">
              {q.opts.map((opt, oi) => {
                const picked = answers[i] === oi;
                const correct = submitted && q.a === oi;
                const wrong = submitted && picked && q.a !== oi;
                return (
                  <button
                    key={oi}
                    onClick={() =>
                      !submitted && setAnswers({ ...answers, [i]: oi })
                    }
                    className={`text-left text-sm px-3 py-2 rounded-md border transition-colors ${
                      correct
                        ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                        : wrong
                          ? "border-red-500/40 bg-red-500/10 text-red-700 dark:text-red-300"
                          : picked
                            ? "border-primary bg-primary/10 text-foreground"
                            : "border-border hover:border-primary/50 text-foreground/80"
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {submitted && (
              <div className="mt-2 text-xs text-muted-foreground">
                <span className="font-medium text-primary">Explanation:</span>{" "}
                {q.exp}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-3 items-center">
        {!submitted ? (
          <Button
            size="sm"
            onClick={() => setSubmitted(true)}
            disabled={Object.keys(answers).length !== questions.length}
          >
            Submit Quiz
          </Button>
        ) : (
          <>
            <Badge variant="secondary">
              Score: {score} / {questions.length}
            </Badge>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setAnswers({});
                setSubmitted(false);
              }}
            >
              Retry
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
