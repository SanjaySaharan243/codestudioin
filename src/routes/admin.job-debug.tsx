import { createFileRoute } from "@tanstack/react-router";
import AdminJobDebug from "@/pages/AdminJobDebug";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/admin/job-debug")({
  head: () => routeHead("/admin/job-debug"),
  component: AdminJobDebug,
});
