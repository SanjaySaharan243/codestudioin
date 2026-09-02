import { createFileRoute } from "@tanstack/react-router";
import CompanyProblems from "@/pages/CompanyProblems";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/company-problems/$slug")({
  head: () => routeHead("/company-problems"),
  component: CompanyProblems,
});
