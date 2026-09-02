import { createFileRoute } from "@tanstack/react-router";
import StudentGoals from "@/pages/StudentGoals";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/dashboard/goals")({
  head: () => routeHead("/dashboard/goals"),
  component: StudentGoals,
});
