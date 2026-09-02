import { createFileRoute } from "@tanstack/react-router";
import FreeDbmsCourse from "@/pages/FreeDbmsCourse";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/courses/dbms-essentials")({
  head: () => routeHead("/courses/dbms-essentials"),
  component: FreeDbmsCourse,
});
