import { createFileRoute } from "@tanstack/react-router";
import ResumeInterviewKit from "@/pages/ResumeInterviewKit";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/resume-interview-kit")({
  head: () => routeHead("/resume-interview-kit"),
  component: ResumeInterviewKit,
});
