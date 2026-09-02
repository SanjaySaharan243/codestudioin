import { createFileRoute } from "@tanstack/react-router";
import Dashboard from "@/pages/Dashboard";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/dashboard/")({
  head: () => routeHead("/dashboard"),
  component: Dashboard,
});
