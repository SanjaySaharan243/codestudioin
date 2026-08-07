import { Database } from "lucide-react";
import LanguageCoursePage from "@/components/course/LanguageCoursePage";
import { dbmsFreeModules } from "@/data/freeDbmsCourseData";

export default function FreeDbmsCourse() {
  return (
    <LanguageCoursePage
      storageKey="dbms-essentials"
      modules={dbmsFreeModules}
      meta={{
        badge: "Free Placement Course",
        title: "DBMS Essentials",
        subtitle: "Key Concepts, MCQs & Revision Notes",
        description:
          "Free DBMS revision covering relational model, keys, normalization, indexing, transactions, concurrency control and NoSQL basics.",
        heroIcon: Database,
        heroGradient: "from-emerald-500/10 via-primary/5 to-transparent",
        duration: "5 hrs self-paced",
        difficulty: "Beginner → Advanced",
        tagline: "Interview Ready",
        seoTitle: "DBMS Essentials — Free Course | CodeStudio",
        seoDescription:
          "Free DBMS revision covering relational model, keys, normalization, indexing, transactions, concurrency control and NoSQL basics.",
        backTo: { href: "/premium-vault", label: "Back to Premium Vault" },
      }}
    />
  );
}
