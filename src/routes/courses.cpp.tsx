import { createFileRoute } from "@tanstack/react-router";
import CppCourse from "@/pages/CppCourse";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/courses/cpp")({
  head: () => routeHead("/courses/cpp"),
  component: CppCourse,
});
