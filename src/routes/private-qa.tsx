import { createFileRoute } from "@tanstack/react-router";
import PrivateQA from "@/pages/PrivateQA";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/private-qa")({
  head: () => routeHead("/private-qa"),
  component: PrivateQA,
});
