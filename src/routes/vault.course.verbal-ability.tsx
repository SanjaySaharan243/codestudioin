import { createFileRoute } from "@tanstack/react-router";
import VAPlacementCourse from "@/pages/VAPlacementCourse";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/vault/course/verbal-ability")({
  head: () => routeHead("/vault/course/verbal-ability"),
  component: Page,
});

function Page() {
  return (
    <ProtectedRoute requirePremium>
      <VAPlacementCourse />
    </ProtectedRoute>
  );
}
