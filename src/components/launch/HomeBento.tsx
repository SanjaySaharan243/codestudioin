import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Section } from "./LaunchPrimitives";
import {
  CarouselIllustration, ChatIllustration, CodeEditorIllustration, GlobeIllustration,
  InfrastructureIllustration, MockupMobileIllustration, MockupResponsiveBottomIllustration,
  PipelineIllustration, RadarSmallIllustration, RippleIllustration, TilesIllustration,
} from "./BentoIllustrations";

type Card = { to: string; title: string; description: string; span: string; visual: ReactNode };

const cards: Card[] = [
  { to: "/roadmaps", title: "Learn anywhere", description: "Track problems solved, courses and mock interviews from any device.", span: "md:col-span-5 lg:col-span-4", visual: <MockupMobileIllustration /> },
  { to: "/techdepth", title: "TechDepth courses", description: "React, Node, C and more — deep modules with Q&A in a focused workspace.", span: "md:col-span-7 lg:col-span-4", visual: <TilesIllustration /> },
  { to: "/dsa-practice", title: "Real code, real practice", description: "3000+ practice problems with patterns, hints and clean solutions.", span: "md:col-span-6 lg:col-span-4", visual: <CodeEditorIllustration /> },
  { to: "/roadmaps", title: "Learn → Practice → Get placed", description: "Structured 3-month, 6-month and 1-year placement roadmaps.", span: "md:col-span-6 lg:col-span-5", visual: <PipelineIllustration /> },
  { to: "/premium-vault", title: "Premium Vault", description: "57 courses with 40–50 interview Q&A each — one plan unlocks everything.", span: "md:col-span-12 lg:col-span-7", visual: <InfrastructureIllustration /> },
  { to: "/mock-interviews/", title: "AI Mock Interviews", description: "Voice interviews with follow-ups and a detailed scorecard.", span: "md:col-span-6 lg:col-span-4", visual: <RadarSmallIllustration /> },
  { to: "/company-problems/", title: "Company prep", description: "Company-wise questions and hiring processes for top recruiters.", span: "md:col-span-6 lg:col-span-4", visual: <GlobeIllustration /> },
  { to: "/r2i-ai", title: "R2I AI", description: "Upload your resume and get interview questions on your own projects.", span: "md:col-span-6 lg:col-span-4", visual: <ChatIllustration /> },
  { to: "/courses/c", title: "Free programming courses", description: "C, C++, Java and Python — free, structured and beginner friendly.", span: "md:col-span-6 lg:col-span-7", visual: <MockupResponsiveBottomIllustration /> },
  { to: "/premium-vault", title: "Everything in one plan", description: "₹499/year or ₹999 lifetime — all courses and AI tools included.", span: "lg:col-span-5", visual: <div className="flex flex-col gap-2"><RippleIllustration /><CarouselIllustration /></div> },
];

export function HomeBento() {
  return (
    <Section id="bento">
      <div className="max-w-container mx-auto flex flex-col gap-10 sm:gap-16">
        <div className="flex flex-col items-start gap-4">
          <h2 className="max-w-[680px] text-3xl leading-tight font-semibold text-balance sm:text-5xl sm:leading-tight">
            It&apos;s all about getting placed
          </h2>
          <p className="text-muted-foreground max-w-[640px] text-base font-medium text-balance sm:text-xl">
            Everything a placement aspirant needs — courses, practice, AI interviews and company prep — in one premium platform.
          </p>
        </div>
        <div className="grid grid-cols-12 gap-4">
          {cards.map((c) => (
            <Link key={c.title} to={c.to} className={`glass-1 hover:glass-2 group text-card-foreground relative col-span-12 flex flex-col justify-between gap-4 overflow-hidden rounded-xl p-6 shadow-xl transition-all duration-300 hover:-translate-y-0.5 ${c.span}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-semibold tracking-tight">{c.title}</h3>
                  <p className="text-muted-foreground max-w-[460px] text-sm text-balance">{c.description}</p>
                </div>
                <span className="border-border/50 text-muted-foreground group-hover:text-foreground inline-flex size-8 shrink-0 items-center justify-center rounded-full border transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="size-4" />
                </span>
              </div>
              <div className="flex grow items-end justify-center">{c.visual}</div>
            </Link>
          ))}
        </div>
      </div>
    </Section>
  );
}
