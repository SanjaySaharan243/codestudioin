import { createFileRoute } from "@tanstack/react-router";
import PremiumVault from "@/pages/PremiumVault";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/premium")({
  head: () => routeHead("/premium"),
  component: PremiumVault,
});
