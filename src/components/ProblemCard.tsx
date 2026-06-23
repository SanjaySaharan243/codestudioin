import { cn } from "@/lib/utils";
import { ExternalLink, CheckCircle } from "lucide-react";
import { useState } from "react";

interface Problem {
  id: number;
  topic?: string;
  problem: string;
  practiceLink: string;
  resources?: { label: string; link: string }[];
  note?: string;
  difficulty?: "Easy" | "Medium" | "Hard";
}

interface ProblemCardProps {
  problem: Problem;
}

export function ProblemCard({ problem }: ProblemCardProps) {
  const [completed, setCompleted] = useState(false);

  const difficultyColors = {
    Easy: "badge-easy",
    Medium: "badge-medium",
    Hard: "badge-hard",
  };

  return (
    <div
      className={cn(
        "group p-5 rounded-xl border transition-all duration-300 card-hover",
        completed
          ? "bg-primary/5 border-primary/30"
          : "bg-card border-border hover:border-primary/50"
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <button
              onClick={() => setCompleted(!completed)}
              className={cn(
                "flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all",
                completed
                  ? "bg-primary border-primary"
                  : "border-muted-foreground hover:border-primary"
              )}
            >
              {completed && <CheckCircle className="w-4 h-4 text-primary-foreground" />}
            </button>
            
            <h3
              className={cn(
                "font-display font-semibold text-foreground truncate",
                completed && "line-through opacity-60"
              )}
            >
              {problem.problem}
            </h3>

            {problem.difficulty && (
              <span
                className={cn(
                  "px-2 py-0.5 text-xs font-medium rounded border",
                  difficultyColors[problem.difficulty]
                )}
              >
                {problem.difficulty}
              </span>
            )}
          </div>

          {problem.note && (
            <p className="text-sm text-muted-foreground mb-3 pl-8">
              {problem.note}
            </p>
          )}

          <div className="flex items-center gap-3 pl-8">
            <a
              href={problem.practiceLink}
              target="_blank" rel="noopener noreferrer"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-primary hover:text-primary/80 transition-colors"
            >
              Practice <ExternalLink className="w-3.5 h-3.5" />
            </a>
            
            {problem.resources && problem.resources.map((res) => (
              <a
                key={res.label}
                href={res.link}
                target="_blank" rel="noopener noreferrer"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {res.label} <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
