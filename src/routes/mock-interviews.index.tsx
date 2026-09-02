import { createFileRoute } from "@tanstack/react-router";
import MockInterviews from "@/pages/MockInterviews";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/mock-interviews/")({ head: () => routeHead("/mock-interviews"), component: MockInterviews });