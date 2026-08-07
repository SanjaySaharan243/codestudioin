import { Boxes } from "lucide-react";
import LanguageCoursePage from "@/components/course/LanguageCoursePage";
import { oopsFreeModules } from "@/data/freeOopsCourseData";

export default function FreeOopsCourse() {
  return (
    <LanguageCoursePage
      storageKey="oops-essentials"
      modules={oopsFreeModules}
      meta={{
        badge: "Free Placement Course",
        title: "OOPs Essentials",
        subtitle: "Concepts, Traps & Interview Q&A",
        description:
          "Free OOP revision course covering the four pillars, inheritance types, polymorphism, constructors, interfaces, patterns and exam traps.",
        heroIcon: Boxes,
        heroGradient: "from-purple-500/10 via-primary/5 to-transparent",
        duration: "3 hrs self-paced",
        difficulty: "Beginner → Intermediate",
        tagline: "Quick Revision",
        seoTitle: "OOPs Essentials — Free Course | CodeStudio",
        seoDescription:
          "Free OOP revision course covering the four pillars, inheritance types, polymorphism, constructors, interfaces, patterns and exam traps.",
        backTo: { href: "/premium-vault", label: "Back to Premium Vault" },
      }}
    />
  );
}
