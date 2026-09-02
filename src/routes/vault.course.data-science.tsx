import { createFileRoute } from "@tanstack/react-router";
import DSPlacementCourse from "@/pages/DSPlacementCourse";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/vault/course/data-science")({
  head: () => routeHead("/vault/course/data-science"),
  component: Page,
});

function Page() {
  return (
    <ProtectedRoute requirePremium>
      <DSPlacementCourse />
    </ProtectedRoute>
  );
}
