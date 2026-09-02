import { createFileRoute } from "@tanstack/react-router";
import DSA101Sheet from "@/pages/DSA101Sheet";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/dsa-practice")({
  head: () => routeHead("/dsa-practice"),
  component: DSA101Sheet,
});
