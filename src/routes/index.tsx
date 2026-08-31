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
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});
