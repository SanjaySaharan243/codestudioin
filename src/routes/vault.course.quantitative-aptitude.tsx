import { createFileRoute } from "@tanstack/react-router";
import QAPlacementCourse from "@/pages/QAPlacementCourse";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/vault/course/quantitative-aptitude")({
  head: () => routeHead("/vault/course/quantitative-aptitude"),
  component: Page,
});

function Page() {
  return (
    <ProtectedRoute requirePremium>
      <QAPlacementCourse />
    </ProtectedRoute>
  );
}
