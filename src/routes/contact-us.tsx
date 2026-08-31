import { createFileRoute } from "@tanstack/react-router";
import ContactUs from "@/pages/ContactUs";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/contact-us")({ head: () => routeHead("/contact-us"), component: ContactUs });