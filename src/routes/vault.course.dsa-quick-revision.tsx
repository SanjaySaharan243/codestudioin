import { createFileRoute } from "@tanstack/react-router";
import DSAQuickRevisionPlacementCourse from "@/pages/DSAQuickRevisionPlacementCourse";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/vault/course/dsa-quick-revision")({
  head: () => routeHead("/vault/course/dsa-quick-revision"),
  component: Page,
});

function Page() {
  return (
    <ProtectedRoute requirePremium>
      <DSAQuickRevisionPlacementCourse />
    </ProtectedRoute>
  );
}
