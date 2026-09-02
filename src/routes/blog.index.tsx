import { createFileRoute } from "@tanstack/react-router";
import Blog from "@/pages/Blog";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/blog/")({ head: () => routeHead("/blog"), component: Blog });