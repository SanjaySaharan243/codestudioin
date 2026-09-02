import { createFileRoute } from "@tanstack/react-router";
import CompanyTracksPlacementCourse from "@/pages/CompanyTracksPlacementCourse";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/vault/course/company-tracks")({
  head: () => routeHead("/vault/course/company-tracks"),
  component: Page,
});

function Page() {
  return (
    <ProtectedRoute requirePremium>
      <CompanyTracksPlacementCourse />
    </ProtectedRoute>
  );
}
