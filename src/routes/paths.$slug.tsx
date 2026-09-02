import { createFileRoute } from "@tanstack/react-router";
import PathDetail from "@/pages/PathDetail";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/paths/$slug")({
  head: () => routeHead("/paths"),
  component: PathDetail,
});
