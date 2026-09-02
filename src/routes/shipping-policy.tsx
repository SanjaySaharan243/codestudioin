import { createFileRoute } from "@tanstack/react-router";
import ShippingPolicy from "@/pages/ShippingPolicy";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/shipping-policy")({
  head: () => routeHead("/shipping-policy"),
  component: ShippingPolicy,
});
