import { createFileRoute } from "@tanstack/react-router";
import LanguageCourse from "@/pages/LanguageCourse";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/courses/$lang")({
  head: ({ params }) => routeHead(`/courses/${params.lang}`),
  component: LanguageCourse,
});
