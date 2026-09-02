import { createFileRoute } from "@tanstack/react-router";
import DSASheets from "@/pages/DSASheets";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/dsa-sheets/")({ head: () => routeHead("/dsa-sheets"), component: DSASheets });