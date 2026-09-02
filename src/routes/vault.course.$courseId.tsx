import { createFileRoute } from "@tanstack/react-router";
import CourseTrack from "@/pages/CourseTrack";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/vault/course/$courseId")({
  head: () => routeHead("/vault/course"),
  component: CourseTrack,
});
