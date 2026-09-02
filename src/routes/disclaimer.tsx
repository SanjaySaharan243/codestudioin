import { createFileRoute } from "@tanstack/react-router";
import Disclaimer from "@/pages/Disclaimer";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/disclaimer")({
  head: () => routeHead("/disclaimer"),
  component: Disclaimer,
});
