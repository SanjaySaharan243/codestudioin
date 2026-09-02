import { createFileRoute } from "@tanstack/react-router";
import LLDPlacementCourse from "@/pages/LLDPlacementCourse";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/vault/course/lld")({
  head: () => routeHead("/vault/course/lld"),
  component: Page,
});

function Page() {
  return (
    <ProtectedRoute requirePremium>
      <LLDPlacementCourse />
    </ProtectedRoute>
  );
}
