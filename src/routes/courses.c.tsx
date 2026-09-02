import { createFileRoute } from "@tanstack/react-router";
import CCourse from "@/pages/CCourse";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/courses/c")({
  head: () => routeHead("/courses/c"),
  component: CCourse,
});
