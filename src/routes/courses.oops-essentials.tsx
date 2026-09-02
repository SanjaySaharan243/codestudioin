import { createFileRoute } from "@tanstack/react-router";
import FreeOopsCourse from "@/pages/FreeOopsCourse";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/courses/oops-essentials")({
  head: () => routeHead("/courses/oops-essentials"),
  component: FreeOopsCourse,
});
