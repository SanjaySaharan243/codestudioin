import { createFileRoute } from "@tanstack/react-router";
import OOPPlacementCourse from "@/pages/OOPPlacementCourse";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/vault/course/oop")({
  head: () => routeHead("/vault/course/oop"),
  component: Page,
});

function Page() {
  return (
    <ProtectedRoute requirePremium>
      <OOPPlacementCourse />
    </ProtectedRoute>
  );
}
