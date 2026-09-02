import { createFileRoute } from "@tanstack/react-router";
import HLDPlacementCourse from "@/pages/HLDPlacementCourse";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/vault/course/hld")({
  head: () => routeHead("/vault/course/hld"),
  component: Page,
});

function Page() {
  return (
    <ProtectedRoute requirePremium>
      <HLDPlacementCourse />
    </ProtectedRoute>
  );
}
