import { createFileRoute } from "@tanstack/react-router";
import DSASheetDetail from "@/pages/DSASheetDetail";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/dsa-sheets/$sheetId")({
  head: ({ params }) => routeHead(`/dsa-sheets/${params.sheetId}`),
  component: DSASheetDetail,
});
