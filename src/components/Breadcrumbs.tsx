import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export interface Crumb {
  name: string;
  /** Site-relative path. Omit on the current page (last crumb). */
  path?: string;
}

/**
 * Visible breadcrumb trail using real anchor links (react-router `Link`
 * renders an `<a href>`), so crawlers can follow the hierarchy. Pair with
 * `breadcrumbLd()` from Seo.tsx so the JSON-LD matches what's on screen.
 */
export function Breadcrumbs({ items, className = "" }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={`mb-6 ${className}`}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={`${item.name}-${i}`} className="inline-flex items-center gap-1.5">
              {item.path && !isLast ? (
                <Link to={item.path} className="hover:text-primary transition-colors">
                  {item.name}
                </Link>
              ) : (
                <span className="text-foreground font-medium" aria-current={isLast ? "page" : undefined}>
                  {item.name}
                </span>
              )}
              {!isLast && <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default Breadcrumbs;
