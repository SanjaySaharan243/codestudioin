import { createFileRoute } from "@tanstack/react-router";
import InterviewReport from "@/pages/InterviewReport";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/mock-interviews/report/$sessionId")({
  head: () => routeHead("/mock-interviews/report"),
  component: InterviewReport,
});
