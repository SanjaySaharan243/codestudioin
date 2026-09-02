import { createFileRoute } from "@tanstack/react-router";
import FullStackPlacementCourse from "@/pages/FullStackPlacementCourse";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/vault/course/full-stack-web-development")({
  head: () => routeHead("/vault/course/full-stack-web-development"),
  component: Page,
});

function Page() {
  return (
    <ProtectedRoute requirePremium>
      <FullStackPlacementCourse />
    </ProtectedRoute>
  );
}
