import { Bot, FileSearch, Sparkles, Wand2 } from "lucide-react";
import type { OnboardingStep } from "@/components/ai/AIStudioExtras";

/** Shared 4-step onboarding path used by every AI studio page. */
export const AI_STUDIO_STEPS: OnboardingStep[] = [
  {
    id: "mock-interview",
    title: "Run a mock interview",
    description: "Voice + webcam DSA and HR rounds with an AI interviewer that adapts to your answers.",
    href: "/mock-interviews",
    cta: "Start interview",
    icon: Bot,
  },
  {
    id: "resume-review",
    title: "Score your resume",
    description: "Role-targeted ATS scoring, keyword gaps and rewritten bullet points in seconds.",
    href: "/resume-review",
    cta: "Analyze resume",
    icon: FileSearch,
  },
  {
    id: "ai-tools",
    title: "Work in the AI studio",
    description: "Both tools in one workspace so you can iterate between interview and resume feedback.",
    href: "/ai-tools",
    cta: "Open studio",
    icon: Sparkles,
  },
  {
    id: "resume-interview-kit",
    title: "Build your interview kit",
    description: "Personalised questions, talking points and project deep-dives generated from your resume.",
    href: "/resume-interview-kit",
    cta: "Generate kit",
    icon: Wand2,
  },
];

export const AI_STUDIO_TRUST_STATS = [
  { value: 12000, suffix: "+", label: "Students prepping" },
  { value: 48000, suffix: "+", label: "AI answers graded" },
  { value: 92, suffix: "%", label: "Avg. ATS score after fixes" },
  { value: 17, label: "Premium courses alongside" },
];

export const AI_STUDIO_UNLOCKS = [
  "Unlimited AI mock interview sessions — DSA, HR and mixed rounds",
  "Unlimited resume analyses with ATS score and keyword gaps",
  "Personalised interview kit generated from your own resume",
  "Instant structured feedback reports you can revisit anytime",
  "Voice and webcam practice mode for real interview pressure",
  "Individual tools ₹299/month each; all four included with ₹2,999 Lifetime",
];

export const AI_STUDIO_TESTIMONIALS = [
  {
    quote: "The mock interview caught how much I was rambling. Two weeks later I cleared my TCS Digital HR round.",
    name: "Ananya R.",
    detail: "B.Tech CSE, 2026",
  },
  {
    quote: "My resume went from 61 to 94 ATS after fixing the keyword gaps it flagged. Got 3 interview calls that month.",
    name: "Rohit K.",
    detail: "Placed — SDE-1",
  },
];
