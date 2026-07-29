import { Helmet } from "react-helmet-async";

const SITE_URL = "https://codestudio.pro";
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;

export interface SeoProps {
  /** Page title, without the brand suffix. Keep under ~50 characters. */
  title: string;
  /** Meta description, ideally 120–158 characters. */
  description: string;
  /** Route path, e.g. "/premium-vault". Used for canonical + og:url. */
  path: string;
  image?: string;
  noindex?: boolean;
  /** Optional JSON-LD object(s) for this page. */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

/**
 * Per-route head tags. Social crawlers that don't run JS still see the
 * sitewide defaults from index.html; JS-executing crawlers get these.
 */
export function Seo({ title, description, path, image, noindex, jsonLd }: SeoProps) {
  const fullTitle = title.includes("CodeStudio") ? title : `${title} | CodeStudio`;
  const url = `${SITE_URL}${path}`;
  const img = image || DEFAULT_IMAGE;
  const blocks = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noindex ? "noindex, nofollow" : "index, follow"} />
      <link rel="canonical" href={url} />

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={img} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />

      {blocks.map((block, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(block)}
        </script>
      ))}
    </Helmet>
  );
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export default Seo;
