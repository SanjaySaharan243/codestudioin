import { createFileRoute } from "@tanstack/react-router";
import RoadmapDetail from "@/pages/RoadmapDetail";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/roadmaps/$slug")({
  head: () => routeHead("/roadmaps"),
  component: RoadmapDetail,
});
