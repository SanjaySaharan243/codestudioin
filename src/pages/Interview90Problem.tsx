import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BookmarkPlus,
  CalendarPlus,
  CheckCircle2,
  CircleDashed,
  ExternalLink,
  Lightbulb,
  ListChecks,
  TriangleAlert,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { cn } from "@/lib/utils";
import {
  ESTIMATE_BY_DIFFICULTY,
  findProblem,
  patternById,
  problemById,
  problemsFor,
  type Editorial,
  type Problem,
  type Sheet,
} from "@/data/interview90";
import { useInterview90 } from "@/hooks/useInterview90";
import { CodeTabs } from "@/components/interview90/CodeTabs";
import { ComplexityTable } from "@/components/interview90/ComplexityTable";
import { DryRunStepper } from "@/components/interview90/DryRunStepper";
import { DifficultyBadge, PatternChip, BookmarkIcon } from "@/components/interview90/shared";

const Section = ({
  title,
  children,
  icon: Icon,
}: {
  title: string;
  children: React.ReactNode;
  icon?: typeof ListChecks;
}) => (
  <section className="rounded-2xl border border-border bg-card/80 p-6">
    <div className="mb-3 flex items-center gap-2">
      {Icon && <Icon className="h-4 w-4 text-primary" />}
      <h2 className="font-display text-lg font-bold text-foreground">{title}</h2>
    </div>
    {children}
  </section>
);

const EditorialBlock = ({ e, heading }: { e: Editorial; heading: string }) => (
  <Section title={heading}>
    <p className="text-sm text-muted-foreground">{e.intuition}</p>

    <h3 className="mt-5 text-sm font-semibold text-foreground">Step-by-step approach</h3>
    <ol className="mt-2 space-y-1.5 text-sm text-muted-foreground">
      {e.algorithmSteps.map((s, i) => (
        <li key={i} className="flex gap-2">
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[11px] font-bold text-primary">
            {i + 1}
          </span>
          {s}
        </li>
      ))}
    </ol>

    <div className="mt-5">
      <CodeTabs
        tabs={[
          { label: "C++", code: e.cppCode },
          { label: "Java", code: e.javaCode },
          { label: "Pseudocode", code: e.pseudocode },
        ]}
      />
    </div>

    {e.explanation && e.explanation.length > 0 && (
      <>
        <h3 className="mt-5 text-sm font-semibold text-foreground">Line-by-line explanation</h3>
        <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
          {e.explanation.map((x, i) => (
            <li key={i}>• {x}</li>
          ))}
        </ul>
      </>
    )}

    <div className="mt-5 flex flex-wrap gap-2 text-xs">
      <span className="rounded-full border border-border bg-secondary/70 px-3 py-1.5 font-medium text-foreground">
        Time: {e.timeComplexity}
      </span>
      <span className="rounded-full border border-border bg-secondary/70 px-3 py-1.5 font-medium text-foreground">
        Space: {e.spaceComplexity}
      </span>
    </div>

    {e.edgeCases && e.edgeCases.length > 0 && (
      <>
        <h3 className="mt-5 text-sm font-semibold text-foreground">Edge cases</h3>
        <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
          {e.edgeCases.map((x, i) => (
            <li key={i}>• {x}</li>
          ))}
        </ul>
      </>
    )}

    {e.correctnessIdea && (
      <p className="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-foreground">
        <strong>Why it is correct: </strong>
        {e.correctnessIdea}
      </p>
    )}

    {e.whyItFails && (
      <p className="mt-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-foreground">
        <strong>Why optimize? </strong>
        {e.whyItFails}
      </p>
    )}
  </Section>
);

export default function Interview90Problem({ sheetParam, slug }: { sheetParam: string; slug: string }) {
  const sheet: Sheet = sheetParam === "strings" ? "string" : "array";
  const problem = findProblem(sheet, slug);
  const api = useInterview90();

  if (!problem) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="mx-auto max-w-3xl px-4 pt-32 text-center">
          <h1 className="font-display text-2xl font-bold text-foreground">Problem not found</h1>
          <Link to="/practice/interview-90" className="mt-4 inline-block text-primary hover:underline">
            ← Back to Interview 90
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const list = problemsFor(sheet);
  const idx = list.findIndex((p) => p.id === problem.id);
  const prev = idx > 0 ? list[idx - 1] : undefined;
  const next = idx < list.length - 1 ? list[idx + 1] : undefined;
  const pattern = patternById(problem.pattern);
  const progress = api.get(problem.id);
  const [minM, maxM] = problem.estimatedMinutes ?? ESTIMATE_BY_DIFFICULTY[problem.difficulty];
  const sheetSeg = (p: Problem) => (p.sheet === "array" ? "arrays" : "strings");
  const related = (problem.relatedProblemIds ?? []).map(problemById).filter(Boolean) as Problem[];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="mx-auto max-w-4xl px-4 pb-16 pt-28">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-5 text-xs text-muted-foreground">
          <Link to="/practice/interview-90" className="hover:text-primary">
            Practice
          </Link>
          {" → "}
          <Link to="/practice/interview-90" className="hover:text-primary">
            Interview 90
          </Link>
          {` → ${sheet === "array" ? "Array Sheet" : "String Sheet"} → ${pattern?.name ?? problem.pattern} → `}
          <span className="text-foreground">{problem.title}</span>
        </nav>

        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Problem #{problem.number}
        </p>
        <h1 className="mt-2 font-display text-2xl font-bold text-foreground sm:text-3xl">{problem.title}</h1>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <DifficultyBadge difficulty={problem.difficulty} />
          <PatternChip id={problem.pattern} />
          <span className="rounded-full border border-border bg-secondary/70 px-2.5 py-1 text-[11px] font-medium text-foreground">
            {problem.platform}
          </span>
          <span className="rounded-full border border-border bg-secondary/70 px-2.5 py-1 text-[11px] font-medium text-foreground">
            {minM}–{maxM} min
          </span>
          {problem.alsoAppearsIn?.map((p) => (
            <span key={p} className="text-[11px] text-muted-foreground">
              Also appears in: <PatternChip id={p} />
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-5 flex flex-wrap gap-2">
          <a
            href={problem.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Open Original Problem <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <button
            onClick={() => api.setStatus(problem.id, "in-progress")}
            className={cn(
              "inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-foreground hover:border-primary",
              progress.status === "in-progress" && "border-primary text-primary",
            )}
          >
            <CircleDashed className="h-4 w-4" /> Mark In Progress
          </button>
          <button
            onClick={() => api.setStatus(problem.id, "completed")}
            className={cn(
              "inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-foreground hover:border-emerald-500",
              progress.status === "completed" && "border-emerald-500 text-emerald-500",
            )}
          >
            <CheckCircle2 className="h-4 w-4" /> Mark Completed
          </button>
          <button
            onClick={() => api.toggleBookmark(problem.id)}
            aria-pressed={!!progress.bookmarked}
            className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-foreground hover:border-primary"
          >
            <BookmarkIcon active={progress.bookmarked} /> Bookmark
          </button>
          <button
            onClick={() => api.scheduleRevision(problem.id, 1)}
            className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-foreground hover:border-primary"
          >
            <CalendarPlus className="h-4 w-4" /> Add to Revision
          </button>
        </div>

        {/* Navigator */}
        <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
          {prev && (
            <Link
              to="/practice/interview-90/$sheet/$slug"
              params={{ sheet: sheetSeg(prev), slug: prev.slug }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 font-medium text-foreground hover:border-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Previous
            </Link>
          )}
          <Link
            to="/practice/interview-90"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 font-medium text-foreground hover:border-primary"
          >
            Back to Sheet
          </Link>
          {next && (
            <Link
              to="/practice/interview-90/$sheet/$slug"
              params={{ sheet: sheetSeg(next), slug: next.slug }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 font-medium text-foreground hover:border-primary"
            >
              Next <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>

        {!problem.optimal ? (
          <div className="mt-8 rounded-2xl border border-dashed border-border bg-card/60 p-8 text-center">
            <h2 className="font-display text-lg font-bold text-foreground">Detailed editorial coming next</h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground">
              This problem is part of the sheet and its progress tracking works today. The full pattern editorial —
              brute force, optimal C++/Java, dry run and follow-ups — is being written using the same template.
            </p>
            <a
              href={problem.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              Solve on {problem.platform} <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        ) : (
          <div className="mt-8 space-y-6">
            <Section title="Problem Statement">
              <p className="text-sm text-muted-foreground">{problem.statementSummary}</p>
              {problem.plainEnglish && (
                <p className="mt-4 rounded-xl border border-primary/30 bg-primary/10 p-3 text-sm text-foreground">
                  <strong>What are we being asked? </strong>
                  {problem.plainEnglish}
                </p>
              )}
              {problem.constraints && (
                <>
                  <h3 className="mt-5 text-sm font-semibold text-foreground">Constraints</h3>
                  <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                    {problem.constraints.map((c, i) => (
                      <li key={i}>• {c}</li>
                    ))}
                  </ul>
                </>
              )}
              {problem.examples && (
                <div className="mt-5 space-y-3">
                  {problem.examples.map((ex, i) => (
                    <pre
                      key={i}
                      className="overflow-x-auto rounded-xl border border-border bg-secondary/50 p-3 text-xs text-foreground"
                    >
                      <code>{`Input:  ${ex.input}\nOutput: ${ex.output}${ex.reasoning ? `\nWhy:    ${ex.reasoning}` : ""}`}</code>
                    </pre>
                  ))}
                </div>
              )}
              <p className="mt-4 text-xs text-muted-foreground">
                Statement paraphrased for teaching purposes.{" "}
                <a href={problem.officialUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  Read the official problem
                </a>
                .
              </p>
            </Section>

            <Section title="Thinking Process" icon={Lightbulb}>
              {problem.recognitionClues && (
                <>
                  <h3 className="text-sm font-semibold text-foreground">Recognize the pattern</h3>
                  <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                    {problem.recognitionClues.map((c, i) => (
                      <li key={i}>• {c}</li>
                    ))}
                  </ul>
                </>
              )}
              {problem.interviewerHint && (
                <p className="mt-4 rounded-xl border border-sky-500/30 bg-sky-500/10 p-3 text-sm text-foreground">
                  <strong>Interviewer hint: </strong>
                  {problem.interviewerHint}
                </p>
              )}
              {problem.beforeYouCode && (
                <>
                  <h3 className="mt-5 text-sm font-semibold text-foreground">Before you code</h3>
                  <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                    {problem.beforeYouCode.map((c, i) => (
                      <li key={i}>• {c}</li>
                    ))}
                  </ul>
                </>
              )}
            </Section>

            {problem.bruteForce && <EditorialBlock e={problem.bruteForce} heading="Approach 1: Brute Force" />}
            <EditorialBlock e={problem.optimal} heading="Approach 2: Optimal" />

            {problem.dryRun && (
              <Section title="Dry Run">
                <DryRunStepper input={problem.dryRun.input} rows={problem.dryRun.rows} />
              </Section>
            )}

            <Section title="Complexity Comparison">
              <ComplexityTable
                rows={[
                  ...(problem.bruteForce
                    ? [
                        {
                          approach: "Brute Force",
                          time: problem.bruteForce.timeComplexity,
                          space: problem.bruteForce.spaceComplexity,
                          whenToUse: "Learning / small constraints",
                        },
                      ]
                    : []),
                  {
                    approach: "Optimal",
                    time: problem.optimal.timeComplexity,
                    space: problem.optimal.spaceComplexity,
                    whenToUse: "Interview-ready solution",
                  },
                ]}
              />
            </Section>

            {problem.commonMistakes && (
              <Section title="Common Mistakes" icon={TriangleAlert}>
                <ul className="space-y-1.5 text-sm text-muted-foreground">
                  {problem.commonMistakes.map((m, i) => (
                    <li key={i}>• {m}</li>
                  ))}
                </ul>
              </Section>
            )}

            {problem.interviewFollowUps && (
              <Section title="Interview Follow-ups" icon={ListChecks}>
                <ul className="space-y-1.5 text-sm text-muted-foreground">
                  {problem.interviewFollowUps.map((m, i) => (
                    <li key={i}>• {m}</li>
                  ))}
                </ul>
              </Section>
            )}

            <Section title="Confidence &amp; Notes">
              <div className="flex flex-wrap gap-2">
                {(["low", "medium", "high"] as const).map((c) => (
                  <button
                    key={c}
                    onClick={() => api.setConfidence(problem.id, c)}
                    aria-pressed={progress.confidence === c}
                    className={cn(
                      "rounded-full border border-border px-3 py-1.5 text-xs font-semibold capitalize text-foreground hover:border-primary",
                      progress.confidence === c && "border-primary text-primary",
                    )}
                  >
                    {c} confidence
                  </button>
                ))}
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <label className="text-xs font-semibold text-muted-foreground">
                  Personal note
                  <textarea
                    value={progress.note ?? ""}
                    onChange={(e) => api.update(problem.id, { note: e.target.value })}
                    rows={3}
                    className="mt-1 w-full rounded-xl border border-border bg-background p-2 text-sm text-foreground"
                    placeholder="Your own summary of the trick…"
                  />
                </label>
                <label className="text-xs font-semibold text-muted-foreground">
                  Mistake note
                  <textarea
                    value={progress.mistake ?? ""}
                    onChange={(e) => api.update(problem.id, { mistake: e.target.value })}
                    rows={3}
                    className="mt-1 w-full rounded-xl border border-border bg-background p-2 text-sm text-foreground"
                    placeholder="What went wrong the first time?"
                  />
                </label>
              </div>
              <button
                onClick={() => api.completeRevision(problem.id)}
                className="mt-4 inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-foreground hover:border-primary"
              >
                <BookmarkPlus className="h-4 w-4" /> Mark revision complete
              </button>
            </Section>

            {related.length > 0 && (
              <Section title="Related Practice">
                <div className="grid gap-3 sm:grid-cols-2">
                  {related.map((r) => (
                    <Link
                      key={r.id}
                      to="/practice/interview-90/$sheet/$slug"
                      params={{ sheet: sheetSeg(r), slug: r.slug }}
                      className="rounded-xl border border-border bg-secondary/40 p-3 hover:border-primary"
                    >
                      <p className="text-sm font-semibold text-foreground">{r.title}</p>
                      <div className="mt-1.5 flex gap-1.5">
                        <PatternChip id={r.pattern} />
                        <DifficultyBadge difficulty={r.difficulty} />
                      </div>
                    </Link>
                  ))}
                </div>
              </Section>
            )}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
