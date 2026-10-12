import { createFileRoute } from "@tanstack/react-router";
import { handleR2I } from "@/lib/r2i/handler.server";
export const Route = createFileRoute("/api/r2i")({ server: { handlers: { POST: ({ request }) => handleR2I(request) } } });