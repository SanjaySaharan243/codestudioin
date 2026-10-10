import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { techDepthCategories } from "@/data/techDepthCatalog";

export type R2IPlan = {
  candidateSummary: string;
  targetRole: string;
  techStack: { name: string; category: string; level: string }[];
  roadmap: { phase: string; duration: string; goal: string; tasks: string[]; interviewFocus: string[] }[];
  courses: { technology: string; reason: string; priority: string }[];
  interviewQuestions: string[];
};

const allTech = techDepthCategories.flatMap(c => c.technologies);

const schema = {
  type: "OBJECT",
  properties: {
    candidateSummary: { type: "STRING" },
    targetRole: { type: "STRING" },
    techStack: { type: "ARRAY", items: { type: "OBJECT", properties: { name: { type: "STRING" }, category: { type: "STRING" }, level: { type: "STRING" } }, required: ["name", "category", "level"] } },
    roadmap: { type: "ARRAY", items: { type: "OBJECT", properties: { phase: { type: "STRING" }, duration: { type: "STRING" }, goal: { type: "STRING" }, tasks: { type: "ARRAY", items: { type: "STRING" } }, interviewFocus: { type: "ARRAY", items: { type: "STRING" } } }, required: ["phase", "duration", "goal", "tasks", "interviewFocus"] } },
    courses: { type: "ARRAY", items: { type: "OBJECT", properties: { technology: { type: "STRING" }, reason: { type: "STRING" }, priority: { type: "STRING" } }, required: ["technology", "reason", "priority"] } },
    interviewQuestions: { type: "ARRAY", items: { type: "STRING" } },
  },
  required: ["candidateSummary", "targetRole", "techStack", "roadmap", "courses", "interviewQuestions"],
};

export const generateR2IPlan = createServerFn({ method: "POST" })
  .inputValidator(z.object({ goal: z.string().max(2000), resume: z.string().max(30000) }))
  .handler(async ({ data }): Promise<{ plan?: R2IPlan; error?: string }> => {
    const key = process.env.GEMINI_API_KEY;
    if (!key) return { error: "R2I AI is not configured yet." };
    if (!data.goal.trim() && !data.resume.trim()) return { error: "Add a goal or upload your resume." };
    const prompt = `You are R2I AI, a placement mentor for Indian engineering students.
Analyse the resume and goal. Extract the candidate's real tech stack ONLY from the resume (languages, frameworks, databases, tools, cloud, concepts) with level Beginner/Intermediate/Advanced inferred from projects/experience.
Build a structured 4-6 phase preparation roadmap (with duration, goal, concrete tasks, interview focus) tailored to their stack and target role.
Recommend 4-8 TechDepth courses. "technology" MUST be copied exactly from this list: ${allTech.join(" | ")}. Priority is High/Medium/Low. Prefer deepening technologies they already use, then filling gaps for the role.
Give 8 interview questions their resume would trigger (deep stack + project questions).
Never invent the candidate's name or facts not in the resume.

GOAL: ${data.goal || "Get placement-ready for a software engineering role"}
RESUME:
${data.resume || "(not provided — infer from goal only, leave techStack empty)"}`;
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${key}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json", responseSchema: schema } }),
    });
    if (!res.ok) {
      console.error("Gemini error", res.status, await res.text());
      return { error: res.status === 429 ? "R2I AI is busy. Please try again in a minute." : "R2I AI could not create your plan right now." };
    }
    const json = await res.json() as { candidates?: { content?: { parts?: { text?: string }[] } }[] };
    const text = json.candidates?.[0]?.content?.parts?.map(p => p.text ?? "").join("") ?? "";
    try {
      const plan = JSON.parse(text) as R2IPlan;
      const lower = new Map(allTech.map(t => [t.toLowerCase(), t]));
      plan.courses = (plan.courses ?? []).map(c => ({ ...c, technology: lower.get(c.technology.toLowerCase()) ?? "" })).filter(c => c.technology);
      return { plan };
    } catch {
      return { error: "R2I AI returned an unreadable plan. Please try again." };
    }
  });
