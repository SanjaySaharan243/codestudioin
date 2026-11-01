import PremiumCourseCard, { CourseCardModule } from "./PremiumCourseCard";
import { useCourseProgress } from "@/hooks/useCourseProgress";

interface Props {
  userId?: string;
  id: string;
  title: string;
  category: string;
  stats: string[];
  href: string;
  ctaLabel: string;
  syllabusHref?: string;
  modules: CourseCardModule[];
  totalTopics: number;
}

/** Course card whose progress ring reflects the learner's real saved progress. */
export default function VaultCourseCardWithProgress({
  userId,
  totalTopics,
  ...card
}: Props) {
  const { pct } = useCourseProgress(userId, card.id, totalTopics);
  return <PremiumCourseCard {...card} progress={pct} />;
}
