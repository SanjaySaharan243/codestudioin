import { createFileRoute } from "@tanstack/react-router";
import Resources from "@/pages/Resources";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/resources")({ head: () => routeHead("/resources"), component: Resources });