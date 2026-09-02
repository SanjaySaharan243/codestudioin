import { createFileRoute } from "@tanstack/react-router";
import FreePseudocodeCourse from "@/pages/FreePseudocodeCourse";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/courses/pseudocode-essentials")({
  head: () => routeHead("/courses/pseudocode-essentials"),
  component: FreePseudocodeCourse,
});
