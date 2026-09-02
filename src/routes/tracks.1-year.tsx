import { createFileRoute } from "@tanstack/react-router";
import TrackRoadmapPage from "@/pages/TrackRoadmapPage";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/tracks/1-year")({
  head: () => routeHead("/tracks/1-year"),
  component: Page,
});

function Page() {
  return <TrackRoadmapPage trackId="1-year" />;
}
