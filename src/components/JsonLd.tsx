import { Helmet } from "react-helmet-async";

/**
 * Injects one or more JSON-LD blocks without touching the page's other head
 * tags (title/description/canonical stay owned by <Seo> / RouteSeo).
 */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  const blocks = Array.isArray(data) ? data : [data];
  return (
    <Helmet>
      {blocks.map((block, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(block)}
        </script>
      ))}
    </Helmet>
  );
}

/** Course schema built from on-page course content only. */
export function courseLd({
  name,
  description,
  url,
  modules,
}: {
  name: string;
  description: string;
  url: string;
  modules?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name,
    description,
    url,
    provider: {
      "@type": "Organization",
      name: "CodeStudio",
      url: "https://codestudio.pro",
    },
    inLanguage: "en",
    ...(modules?.length
      ? {
          hasPart: modules.map((m) => ({ "@type": "Syllabus", name: m })),
        }
      : {}),
  };
}

export default JsonLd;
