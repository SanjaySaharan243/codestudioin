import { createFileRoute } from "@tanstack/react-router";
import FreeAptitudeCourse from "@/pages/FreeAptitudeCourse";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/courses/aptitude-essentials")({
  head: () => routeHead("/courses/aptitude-essentials"),
  component: FreeAptitudeCourse,
});
