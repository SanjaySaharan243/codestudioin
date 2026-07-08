import { Globe2 } from "lucide-react";
import LanguageCoursePage from "@/components/course/LanguageCoursePage";
import { webDevCourseModules } from "@/data/webDevCourseData";

export default function WebDevCourse() {
  return (
    <LanguageCoursePage
      storageKey="webdev-free-course"
      modules={webDevCourseModules}
      meta={{
        badge: "Free Programming Course",
        title: "Web Development",
        subtitle: "HTML, CSS, JavaScript & Full Stack Foundations",
        description:
          "A structured web development course covering HTML, CSS, JavaScript, browser APIs, frontend engineering and full stack integration.",
        heroIcon: Globe2,
        heroGradient: "from-green-500/10 via-primary/5 to-transparent",
        duration: "8 hrs self-paced",
        difficulty: "Beginner → Advanced",
        tagline: "Portfolio Ready",
        seoTitle: "Web Development Course — Free | CodeStudio",
        seoDescription:
          "Learn full-stack web development with a structured, 6-module free course covering HTML, CSS, JavaScript, browser APIs and integration.",
        backTo: { href: "/", label: "Back to Home" },
      }}
    />
  );
}
