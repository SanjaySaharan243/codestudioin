import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

/**
 * Small metric tile used across the personalised dashboard. Reuses the
 * existing card / progress primitives so it matches the rest of the site.
 */
export function StatCard({
  icon: Icon,
  label,
  value,
  hint,
  progress,
  tone = "primary",
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  hint?: string;
  progress?: number;
  tone?: "primary" | "green" | "blue" | "purple" | "orange";
}) {
  const tones: Record<string, string> = {
    primary: "bg-primary/10 text-primary",
    green: "bg-emerald-500/10 text-emerald-500",
    blue: "bg-blue-500/10 text-blue-500",
    purple: "bg-purple-500/10 text-purple-500",
    orange: "bg-orange-500/10 text-orange-500",
  };

  return (
    <Card className="border-border bg-card hover:-translate-y-1 hover:shadow-lg">
      <CardContent className="pt-6">
        <div className="flex items-start gap-3">
           <div className={cn("ios-app-icon p-2", tones[tone])} aria-hidden="true">
            <Icon className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-2xl font-bold text-foreground">{value}</p>
            <p className="text-xs text-muted-foreground">{label}</p>
            {hint && <p className="mt-1 text-xs text-muted-foreground/80">{hint}</p>}
          </div>
        </div>
        {typeof progress === "number" && (
          <Progress value={progress} className="mt-4 h-2" aria-label={`${label} progress`} />
        )}
      </CardContent>
    </Card>
  );
}
