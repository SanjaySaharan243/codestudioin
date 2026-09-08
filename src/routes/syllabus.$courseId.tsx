import { createFileRoute } from "@tanstack/react-router";
import CourseSyllabus from "@/pages/CourseSyllabus";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/syllabus/$courseId")({
  head: ({ params }) => routeHead(`/syllabus/${params.courseId}`),
  component: CourseSyllabus,
});
