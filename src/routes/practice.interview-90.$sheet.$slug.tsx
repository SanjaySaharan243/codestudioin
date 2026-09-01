import { createFileRoute } from "@tanstack/react-router";
import Interview90Problem from "@/pages/Interview90Problem";
import { findProblem } from "@/data/interview90";

function ProblemRoute() {
  const { sheet, slug } = Route.useParams();
  return <Interview90Problem sheetParam={sheet} slug={slug} />;
}

export const Route = createFileRoute("/practice/interview-90/$sheet/$slug")({
  head: ({ params }) => {
    const problem = findProblem(params.sheet === "strings" ? "string" : "array", params.slug);
    const title = problem
      ? `${problem.title} — ${problem.difficulty} | Interview 90 | CodeStudio`
      : "Problem not found | Interview 90 | CodeStudio";
    const description = problem
      ? `${problem.title}: pattern recognition, brute force vs optimal C++ and Java solutions, dry run, complexity comparison and interview follow-ups.`
      : "This Interview 90 practice problem could not be found.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProblemRoute,
});
