import { createFileRoute } from "@tanstack/react-router";
import ResumeReview from "@/pages/ResumeReview";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/resume-review/")({
  head: () => routeHead("/resume-review"),
  component: ResumeReview,
});
