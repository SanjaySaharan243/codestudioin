import { CheckCircle, XCircle, FileType2, LayoutTemplate, Type, ListChecks, KeyRound } from "lucide-react";

export type RuleGroup = {
  id: string;
  title: string;
  icon: typeof FileType2;
  accent: string;
  rules: { do: string; dont?: string; why?: string }[];
};

export const ruleGroups: RuleGroup[] = [
  {
    id: "rule-file-length",
    title: "File & Length",
    icon: FileType2,
    accent: "text-blue-500",
    rules: [
      {
        do: "Save as PDF",
        dont: "Save as .doc / .docx",
        why: "PDF preserves formatting across every system. Only use Word if the application portal explicitly requires it.",
      },
      {
        do: "FirstName_LastName_Resume.pdf",
        dont: "resume_v3_FINAL2.pdf",
        why: "No spaces, no version numbers.",
      },
      {
        do: "Exactly 1 page",
        dont: "2+ pages as a fresher",
        why: "1 page for freshers and anyone under 3 years experience. No exceptions.",
      },
      {
        do: "Selectable, copyable text",
        dont: "Scanned image or flattened design export",
        why: "If the parser cannot select the text, it reads nothing at all.",
      },
    ],
  },
  {
    id: "rule-layout",
    title: "Layout",
    icon: LayoutTemplate,
    accent: "text-purple-500",
    rules: [
      {
        do: "Single column only",
        dont: "Tables, text boxes, multi-column layouts",
        why: "The parser reads left-to-right, top-to-bottom — columns scramble the reading order.",
      },
      { do: 'Margins 0.5"–1" on all sides', dont: 'Margins under 0.5"' },
      {
        do: "Contact info in the document body",
        dont: "Contact info only in the header/footer",
        why: "Some ATS systems don't scan headers/footers at all, so a header-only resume can be silently rejected.",
      },
      {
        do: "Plain text sections",
        dont: 'Photos, icons, skill "rating bars", graphics',
        why: "These either get ignored or actively confuse parsers.",
      },
    ],
  },
  {
    id: "rule-typography",
    title: "Typography",
    icon: Type,
    accent: "text-cyan-500",
    rules: [
      { do: "Arial, Calibri, Helvetica or Georgia", dont: "Decorative or script fonts" },
      { do: "Body 10–12pt, name/header 14–16pt", dont: "8pt text to squeeze in more" },
      { do: "Line spacing single or 1.15", dont: "Cramped 0.8 spacing" },
      { do: "One consistent bullet style (• or -)", dont: "Mixing bullet characters" },
    ],
  },
  {
    id: "rule-content",
    title: "Content Rules",
    icon: ListChecks,
    accent: "text-emerald-500",
    rules: [
      { do: "3–5 bullets per role or project", dont: "Paragraph blocks or 10-bullet dumps", why: "One line each ideally, two lines maximum." },
      {
        do: "Start every bullet with an action verb (Built, Designed, Implemented, Reduced, Optimized)",
        dont: '"Responsible for…", "Worked on…"',
      },
      { do: '"Reduced query time by 40%"', dont: '"Improved performance"', why: "Quantify wherever possible." },
      { do: "Third-person implied voice", dont: 'First-person pronouns ("I", "my")' },
      {
        do: 'Standard headers: "Experience", "Projects", "Education", "Skills"',
        dont: '"My Journey", "What I\'ve Built"',
        why: "ATS matches exact standard labels.",
      },
      { do: '"Jan 2025 - Present" everywhere', dont: 'Mixing "01/2025-Present" elsewhere', why: "One consistent date format through the whole document." },
    ],
  },
  {
    id: "rule-keywords",
    title: "Keyword Rules",
    icon: KeyRound,
    accent: "text-amber-500",
    rules: [
      {
        do: 'Mirror exact JD phrases — "REST APIs"',
        dont: '"RESTful services", "API development"',
        why: "ATS matches exact strings, not synonyms.",
      },
      {
        do: 'Spell out on first mention: "Machine Learning (ML)"',
        dont: 'Only ever writing "ML"',
        why: "This way you match both acronym and full-term searches.",
      },
      {
        do: "Each core skill appears 2–3 times across the document",
        dont: 'Repeating "Python" five times in one bullet list',
        why: "Natural density: once in Skills, once in a Project/Experience bullet, maybe once in the objective. Stuffing reads as spam to a human reviewer.",
      },
      {
        do: "Plain text and standard bullets",
        dont: "Emoji or fancy dividers (★, ➤, ✦)",
        why: "Special characters in headers and bullets are ATS-unfriendly.",
      },
    ],
  },
];

export function ResumeFormattingRules() {
  return (
    <section id="formatting-rules" className="py-16 border-t border-border scroll-mt-28">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-3">
            Resume Formatting Rules
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            The exact rules ATS parsers care about. Scan the do/don't columns before you touch a template.
          </p>
        </div>

        <div className="space-y-8">
          {ruleGroups.map((group) => {
            const Icon = group.icon;
            return (
              <div key={group.id} id={group.id} className="scroll-mt-28 rounded-2xl border border-border bg-card overflow-hidden">
                <div className="flex items-center gap-3 px-5 py-4 border-b border-border bg-secondary/30">
                  <Icon className={`w-5 h-5 ${group.accent}`} />
                  <h3 className="font-display font-bold text-foreground">{group.title}</h3>
                </div>

                <div className="hidden md:grid grid-cols-2 text-xs font-bold uppercase tracking-wide border-b border-border">
                  <div className="px-5 py-2.5 text-emerald-500 flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5" /> Do
                  </div>
                  <div className="px-5 py-2.5 text-red-500 flex items-center gap-1.5 border-l border-border">
                    <XCircle className="w-3.5 h-3.5" /> Don't
                  </div>
                </div>

                <div className="divide-y divide-border">
                  {group.rules.map((r) => (
                    <div key={r.do} className="md:grid md:grid-cols-2">
                      <div className="px-5 py-4">
                        <p className="text-sm text-foreground flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                          <span>{r.do}</span>
                        </p>
                        {r.why && (
                          <p className="text-xs text-muted-foreground mt-2 md:pl-6">{r.why}</p>
                        )}
                      </div>
                      <div className="px-5 pb-4 md:py-4 md:border-l md:border-border">
                        {r.dont && (
                          <p className="text-sm text-muted-foreground flex items-start gap-2">
                            <XCircle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                            <span>{r.dont}</span>
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
