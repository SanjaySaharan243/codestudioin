import { createFileRoute } from "@tanstack/react-router";
import TermsAndConditions from "@/pages/TermsAndConditions";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/terms-and-conditions")({
  head: () => routeHead("/terms-and-conditions"),
  component: TermsAndConditions,
});
