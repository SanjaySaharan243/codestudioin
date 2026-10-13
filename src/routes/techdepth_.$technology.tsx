import { TechDepthCWorkspace } from "@/components/course/TechDepthCWorkspace";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { TechDepthCourseWorkspace } from "@/components/course/TechDepthCourseWorkspace";
import { findTechnology } from "@/data/techDepthCatalog";
import { getTechDepthCourse } from "@/data/techdepth";

export const Route = createFileRoute("/techdepth_/$technology")({
  loader: ({ params }) => { const course = findTechnology(params.technology); if (!course) throw notFound(); return course; },
   head: ({ loaderData, params }) => { const name = loaderData?.name ?? "Technology"; const available = params.technology === "c" || (getTechDepthCourse(params.technology)?.questions.length ?? 0) > 0; const title = `${name} — TechDepth ${available ? "Learning & Interview Q&A" : "Learning Preview"} | CodeStudio`; const description = `Explore ${available ? "the" : "the upcoming"} ${name} learning path and interview Q&A on CodeStudio TechDepth.`; return { meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }; },
  component: TechnologyCourse,
});
function TechnologyCourse() {
  const course = Route.useLoaderData();
  const data = getTechDepthCourse(Route.useParams().technology);
  if (Route.useParams().technology === "c") return <TechDepthCWorkspace />;
  return <TechDepthCourseWorkspace key={Route.useParams().technology} course={data ?? { slug: Route.useParams().technology, ...course, modules: [], questions: [] }} />;
}