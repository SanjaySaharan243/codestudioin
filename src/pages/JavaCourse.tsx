import { Coffee } from "lucide-react";
import LanguageCoursePage from "@/components/course/LanguageCoursePage";
import { javaCourseModules } from "@/data/javaCourseData";

export default function JavaCourse() {
  return (
    <LanguageCoursePage
      storageKey="java-free-course"
      modules={javaCourseModules}
      meta={{
        badge: "Free Programming Course",
        title: "Java Programming",
        subtitle: "Fundamentals, OOP, Collections & JVM Internals",
        description:
          "A comprehensive Java course covering syntax, OOP, collections, exceptions, generics, concurrency, JVM internals, JDBC, testing and best practices.",
        heroIcon: Coffee,
        heroGradient: "from-purple-500/10 via-primary/5 to-transparent",
        duration: "8 hrs self-paced",
        difficulty: "Beginner → Advanced",
        tagline: "Placement Ready",
        seoTitle: "Java Programming Course — Free | CodeStudio",
        seoDescription:
          "Learn Java from basics to advanced with a structured, 6-module free course covering OOP, collections, concurrency and JVM.",
        backTo: { href: "/", label: "Back to Home" },
      }}
    />
  );
}
