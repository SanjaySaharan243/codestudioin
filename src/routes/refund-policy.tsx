import { createFileRoute } from "@tanstack/react-router";
import RefundPolicy from "@/pages/RefundPolicy";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/refund-policy")({
  head: () => routeHead("/refund-policy"),
  component: RefundPolicy,
});
