import { createFileRoute } from "@tanstack/react-router";
import ATSResumes from "@/pages/ATSResumes";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/ats-resumes")({ head: () => routeHead("/ats-resumes"), component: ATSResumes });