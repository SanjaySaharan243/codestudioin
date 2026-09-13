import { createFileRoute } from "@tanstack/react-router";
import CompanyProblems from "@/pages/CompanyProblems";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/company-problems/$slug")({
  head: ({ params }) => routeHead(`/company-problems/${params.slug}`),
  component: CompanyProblems,
});
