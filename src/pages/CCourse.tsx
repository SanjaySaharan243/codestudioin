import { Terminal } from "lucide-react";
import LanguageCoursePage from "@/components/course/LanguageCoursePage";
import { cCourseModules } from "@/data/cCourseData";

export default function CCourse() {
  return (
    <LanguageCoursePage
      storageKey="c-free-course"
      modules={cCourseModules}
      meta={{
        badge: "Free Programming Course",
        title: "C Programming",
        subtitle: "Foundations, Syntax & Systems Programming",
        description:
          "A structured C course covering syntax, variables, operators, control flow, arrays, functions, pointers, structures, preprocessor, and file handling.",
        heroIcon: Terminal,
        heroGradient: "from-emerald-500/10 via-primary/5 to-transparent",
        duration: "7 hrs self-paced",
        difficulty: "Beginner → Intermediate",
        tagline: "Systems Ready",
        seoTitle: "C Programming Course — Free | CodeStudio",
        seoDescription:
          "Learn C from scratch with a structured, 6-module free course covering syntax, pointers, structures, file handling and more.",
        backTo: { href: "/", label: "Back to Home" },
      }}
    />
  );
}
