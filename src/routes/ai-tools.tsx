import { createFileRoute } from "@tanstack/react-router";
import AITools from "@/pages/AITools";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/ai-tools")({ head: () => routeHead("/ai-tools"), component: AITools });