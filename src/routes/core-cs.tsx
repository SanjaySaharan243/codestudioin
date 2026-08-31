import { createFileRoute } from "@tanstack/react-router";
import CoreCS from "@/pages/CoreCS";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/core-cs")({ head: () => routeHead("/core-cs"), component: CoreCS });