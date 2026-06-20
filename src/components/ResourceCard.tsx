import { cn } from "@/lib/utils";
import { ExternalLink } from "lucide-react";

interface ResourceCardProps {
  title: string;
  benefit: string;
  tags: string[];
  url: string;
  source: string;
  isPremium?: boolean;
  price?: string;
}

export function ResourceCard({
  title,
  benefit,
  tags,
  url,
  source,
  isPremium = false,
  price,
}: ResourceCardProps) {
  return (
    <a
      href={url}
      target="_blank" rel="noopener noreferrer"
      rel="noopener noreferrer"
      className={cn(
        "group block p-6 rounded-2xl border transition-all duration-300 card-hover",
        isPremium
          ? "bg-gradient-to-br from-card to-card/80 border-primary/30 hover:border-primary/60"
          : "bg-card border-border hover:border-primary/50"
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="tag tag-default text-xs"
            >
              {tag}
            </span>
          ))}
        </div>
        <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
      </div>

      <h3 className="font-display font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
        {title}
      </h3>

      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
        {benefit}
      </p>

      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">{source}</span>
        {isPremium && price && (
          <span className={cn(
            "text-sm font-bold",
            price === "FREE" ? "text-green-400" : "text-primary"
          )}>
            {price}
          </span>
        )}
      </div>
    </a>
  );
}
