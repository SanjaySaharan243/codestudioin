import { createFileRoute } from "@tanstack/react-router";
import JobDetail from "@/pages/JobDetail";

export const Route = createFileRoute("/hiring-opportunities/$company/$slug")({
  head: () => ({
    meta: [
      { title: "Job & Internship Details | CodeStudio Hiring" },
      {
        name: "description",
        content:
          "Full details for this fresher job or internship: location, eligibility, skills, stipend and the official application link.",
      },
      { property: "og:title", content: "Job & Internship Details | CodeStudio Hiring" },
      {
        property: "og:description",
        content: "Location, eligibility, skills and the official apply link for this fresher opportunity.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: JobDetail,
});
