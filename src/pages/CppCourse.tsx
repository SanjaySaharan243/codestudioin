import { Braces } from "lucide-react";
import LanguageCoursePage from "@/components/course/LanguageCoursePage";
import { cppModules } from "@/data/cppCourseData";

export default function CppCourse() {
  return (
    <LanguageCoursePage
      storageKey="cpp-free-course"
      modules={cppModules}
      meta={{
        badge: "Free Programming Course",
        title: "C++ Programming",
        subtitle: "Syntax, OOP & Modern C++",
        description:
          "A structured C++ course covering setup, syntax, control flow, arrays and functions, object-oriented design, modern C++, templates and preprocessor essentials.",
        heroIcon: Braces,
        heroGradient: "from-blue-500/10 via-primary/5 to-transparent",
        duration: "8 hrs self-paced",
        difficulty: "Beginner → Advanced",
        tagline: "Interview Ready",
        seoTitle: "C++ Programming Course — Free | CodeStudio",
        seoDescription:
          "Learn C++ from Hello World to modern OOP and STL essentials in a free 6-module structured course with quizzes and practice drills.",
        backTo: { href: "/", label: "Back to Home" },
      }}
    />
  );
}
