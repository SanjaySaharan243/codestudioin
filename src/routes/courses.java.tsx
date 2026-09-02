import { createFileRoute } from "@tanstack/react-router";
import JavaCourse from "@/pages/JavaCourse";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/courses/java")({
  head: () => routeHead("/courses/java"),
  component: JavaCourse,
});
