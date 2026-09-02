import { createFileRoute } from "@tanstack/react-router";
import Auth from "@/pages/Auth";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/auth")({
  head: () => routeHead("/auth"),
  component: Auth,
});
