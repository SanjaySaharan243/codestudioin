import { createFileRoute } from "@tanstack/react-router";
import SuccessStories from "@/pages/SuccessStories";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/success-stories")({
  head: () => routeHead("/success-stories"),
  component: SuccessStories,
});
