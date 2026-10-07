import { createFileRoute } from "@tanstack/react-router";
import { handleInterview } from "@/lib/interview-ai/handler.server";
export const Route = createFileRoute("/api/interview")({ server: { handlers: { POST: ({ request }) => handleInterview(request) } } });