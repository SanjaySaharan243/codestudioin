import { createFileRoute } from "@tanstack/react-router";
import DSACondensedPlacementCourse from "@/pages/DSACondensedPlacementCourse";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/vault/course/dsa")({
  head: () => routeHead("/vault/course/dsa"),
  component: Page,
});

function Page() {
  return (
    <ProtectedRoute requirePremium>
      <DSACondensedPlacementCourse />
    </ProtectedRoute>
  );
}
