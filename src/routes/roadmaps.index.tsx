import { createFileRoute } from "@tanstack/react-router";
import Roadmaps from "@/pages/Roadmaps";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/roadmaps/")({ head: () => routeHead("/roadmaps"), component: Roadmaps });