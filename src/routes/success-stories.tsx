import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/success-stories")({
  beforeLoad: () => { throw redirect({ to: "/interview-experience", statusCode: 301 }); },
});
