import { createFileRoute } from "@tanstack/react-router";
import DSA101Sheet from "@/pages/DSA101Sheet";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/dsa-101")({
  head: () => routeHead("/dsa-101"),
  component: DSA101Sheet,
});
