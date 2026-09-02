import { createFileRoute } from "@tanstack/react-router";
import Admin from "@/pages/Admin";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/admin")({
  head: () => routeHead("/admin"),
  component: Admin,
});
