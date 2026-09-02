import { createFileRoute } from "@tanstack/react-router";
import BlogArticle from "@/pages/BlogArticle";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/blog/$slug")({
  head: () => routeHead("/blog"),
  component: BlogArticle,
});
