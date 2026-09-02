import { createFileRoute } from "@tanstack/react-router";
import CompanySheetsIndex from "@/pages/CompanySheetsIndex";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/leetcode-premium-company-wise-sheet/")({
  head: () => routeHead("/leetcode-premium-company-wise-sheet"),
  component: CompanySheetsIndex,
});
