import { createFileRoute } from "@tanstack/react-router";
import DSASheetDetail from "@/pages/DSASheetDetail";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/dsa-sheets/$sheetId")({
  head: () => routeHead("/dsa-sheets"),
  component: DSASheetDetail,
});
