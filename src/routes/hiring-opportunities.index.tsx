import { createFileRoute } from "@tanstack/react-router";
import HiringOpportunities from "@/pages/HiringOpportunities";

export const Route = createFileRoute("/hiring-opportunities/")({
  head: () => ({
    meta: [
      { title: "Fresher Jobs & Internships in India 2026 | CodeStudio" },
      {
        name: "description",
        content:
          "Browse verified fresher jobs and internships in India for 2024-2027 batches. Filter by role, city, batch, work mode and stipend. Updated every day.",
      },
      { property: "og:title", content: "Fresher Jobs & Internships in India | CodeStudio" },
      {
        property: "og:description",
        content: "Verified software, data and web openings for freshers and interns across India, refreshed daily.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HiringOpportunities,
});
