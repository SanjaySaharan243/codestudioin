import { createFileRoute } from "@tanstack/react-router";
import Announcements from "@/pages/Announcements";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/community-updates")({
  head: () => routeHead("/community-updates"),
  component: Announcements,
});
