import { createFileRoute } from "@tanstack/react-router";
import ResumeReviewResults from "@/pages/ResumeReviewResults";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/resume-review/results/$reviewId")({
  head: () => routeHead("/resume-review/results"),
  component: ResumeReviewResults,
});
