import PremiumCourseCard from "@/components/vault/PremiumCourseCard";
import { getCourseById } from "@/data/courseData";

/** Internal preview route for design approval of the new course card. */
export default function CardPreview() {
  const dsa = getCourseById("dsa")!;
  return (
    <div className="min-h-screen bg-background p-10">
      <div className="grid max-w-sm gap-6">
        <PremiumCourseCard
          id={dsa.id}
          title={dsa.title}
          category={dsa.category}
          stats={dsa.stats}
          href={`/syllabus/${dsa.id}`}
          ctaLabel="View Syllabus"
          modules={dsa.modules.map((m) => ({ title: m.title, topicCount: m.topics.length }))}
          progress={0}
        />
      </div>
    </div>
  );
}
