import { createFileRoute } from "@tanstack/react-router";
import MLPlacementCourse from "@/pages/MLPlacementCourse";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/vault/course/machine-learning")({
  head: () => routeHead("/vault/course/machine-learning"),
  component: Page,
});

function Page() {
  return (
    <ProtectedRoute requirePremium>
      <MLPlacementCourse />
    </ProtectedRoute>
  );
}
