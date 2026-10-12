import { z } from "zod";

const course = z.object({ technology: z.string(), reason: z.string(), priority: z.string() });
export const r2iPlanSchema = z.object({
  candidateSummary: z.string(), targetRole: z.string(),
  techStack: z.array(z.object({ name: z.string(), category: z.string(), evidence: z.string() })),
  projects: z.array(z.object({ name: z.string(), evidence: z.string(), techStack: z.array(z.string()), explanation: z.string(), courses: z.array(course) })),
  courses: z.array(course),
  roadmap: z.array(z.object({ phase: z.string(), duration: z.string(), goal: z.string(), tasks: z.array(z.string()), interviewFocus: z.array(z.string()) })),
});
export const r2iProjectSchema = z.object({
  name: z.string(), explanation: z.string(), architecture: z.string(), tradeoffs: z.string(), verificationGaps: z.array(z.string()),
  questions: z.array(z.object({ question: z.string(), answer: z.string(), explanation: z.string() })),
});
export type R2IPlan = z.infer<typeof r2iPlanSchema>;
export type R2IProject = z.infer<typeof r2iProjectSchema>;
export function normalizeProject(project: R2IProject) {
  const questions = project.questions.slice(0, 30);
  if (questions.length < 20) throw new Error("Project preparation was incomplete: fewer than 20 questions were returned. No automatic retry was made.");
  return { ...project, questions };
}