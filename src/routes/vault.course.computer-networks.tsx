import { createFileRoute } from "@tanstack/react-router";
import CNPlacementCourse from "@/pages/CNPlacementCourse";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/vault/course/computer-networks")({
  head: () => routeHead("/vault/course/computer-networks"),
  component: Page,
});

function Page() {
  return (
    <ProtectedRoute requirePremium>
      <CNPlacementCourse />
    </ProtectedRoute>
  );
}
