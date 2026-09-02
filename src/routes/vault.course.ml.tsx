import { createFileRoute } from "@tanstack/react-router";
import MLPlacementCourse from "@/pages/MLPlacementCourse";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/vault/course/ml")({
  head: () => routeHead("/vault/course/ml"),
  component: Page,
});

function Page() {
  return (
    <ProtectedRoute requirePremium>
      <MLPlacementCourse />
    </ProtectedRoute>
  );
}
