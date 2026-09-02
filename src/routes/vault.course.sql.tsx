import { createFileRoute } from "@tanstack/react-router";
import SQLPlacementCourse from "@/pages/SQLPlacementCourse";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/vault/course/sql")({
  head: () => routeHead("/vault/course/sql"),
  component: Page,
});

function Page() {
  return (
    <ProtectedRoute requirePremium>
      <SQLPlacementCourse />
    </ProtectedRoute>
  );
}
