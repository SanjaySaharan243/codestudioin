import { useState } from "react";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import type { DryRunRow } from "@/data/interview90";

/** Step-through dry run table with replay controls. */
export function DryRunStepper({ input, rows }: { input: string; rows: DryRunRow[] }) {
  const [step, setStep] = useState(rows.length - 1);

  return (
    <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Sample input: <code className="font-mono text-foreground">{input}</code>
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            aria-label="Previous dry-run step"
            className="inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1.5 text-xs font-medium text-foreground disabled:opacity-40"
          >
            <ChevronLeft className="h-3.5 w-3.5" /> Previous
          </button>
          <button
            onClick={() => setStep((s) => Math.min(rows.length - 1, s + 1))}
            disabled={step === rows.length - 1}
            aria-label="Next dry-run step"
            className="inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1.5 text-xs font-medium text-foreground disabled:opacity-40"
          >
            Next <ChevronRight className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setStep(0)}
            aria-label="Reset dry run"
            className="inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1.5 text-xs font-medium text-muted-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <caption className="sr-only">Dry run of the optimal approach, step by step</caption>
          <thead className="bg-secondary/60 text-left text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th scope="col" className="px-3 py-2">Step</th>
              <th scope="col" className="px-3 py-2">Pointers / Index</th>
              <th scope="col" className="px-3 py-2">Value</th>
              <th scope="col" className="px-3 py-2">State</th>
              <th scope="col" className="px-3 py-2">Answer</th>
              <th scope="col" className="px-3 py-2">Explanation</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((r, i) => (
              <tr
                key={i}
                className={cn(
                  "align-top transition-opacity",
                  i > step && "opacity-30",
                  i === step && "bg-primary/5",
                )}
              >
                <td className="px-3 py-2 font-mono text-xs text-muted-foreground">{r.step}</td>
                <td className="px-3 py-2 font-mono text-xs text-sky-600 dark:text-sky-300">{r.pointers}</td>
                <td className="px-3 py-2 font-mono text-xs text-foreground">{r.value}</td>
                <td className="px-3 py-2 font-mono text-xs text-violet-600 dark:text-violet-300">{r.state}</td>
                <td className="px-3 py-2 font-mono text-xs text-emerald-600 dark:text-emerald-300">{r.answer}</td>
                <td className="px-3 py-2 text-muted-foreground">{r.explanation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        Showing step {step + 1} of {rows.length}. Use Previous / Next to replay the state changes.
      </p>
    </div>
  );
}

export default DryRunStepper;
