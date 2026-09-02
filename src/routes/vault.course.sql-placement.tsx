import { createFileRoute } from "@tanstack/react-router";
import SQLPlacementCourse from "@/pages/SQLPlacementCourse";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/vault/course/sql-placement")({
  head: () => routeHead("/vault/course/sql-placement"),
  component: Page,
});

function Page() {
  return (
    <ProtectedRoute requirePremium>
      <SQLPlacementCourse />
    </ProtectedRoute>
  );
}
