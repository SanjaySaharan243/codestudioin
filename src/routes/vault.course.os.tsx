import { createFileRoute } from "@tanstack/react-router";
import OSPlacementCourse from "@/pages/OSPlacementCourse";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/vault/course/os")({
  head: () => routeHead("/vault/course/os"),
  component: Page,
});

function Page() {
  return (
    <ProtectedRoute requirePremium>
      <OSPlacementCourse />
    </ProtectedRoute>
  );
}
