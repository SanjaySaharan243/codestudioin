import { createFileRoute } from "@tanstack/react-router";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/privacy-policy")({
  head: () => routeHead("/privacy-policy"),
  component: PrivacyPolicy,
});
