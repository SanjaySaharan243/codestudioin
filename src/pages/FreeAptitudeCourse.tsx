import { Calculator } from "lucide-react";
import LanguageCoursePage from "@/components/course/LanguageCoursePage";
import { aptitudeFreeModules } from "@/data/freeAptitudeCourseData";

export default function FreeAptitudeCourse() {
  return (
    <LanguageCoursePage
      storageKey="aptitude-essentials"
      modules={aptitudeFreeModules}
      meta={{
        badge: "Free Placement Course",
        title: "Aptitude Essentials",
        subtitle: "Quant, Reasoning & Verbal Shortcuts",
        description:
          "Free aptitude revision covering quantitative shortcuts, logical reasoning, analytical ability and verbal ability with solved MCQs.",
        heroIcon: Calculator,
        heroGradient: "from-rose-500/10 via-primary/5 to-transparent",
        duration: "4 hrs self-paced",
        difficulty: "Beginner → Intermediate",
        tagline: "Exam Ready",
        seoTitle: "Aptitude Essentials — Free Course | CodeStudio",
        seoDescription:
          "Free aptitude revision covering quantitative shortcuts, logical reasoning, analytical ability and verbal ability with solved MCQs.",
        backTo: { href: "/premium-vault", label: "Back to Premium Vault" },
      }}
    />
  );
}
