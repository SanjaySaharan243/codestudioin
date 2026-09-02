import { createFileRoute } from "@tanstack/react-router";
import FreeCnCourse from "@/pages/FreeCnCourse";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/courses/computer-networks-essentials")({
  head: () => routeHead("/courses/computer-networks-essentials"),
  component: FreeCnCourse,
});
