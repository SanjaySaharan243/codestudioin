import { createFileRoute } from "@tanstack/react-router";
import Challenges from "@/pages/Challenges";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/challenges")({
  head: () => routeHead("/challenges"),
  component: Challenges,
});
