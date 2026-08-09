import { useState } from "react";
import { AlertTriangle, CheckCircle, ScanSearch, ArrowRight } from "lucide-react";

type Issue = {
  id: string;
  label: string;
  detail: string;
  ruleId: string;
  ruleLabel: string;
};

const STANDARD_HEADERS = ["experience", "projects", "education", "skills"];
const CREATIVE_HEADERS = ["my journey", "what i've built", "what i have built", "about me", "my story"];
const FANCY_CHARS = /[★➤✦✧●▪◆❖»▶✔✅🚀💡📌🔥]/u;
const WEAK_OPENERS = /(^|\n)\s*[-•*]?\s*(responsible for|worked on|helped with)/i;

function analyze(text: string): { issues: Issue[]; passed: string[] } {
  const issues: Issue[] = [];
  const passed: string[] = [];
  const lower = text.toLowerCase();

  // Columns / tabular layout detection
  const lines = text.split("\n");
  const columnish = lines.filter((l) => /\S {4,}\S+ {4,}\S/.test(l) || /\t.*\t/.test(l)).length;
  if (columnish >= 4) {
    issues.push({
      id: "columns",
      label: "Columns detected",
      detail: `${columnish} lines look like multi-column or tabular layout. Parsers read top-to-bottom and scramble columns.`,
      ruleId: "rule-layout",
      ruleLabel: "Layout rules",
    });
  } else {
    passed.push("Single-column reading order looks intact");
  }

  // Standard section headers
  const missing = STANDARD_HEADERS.filter((h) => !lower.includes(h));
  if (missing.length) {
    issues.push({
      id: "headers",
      label: "Missing standard section header",
      detail: `Not found: ${missing.map((m) => m[0].toUpperCase() + m.slice(1)).join(", ")}. ATS matches exact standard labels.`,
      ruleId: "rule-content",
      ruleLabel: "Content rules",
    });
  } else {
    passed.push("All four standard section headers present");
  }

  const creative = CREATIVE_HEADERS.filter((h) => lower.includes(h));
  if (creative.length) {
    issues.push({
      id: "creative-headers",
      label: "Non-standard section header",
      detail: `Found "${creative[0]}". Use Experience / Projects / Education / Skills instead.`,
      ruleId: "rule-content",
      ruleLabel: "Content rules",
    });
  }

  // Contact info
  if (!/[\w.+-]+@[\w-]+\.\w{2,}/.test(text)) {
    issues.push({
      id: "email",
      label: "No email address found",
      detail: "Contact details must sit in the document body, not only in a header or footer.",
      ruleId: "rule-layout",
      ruleLabel: "Layout rules",
    });
  } else {
    passed.push("Email address found in the body text");
  }

  if (!/(\+?\d[\d\s-]{8,})/.test(text)) {
    issues.push({
      id: "phone",
      label: "No phone number found",
      detail: "Add a reachable phone number next to your email.",
      ruleId: "rule-layout",
      ruleLabel: "Layout rules",
    });
  }

  // Special characters
  if (FANCY_CHARS.test(text)) {
    issues.push({
      id: "special-chars",
      label: "ATS-unfriendly characters",
      detail: "Emoji or decorative dividers (★, ➤, ✦) found. Use plain text and standard bullets.",
      ruleId: "rule-keywords",
      ruleLabel: "Keyword rules",
    });
  } else {
    passed.push("No emoji or decorative dividers");
  }

  // Mixed bullets
  const bulletKinds = ["•", "- ", "* ", "▪"].filter((b) => text.includes(b));
  if (bulletKinds.length > 1) {
    issues.push({
      id: "bullets",
      label: "Mixed bullet styles",
      detail: `Found ${bulletKinds.length} different bullet characters. Pick one and use it everywhere.`,
      ruleId: "rule-typography",
      ruleLabel: "Typography rules",
    });
  }

  // Weak openers
  if (WEAK_OPENERS.test(text)) {
    issues.push({
      id: "weak-verbs",
      label: "Weak bullet openers",
      detail: 'Bullets starting with "Responsible for" / "Worked on". Lead with Built, Designed, Implemented, Reduced, Optimized.',
      ruleId: "rule-content",
      ruleLabel: "Content rules",
    });
  } else {
    passed.push("No weak bullet openers detected");
  }

  // First person
  if (/(^|\s)(I|my|me)(\s|,|\.|')/.test(text)) {
    issues.push({
      id: "first-person",
      label: "First-person pronouns",
      detail: 'Remove "I", "my", "me" — resumes use an implied third-person voice.',
      ruleId: "rule-content",
      ruleLabel: "Content rules",
    });
  }

  // Quantification
  if (!/\d+\s?%|\d+\s?(ms|users|x\b)/i.test(text)) {
    issues.push({
      id: "metrics",
      label: "No quantified impact",
      detail: 'Add numbers: "Reduced query time by 40%" beats "Improved performance".',
      ruleId: "rule-content",
      ruleLabel: "Content rules",
    });
  } else {
    passed.push("Quantified results found");
  }

  // Length signal
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  if (words > 700) {
    issues.push({
      id: "length",
      label: "Likely longer than one page",
      detail: `${words} words. A one-page fresher resume is typically 350–600 words.`,
      ruleId: "rule-file-length",
      ruleLabel: "File & length rules",
    });
  } else if (words > 100) {
    passed.push("Length is within a one-page budget");
  }

  return { issues, passed };
}

export function FreeATSChecker() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<{ issues: Issue[]; passed: string[] } | null>(null);

  const run = () => {
    if (text.trim().split(/\s+/).filter(Boolean).length < 40) {
      setResult({
        issues: [
          {
            id: "too-short",
            label: "Not enough text to analyse",
            detail: "Paste your full resume text (at least ~40 words) to get a real check.",
            ruleId: "rule-file-length",
            ruleLabel: "File & length rules",
          },
        ],
        passed: [],
      });
      return;
    }
    setResult(analyze(text));
  };

  const total = result ? result.issues.length + result.passed.length : 0;
  const score = result && total ? Math.round((result.passed.length / total) * 100) : 0;

  return (
    <section id="ats-checker" className="py-16 border-t border-border scroll-mt-28">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-3">
            Free ATS Checker
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Paste your resume text (open your PDF, select all, copy). Runs entirely in your browser — nothing is uploaded.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={10}
            placeholder="Paste your resume text here…"
            className="w-full rounded-xl bg-secondary/30 border border-border p-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 resize-y font-mono"
          />
          <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
            <span className="text-xs text-muted-foreground">
              {text.trim() ? `${text.trim().split(/\s+/).filter(Boolean).length} words` : "No text yet"}
            </span>
            <button
              onClick={run}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors"
            >
              <ScanSearch className="w-4 h-4" /> Check My Resume
            </button>
          </div>
        </div>

        {result && (
          <div className="mt-8 space-y-6">
            {result.passed.length > 0 && (
              <div className="rounded-2xl border border-border bg-card p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-bold text-foreground">Formatting Score</h3>
                  <span className="text-2xl font-bold text-primary">{score}%</span>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${score}%` }} />
                </div>
                <p className="text-xs text-muted-foreground mt-3">
                  Based on {total} formatting checks — this is a structural check, not a keyword-match score.
                </p>
              </div>
            )}

            {result.issues.length > 0 && (
              <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5">
                <h3 className="font-display font-bold text-foreground mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-500" />
                  Formatting Issues ({result.issues.length})
                </h3>
                <ul className="space-y-4">
                  {result.issues.map((iss) => (
                    <li key={iss.id} className="pb-4 border-b border-border last:border-0 last:pb-0">
                      <p className="font-semibold text-foreground text-sm">{iss.label}</p>
                      <p className="text-sm text-muted-foreground mt-1">{iss.detail}</p>
                      <a
                        href={`#${iss.ruleId}`}
                        className="inline-flex items-center gap-1.5 mt-2 text-xs font-bold text-primary hover:underline"
                      >
                        Fix it: {iss.ruleLabel} <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {result.passed.length > 0 && (
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-5">
                <h3 className="font-display font-bold text-foreground mb-4 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-500" /> Passed ({result.passed.length})
                </h3>
                <ul className="space-y-2">
                  {result.passed.map((p) => (
                    <li key={p} className="text-sm text-muted-foreground flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" /> {p}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
