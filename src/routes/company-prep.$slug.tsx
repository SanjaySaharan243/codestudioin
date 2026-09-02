import { createFileRoute } from "@tanstack/react-router";
import CompanyExamPrep from "@/pages/CompanyExamPrep";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/company-prep/$slug")({
  head: () => routeHead("/company-prep"),
  component: CompanyExamPrep,
});
