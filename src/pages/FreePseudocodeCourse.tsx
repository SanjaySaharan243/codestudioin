import { FileCode2 } from "lucide-react";
import LanguageCoursePage from "@/components/course/LanguageCoursePage";
import { pseudocodeFreeModules } from "@/data/freePseudocodeCourseData";

export default function FreePseudocodeCourse() {
  return (
    <LanguageCoursePage
      storageKey="pseudocode-essentials"
      modules={pseudocodeFreeModules}
      meta={{
        badge: "Free Placement Course",
        title: "Pseudocode Essentials",
        subtitle: "Output Prediction & Dry-Run Practice",
        description:
          "Free pseudocode course for aptitude rounds: tracing loops, conditions, arrays, strings, operators, recursion and output prediction.",
        heroIcon: FileCode2,
        heroGradient: "from-indigo-500/10 via-primary/5 to-transparent",
        duration: "4 hrs self-paced",
        difficulty: "Beginner → Intermediate",
        tagline: "Exam Ready",
        seoTitle: "Pseudocode Essentials — Free Course | CodeStudio",
        seoDescription:
          "Free pseudocode course for aptitude rounds: tracing loops, conditions, arrays, strings, operators, recursion and output prediction.",
        backTo: { href: "/premium-vault", label: "Back to Premium Vault" },
      }}
    />
  );
}
