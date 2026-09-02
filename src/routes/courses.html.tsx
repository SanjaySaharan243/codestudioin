import { createFileRoute } from "@tanstack/react-router";
import WebDevCourse from "@/pages/WebDevCourse";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/courses/html")({
  head: () => routeHead("/courses/html"),
  component: WebDevCourse,
});
