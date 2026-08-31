import { createFileRoute } from "@tanstack/react-router";
import AboutUs from "@/pages/AboutUs";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/about-us")({ head: () => routeHead("/about-us"), component: AboutUs });