import { createFileRoute } from "@tanstack/react-router";
import Assessment from "@/pages/Assessment";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/assessment")({
  head: () => routeHead("/assessment"),
  component: Assessment,
});
