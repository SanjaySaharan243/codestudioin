import { Sparkles } from "lucide-react";

export function R2IMark({ className = "" }: { className?: string }) {
  return <Sparkles aria-hidden="true" className={`r2i-mark ${className}`} />;
}