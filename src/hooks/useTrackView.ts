import { useEffect } from "react";
import { trackViewItem } from "@/lib/analytics";

type Category = "dsa_sheet" | "roadmap" | "company" | "course" | "syllabus";

/** Fires a single GA4 `view_item` event when a content page is opened. */
export function useTrackView(
  category: Category,
  itemId: string | undefined,
  itemName: string | undefined,
) {
  useEffect(() => {
    if (!itemId) return;
    trackViewItem(itemId, itemName || itemId, category);
  }, [category, itemId, itemName]);
}
