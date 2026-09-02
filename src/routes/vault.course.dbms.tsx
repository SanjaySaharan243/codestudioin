import { createFileRoute } from "@tanstack/react-router";
import DBMSPlacementCourse from "@/pages/DBMSPlacementCourse";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/vault/course/dbms")({
  head: () => routeHead("/vault/course/dbms"),
  component: Page,
});

function Page() {
  return (
    <ProtectedRoute requirePremium>
      <DBMSPlacementCourse />
    </ProtectedRoute>
  );
}
