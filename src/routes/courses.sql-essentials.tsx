import { createFileRoute } from "@tanstack/react-router";
import FreeSqlCourse from "@/pages/FreeSqlCourse";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/courses/sql-essentials")({
  head: () => routeHead("/courses/sql-essentials"),
  component: FreeSqlCourse,
});
