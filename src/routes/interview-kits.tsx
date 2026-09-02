import { createFileRoute } from "@tanstack/react-router";
import InterviewKits from "@/pages/InterviewKits";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/interview-kits")({
  head: () => routeHead("/interview-kits"),
  component: InterviewKits,
});
