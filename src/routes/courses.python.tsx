import { createFileRoute } from "@tanstack/react-router";
import PythonCourse from "@/pages/PythonCourse";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/courses/python")({
  head: () => routeHead("/courses/python"),
  component: PythonCourse,
});
