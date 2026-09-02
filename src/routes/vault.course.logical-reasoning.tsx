import { createFileRoute } from "@tanstack/react-router";
import LogicalReasoningPlacementCourse from "@/pages/LogicalReasoningPlacementCourse";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/vault/course/logical-reasoning")({
  head: () => routeHead("/vault/course/logical-reasoning"),
  component: Page,
});

function Page() {
  return (
    <ProtectedRoute requirePremium>
      <LogicalReasoningPlacementCourse />
    </ProtectedRoute>
  );
}
