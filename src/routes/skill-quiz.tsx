import { createFileRoute } from "@tanstack/react-router";
import SkillQuiz from "@/pages/SkillQuiz";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/skill-quiz")({
  head: () => routeHead("/skill-quiz"),
  component: SkillQuiz,
});
