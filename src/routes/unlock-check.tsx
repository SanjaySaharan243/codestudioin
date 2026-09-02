import { createFileRoute } from "@tanstack/react-router";
import UnlockCheck from "@/pages/UnlockCheck";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/unlock-check")({
  head: () => routeHead("/unlock-check"),
  component: UnlockCheck,
});
