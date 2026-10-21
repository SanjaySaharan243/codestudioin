import { getSeoSpec } from "@/data/seoMeta";
import { getCourseSeoContent } from "@/data/courseSeoContent";
import { getBlogPostBySlug } from "@/data/blogPosts";
import { seoCompanyNames, seoRoadmapTitles, seoSheetMeta } from "@/data/seoSlugTitles";

const SITE_URL = "https://codestudio.pro";

/** FAQPage + Course/Breadcrumb-friendly JSON-LD for course pages, rendered server-side. */
function courseScripts(path: string) {
  const id = path.startsWith("/syllabus/")
    ? path.slice("/syllabus/".length)
    : path.startsWith("/courses/")
      ? path.slice("/courses/".length)
      : undefined;
  const content = getCourseSeoContent(id);
  if (!content) return [];

  const canonical = `${SITE_URL}${path}`;
  const blocks: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: content.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Courses", item: `${SITE_URL}/premium-vault` },
        { "@type": "ListItem", position: 3, name: content.heading, item: canonical },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Course",
      name: content.heading,
      description: content.intro[0],
      url: canonical,
      provider: { "@type": "Organization", name: "CodeStudio", url: SITE_URL },
      inLanguage: "en",
    },
  ];

  return blocks.map((block) => ({
    type: "application/ld+json",
    children: JSON.stringify(block),
  }));
}

function dynamicSeo(path: string) {
  const blogSlug = path.match(/^\/blog\/([^/]+)$/)?.[1];
  if (blogSlug) {
    const post = getBlogPostBySlug(blogSlug);
    if (post) return { title: `${post.title} | CodeStudio`, description: post.metaDescription ?? post.excerpt, type: "article" };
  }

  const companySlug = path.match(/^\/company-problems\/([^/]+)$/)?.[1];
  const company = companySlug ? seoCompanyNames[companySlug] : undefined;
  if (company) return { title: `${company} Interview Questions | CodeStudio`, description: `${company} interview process, round-wise questions and a focused preparation plan for freshers applying in India.`, type: "website" };

  const roadmapSlug = path.match(/^\/roadmaps\/([^/]+)$/)?.[1];
  const roadmap = roadmapSlug ? seoRoadmapTitles[roadmapSlug] : undefined;
  if (roadmap) return { title: `${roadmap} Roadmap | CodeStudio`, description: `${roadmap} roadmap with stage-by-stage topics, resources and progress tracking for placements.`, type: "website" };

  const sheetId = path.match(/^\/dsa-sheets\/([^/]+)$/)?.[1];
  const sheet = sheetId ? seoSheetMeta[sheetId] : undefined;
  if (sheet) return { title: `${sheet[0]} DSA Sheet | CodeStudio`, description: sheet[1], type: "website" };

  return undefined;
}

function pageScripts(path: string, title: string, description: string) {
  const canonical = `${SITE_URL}${path}`;
  const scripts = courseScripts(path);

  if (path === "/dsa-sheets") {
    scripts.push({
      type: "application/ld+json",
      children: JSON.stringify({ "@context": "https://schema.org", "@type": "CollectionPage", name: title, description, url: canonical }),
    });
  }
  if (path === "/interview-experience") {
    scripts.push({
      type: "application/ld+json",
      children: JSON.stringify({ "@context": "https://schema.org", "@type": "CollectionPage", name: title, description, url: canonical, about: { "@type": "EducationalOrganization", name: "CodeStudio" } }),
    });
  }
  return scripts;
}

export function routeHead(path: string) {
  const spec = getSeoSpec(path);
  const dynamic = dynamicSeo(path);
  const title = spec?.title ?? dynamic?.title ?? "CodeStudio — Placement Preparation";
  const description = spec?.description ?? dynamic?.description ?? "Placement preparation resources, courses, DSA sheets and interview tools for engineering students.";
  const canonical = `${SITE_URL}${spec?.canonical ?? path}`;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: dynamic?.type ?? "website" },
      { property: "og:url", content: canonical },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: canonical }],
    scripts: pageScripts(path, title, description),
  };
}