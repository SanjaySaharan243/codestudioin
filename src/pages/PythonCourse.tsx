import { Code2 } from "lucide-react";
import LanguageCoursePage from "@/components/course/LanguageCoursePage";
import { pythonModules } from "@/data/pythonCourseData";

export default function PythonCourse() {
  return (
    <LanguageCoursePage
      storageKey="python-free-course"
      modules={pythonModules}
      meta={{
        badge: "Free Programming Course",
        title: "Python Programming",
        subtitle: "From Basics to Advanced Concepts",
        description:
          "A beginner-friendly Python course covering setup, syntax, data structures, control flow, functions, files, exceptions, generators, OOP and modern Python patterns.",
        heroIcon: Code2,
        heroGradient: "from-yellow-500/10 via-primary/5 to-transparent",
        duration: "6 hrs self-paced",
        difficulty: "Beginner → Intermediate",
        tagline: "Placement Ready",
        seoTitle: "Python Programming Course — Free | CodeStudio",
        seoDescription:
          "Learn Python from scratch with a structured, 6-module free course covering syntax, collections, functions, OOP, files and generators.",
        backTo: { href: "/", label: "Back to Home" },
      }}
    />
  );
}
