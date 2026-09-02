import { createFileRoute } from "@tanstack/react-router";
import TrackRoadmapPage from "@/pages/TrackRoadmapPage";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/tracks/3-month")({
  head: () => routeHead("/tracks/3-month"),
  component: Page,
});

function Page() {
  return <TrackRoadmapPage trackId="3-month" />;
}
