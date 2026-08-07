import { MonitorSmartphone } from "lucide-react";
import LanguageCoursePage from "@/components/course/LanguageCoursePage";
import { osFreeModules } from "@/data/freeOsCourseData";

export default function FreeOsCourse() {
  return (
    <LanguageCoursePage
      storageKey="os-essentials"
      modules={osFreeModules}
      meta={{
        badge: "Free Placement Course",
        title: "Operating Systems Essentials",
        subtitle: "Key Points, MCQs & Quick Revision",
        description:
          "Free OS revision covering kernel, processes, scheduling, threads, synchronization, deadlock, memory, file systems and disk scheduling.",
        heroIcon: MonitorSmartphone,
        heroGradient: "from-sky-500/10 via-primary/5 to-transparent",
        duration: "5 hrs self-paced",
        difficulty: "Beginner → Advanced",
        tagline: "Interview Ready",
        seoTitle: "Operating Systems Essentials — Free Course | CodeStudio",
        seoDescription:
          "Free OS revision covering kernel, processes, scheduling, threads, synchronization, deadlock, memory, file systems and disk scheduling.",
        backTo: { href: "/premium-vault", label: "Back to Premium Vault" },
      }}
    />
  );
}
