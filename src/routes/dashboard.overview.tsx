import { createFileRoute } from "@tanstack/react-router";
import DashboardOverview from "@/pages/DashboardOverview";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/dashboard/overview")({
  head: () => routeHead("/dashboard/overview"),
  component: DashboardOverview,
});
