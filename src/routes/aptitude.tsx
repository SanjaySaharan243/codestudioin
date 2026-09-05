import { createFileRoute } from "@tanstack/react-router";
import AptitudePractice from "@/pages/AptitudePractice";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/aptitude")({
  head: () => routeHead("/aptitude"),
  component: AptitudePractice,
});
