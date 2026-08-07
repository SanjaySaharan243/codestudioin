import { Network } from "lucide-react";
import LanguageCoursePage from "@/components/course/LanguageCoursePage";
import { cnFreeModules } from "@/data/freeCnCourseData";

export default function FreeCnCourse() {
  return (
    <LanguageCoursePage
      storageKey="computer-networks-essentials"
      modules={cnFreeModules}
      meta={{
        badge: "Free Placement Course",
        title: "Computer Networks Essentials",
        subtitle: "Cheatsheet, MCQs & Interview Points",
        description:
          "Free Computer Networks revision: OSI and TCP/IP, devices, IP addressing, subnetting, routing, TCP/UDP, protocols and security basics.",
        heroIcon: Network,
        heroGradient: "from-cyan-500/10 via-primary/5 to-transparent",
        duration: "5 hrs self-paced",
        difficulty: "Beginner → Advanced",
        tagline: "Interview Ready",
        seoTitle: "Computer Networks Essentials — Free Course | CodeStudio",
        seoDescription:
          "Free Computer Networks revision: OSI and TCP/IP, devices, IP addressing, subnetting, routing, TCP/UDP, protocols and security basics.",
        backTo: { href: "/premium-vault", label: "Back to Premium Vault" },
      }}
    />
  );
}
