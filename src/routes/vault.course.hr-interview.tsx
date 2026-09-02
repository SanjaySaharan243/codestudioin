import { createFileRoute } from "@tanstack/react-router";
import HRPlacementCourse from "@/pages/HRPlacementCourse";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/vault/course/hr-interview")({
  head: () => routeHead("/vault/course/hr-interview"),
  component: Page,
});

function Page() {
  return (
    <ProtectedRoute requirePremium>
      <HRPlacementCourse />
    </ProtectedRoute>
  );
}
