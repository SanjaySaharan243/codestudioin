import { Helmet } from "react-helmet-async";
import { getSeoSpec } from "@/data/seoMeta";

const SITE_URL = "https://codestudio.pro";
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;

export interface SeoProps {
  /** Page title, without the brand suffix. Keep under ~50 characters. */
  title: string;
  /** Meta description, ideally 120–158 characters. */
  description: string;
  /** Route path, e.g. "/premium-vault". Used for canonical + og:url. */
  path: string;
  /**
   * Overrides the canonical/og:url path when this route intentionally shares
   * content with another URL. Defaults to `path` (self-referencing).
   */
  canonicalPath?: string;
  image?: string;
  noindex?: boolean;
  /**
   * Explicit robots directive. Wins over `noindex`. Use "noindex, follow" for
   * private, user-specific, filtered or thin routes that should still pass link
   * equity onwards.
   */
  robots?: string;
  ogType?: "website" | "article" | "profile";
  ogTitle?: string;
  ogDescription?: string;
  twitterCard?: "summary" | "summary_large_image";
  /** ISO date the page content was first published. */
  datePublished?: string;
  /** ISO date the page content was last meaningfully updated. */
  dateModified?: string;
  author?: string;
  /** Optional JSON-LD object(s) for this page. */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

/**
 * Per-route head tags. Social crawlers that don't run JS still see the
 * sitewide defaults from index.html; JS-executing crawlers get these.
 */
export function Seo({
  title,
  description,
  path,
  canonicalPath,
  image,
  noindex,
  robots,
  ogType = "website",
  ogTitle,
  ogDescription,
  twitterCard = "summary_large_image",
  datePublished,
  dateModified,
  author,
  jsonLd,
}: SeoProps) {
  const fullTitle = title.includes("CodeStudio") ? title : `${title} | CodeStudio`;
  const url = `${SITE_URL}${canonicalPath ?? path}`;
  const img = image || DEFAULT_IMAGE;
  const blocks = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];
  const robotsDirective = robots ?? (noindex ? "noindex, follow" : "index, follow");

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robotsDirective} />
      <link rel="canonical" href={url} />

      <meta property="og:title" content={ogTitle ?? fullTitle} />
      <meta property="og:description" content={ogDescription ?? description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={ogType} />
      <meta property="og:image" content={img} />

      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:title" content={ogTitle ?? fullTitle} />
      <meta name="twitter:description" content={ogDescription ?? description} />
      <meta name="twitter:image" content={img} />

      {author ? <meta name="author" content={author} /> : null}
      {datePublished ? <meta property="article:published_time" content={datePublished} /> : null}
      {dateModified ? <meta property="article:modified_time" content={dateModified} /> : null}


      {blocks.map((block, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(block)}
        </script>
      ))}
    </Helmet>
  );
}

/**
 * Renders the authoritative per-route metadata from the SEO specification.
 * Falls back to nothing when the route has no spec entry.
 */
export function SpecSeo({
  path,
  image,
  jsonLd,
  noindex,
}: {
  path: string;
  image?: string;
  jsonLd?: SeoProps["jsonLd"];
  noindex?: boolean;
}) {
  const spec = getSeoSpec(path);
  if (!spec) return null;
  return (
    <Seo
      title={spec.title}
      description={spec.description}
      path={path}
      canonicalPath={spec.canonical}
      image={image}
      jsonLd={jsonLd}
      noindex={noindex}
    />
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

/** ItemList schema for listing pages. `url` may be a site path or an absolute URL. */
export function itemListLd(name: string, items: { name: string; url?: string }[], total?: number) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: total ?? items.length,
    itemListElement: items.slice(0, 50).map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      ...(item.url ? { url: item.url.startsWith("http") ? item.url : `${SITE_URL}${item.url}` } : {}),
    })),
  };
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export const SOCIAL_LINKS = ["https://www.instagram.com/codestudio.in"];

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "CodeStudio",
    url: SITE_URL,
    logo: `${SITE_URL}/codestudio-logo.png`,
    description:
      "Placement preparation platform for Indian engineering students — DSA sheets, company-wise interview questions, mock interviews and resume review.",
    sameAs: SOCIAL_LINKS,
  };
}

export { SITE_URL };
export default Seo;

