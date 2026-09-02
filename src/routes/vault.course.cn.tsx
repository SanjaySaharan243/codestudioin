import { createFileRoute } from "@tanstack/react-router";
import CNPlacementCourse from "@/pages/CNPlacementCourse";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/vault/course/cn")({
  head: () => routeHead("/vault/course/cn"),
  component: Page,
});

function Page() {
  return (
    <ProtectedRoute requirePremium>
      <CNPlacementCourse />
    </ProtectedRoute>
  );
}
