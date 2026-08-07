import { Table2 } from "lucide-react";
import LanguageCoursePage from "@/components/course/LanguageCoursePage";
import { sqlFreeModules } from "@/data/freeSqlCourseData";

export default function FreeSqlCourse() {
  return (
    <LanguageCoursePage
      storageKey="sql-essentials"
      modules={sqlFreeModules}
      meta={{
        badge: "Free Placement Course",
        title: "SQL Essentials",
        subtitle: "Queries, Joins & Interview Questions",
        description:
          "Free SQL revision course covering MySQL and ANSI SQL: SELECT, filtering, joins, subqueries, aggregates, functions and query practice.",
        heroIcon: Table2,
        heroGradient: "from-blue-500/10 via-primary/5 to-transparent",
        duration: "4 hrs self-paced",
        difficulty: "Beginner → Intermediate",
        tagline: "Interview Ready",
        seoTitle: "SQL Essentials — Free Course | CodeStudio",
        seoDescription:
          "Free SQL revision course covering MySQL and ANSI SQL: SELECT, filtering, joins, subqueries, aggregates, functions and query practice.",
        backTo: { href: "/premium-vault", label: "Back to Premium Vault" },
      }}
    />
  );
}
