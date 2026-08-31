import { getSeoSpec } from "@/data/seoMeta";

const SITE_URL = "https://codestudio.pro";

export function routeHead(path: string) {
  const spec = getSeoSpec(path);
  const title = spec?.title ?? "CodeStudio — Placement Preparation";
  const description = spec?.description ?? "Placement preparation resources, courses, DSA sheets and interview tools for engineering students.";
  const canonical = `${SITE_URL}${spec?.canonical ?? path}`;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: canonical }],
  };
}