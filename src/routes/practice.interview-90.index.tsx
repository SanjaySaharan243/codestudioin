import { createFileRoute } from "@tanstack/react-router";
import Interview90 from "@/pages/Interview90";

export const Route = createFileRoute("/practice/interview-90/")({
  head: () => ({
    meta: [
      { title: "Interview 90: Array & String Pattern Sheet | CodeStudio" },
      {
        name: "description",
        content:
          "144 high-yield Array and String interview problems organised into 19 reusable patterns, with brute force vs optimal C++ and Java editorials, dry runs and spaced revision.",
      },
      { property: "og:title", content: "Interview 90: Array & String Pattern Sheet" },
      {
        property: "og:description",
        content:
          "Practice 144 curated Array and String problems by pattern — brute force to optimal, C++ and Java, dry runs and progress tracking.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Interview90,
});
