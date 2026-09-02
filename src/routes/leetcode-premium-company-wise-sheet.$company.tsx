import { createFileRoute } from "@tanstack/react-router";
import CompanySheet from "@/pages/CompanySheet";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/leetcode-premium-company-wise-sheet/$company")({
  head: ({ params }) => routeHead(`/leetcode-premium-company-wise-sheet/${params.company}`),
  component: CompanySheet,
});
