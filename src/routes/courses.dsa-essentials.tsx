import { createFileRoute } from "@tanstack/react-router";
import FreeDsaCourse from "@/pages/FreeDsaCourse";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/courses/dsa-essentials")({
  head: () => routeHead("/courses/dsa-essentials"),
  component: FreeDsaCourse,
});
