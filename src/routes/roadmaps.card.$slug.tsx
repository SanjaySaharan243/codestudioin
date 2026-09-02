import { createFileRoute } from "@tanstack/react-router";
import RoadmapCardDetail from "@/pages/RoadmapCardDetail";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/roadmaps/card/$slug")({
  head: () => routeHead("/roadmaps/card"),
  component: RoadmapCardDetail,
});
