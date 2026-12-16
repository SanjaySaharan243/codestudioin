/**
 * Slugs of TechDepth courses that have published Q&A. Kept separate from the
 * course bodies so route metadata never pulls lesson content into the shared
 * startup bundle. available.test.ts keeps this list in sync.
 */
export const availableTechDepthSlugs: readonly string[] = [
  "c", "cpp", "java", "python", "javascript", "typescript", "html5", "css3", "react-js", "next-js",
];

export const isTechDepthCourseAvailable = (slug: string) => availableTechDepthSlugs.includes(slug);
