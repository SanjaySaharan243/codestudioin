import { createFileRoute } from "@tanstack/react-router";
import PremiumResources from "@/pages/PremiumResources";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/premium-resources")({
  head: () => routeHead("/premium-resources"),
  component: PremiumResources,
});
