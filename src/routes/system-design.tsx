import { createFileRoute } from "@tanstack/react-router";
import SystemDesign from "@/pages/SystemDesign";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/system-design")({ head: () => routeHead("/system-design"), component: SystemDesign });