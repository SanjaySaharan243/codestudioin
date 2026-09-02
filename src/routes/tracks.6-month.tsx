import { createFileRoute } from "@tanstack/react-router";
import TrackRoadmapPage from "@/pages/TrackRoadmapPage";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/tracks/6-month")({
  head: () => routeHead("/tracks/6-month"),
  component: Page,
});

function Page() {
  return <TrackRoadmapPage trackId="6-month" />;
}
