import { createFileRoute } from "@tanstack/react-router";
import Index from "@/pages/Index";

const title = "CodeStudio — Placement Prep, DSA Sheets & AI Interview Tools";
const description =
  "Crack campus placements with pattern-based DSA sheets, company-wise interview prep, core CS courses and AI mock interviews.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://codestudio.pro/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://codestudio.pro/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "CodeStudio",
          url: "https://codestudio.pro/",
          potentialAction: {
            "@type": "SearchAction",
            target: "https://codestudio.pro/blog?q={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        }),
      },
    ],
  }),
  component: Index,
});
