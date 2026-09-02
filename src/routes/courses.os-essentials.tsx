import { createFileRoute } from "@tanstack/react-router";
import FreeOsCourse from "@/pages/FreeOsCourse";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/courses/os-essentials")({
  head: () => routeHead("/courses/os-essentials"),
  component: FreeOsCourse,
});
