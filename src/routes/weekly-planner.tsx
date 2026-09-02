import { createFileRoute } from "@tanstack/react-router";
import WeeklyPlanner from "@/pages/WeeklyPlanner";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/weekly-planner")({
  head: () => routeHead("/weekly-planner"),
  component: WeeklyPlanner,
});
