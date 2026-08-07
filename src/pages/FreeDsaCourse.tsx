import { Binary } from "lucide-react";
import LanguageCoursePage from "@/components/course/LanguageCoursePage";
import { dsaFreeModules } from "@/data/freeDsaCourseData";

export default function FreeDsaCourse() {
  return (
    <LanguageCoursePage
      storageKey="dsa-essentials"
      modules={dsaFreeModules}
      meta={{
        badge: "Free Placement Course",
        title: "DSA Essentials",
        subtitle: "Cheatsheets, Key Points & Interview Questions",
        description:
          "Free, placement-focused DSA revision: complexity, arrays, linked lists, trees, graphs, hashing, sorting, DP with code and dry runs.",
        heroIcon: Binary,
        heroGradient: "from-amber-500/10 via-primary/5 to-transparent",
        duration: "6 hrs self-paced",
        difficulty: "Beginner → Advanced",
        tagline: "Interview Ready",
        seoTitle: "DSA Essentials — Free Course | CodeStudio",
        seoDescription:
          "Free, placement-focused DSA revision: complexity, arrays, linked lists, trees, graphs, hashing, sorting, DP with code and dry runs.",
        backTo: { href: "/premium-vault", label: "Back to Premium Vault" },
      }}
    />
  );
}
