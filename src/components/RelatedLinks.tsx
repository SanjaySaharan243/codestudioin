import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export interface RelatedLink {
  to: string;
  title: string;
  description: string;
}

/**
 * Crawlable internal-linking module. Rendered at the bottom of hub pages so
 * every practice surface links to its siblings.
 */
export function RelatedLinks({
  heading = "Related on CodeStudio",
  subheading,
  links,
}: {
  heading?: string;
  subheading?: string;
  links: RelatedLink[];
}) {
  if (!links.length) return null;

  return (
    <section aria-labelledby="related-links-heading" className="mt-16">
      <h2 id="related-links-heading" className="text-xl md:text-2xl font-display font-bold text-foreground mb-1">
        {heading}
      </h2>
      {subheading && <p className="text-sm text-muted-foreground mb-5">{subheading}</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-4">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className="group rounded-xl border border-border bg-card p-4 hover:border-primary/50 hover:shadow-lg transition-all"
          >
            <p className="font-semibold text-foreground group-hover:text-primary flex items-center justify-between gap-2">
              {l.title}
              <ArrowRight className="w-4 h-4 shrink-0 opacity-60 group-hover:translate-x-0.5 transition-transform" />
            </p>
            <p className="text-sm text-muted-foreground mt-1.5">{l.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

/** The three practice hubs cross-link to each other plus the company surfaces. */
export const PRACTICE_HUB_LINKS: RelatedLink[] = [
  { to: "/dsa-practice", title: "DSA 101 Practice Sheet", description: "The 300-problem starter sheet covering every core pattern." },
  { to: "/dsa-sheets", title: "Curated DSA Sheets", description: "Striver, Blind 75, Love Babbar and more, with progress tracking." },
  { to: "/roadmaps", title: "Tech Career Roadmaps", description: "Stage-by-stage plans for DSA, full stack, backend and data roles." },
  { to: "/company-problems", title: "Company-Wise Problems", description: "Interview process, rounds and must-solve sets per company." },
  { to: "/leetcode-premium-company-wise-sheet", title: "Company LeetCode Sheets", description: "650+ companies, sorted by how often each question shows up." },
];

/** Same list minus whichever hub is currently being viewed. */
export function practiceHubLinksExcept(currentPath: string) {
  return PRACTICE_HUB_LINKS.filter((l) => l.to !== currentPath);
}

export default RelatedLinks;
