import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Atom, ChevronDown, Code2, Cpu, Database, Layers, Terminal } from 'lucide-react';
import { Glow, Section } from './LaunchPrimitives';


const techDepthStacks = [
  { name: 'React.js', status: 'Coming Soon', detail: 'Fiber, Reconciliation & Hooks', icon: Atom },
  { name: 'C++', status: 'Coming Soon', detail: 'Pointers, Memory & STL Internals', icon: Cpu },
  { name: 'Node.js', status: 'Coming Soon', detail: 'Event Loop, Streams & V8', icon: Terminal },
  { name: 'Python', status: 'Coming Soon', detail: 'CPython, GIL & Bytecode', icon: Code2 },
  { name: 'SQL', status: 'Coming Soon', detail: 'B-Tree Indexes & Query Plans', icon: Database },
  { name: 'System Design', status: 'Coming Soon', detail: 'LLD, HLD & Distributed Systems', icon: Layers },
];

const hiringCompanies = [
  'Amazon',
  'Microsoft',
  'Google',
  'Flipkart',
  'Paytm',
  'TCS',
  'Infosys',
  'Wipro',
  'Accenture',
  'Adobe',
  'Oracle',
  'Samsung',
  'Uber',
  'Atlassian',
  'Goldman Sachs',
  'DE Shaw',
  'Walmart',
  'Deloitte',
  'Zoho',
  'PhonePe',
  'Razorpay',
  'Swiggy',
  'Zomato',
];

export function LogosSection() {
  return (
    <Section id="techdepth-stacks" className="py-12 sm:py-20 md:py-24">
      <div className="max-w-container mx-auto flex flex-col items-center gap-12 text-center">
        {/* TechDepth Header */}
        <div className="flex flex-col items-center gap-4">
          <span className="border-brand/30 text-brand inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs font-semibold">
            TechDepth · Go Beyond The Syntax
          </span>
          <h2 className="text-3xl leading-tight font-semibold text-balance sm:text-4xl lg:text-5xl">
            Understand your stack. Inside out.
          </h2>
          <p className="text-muted-foreground max-w-[600px] text-sm font-medium sm:text-base">
            Go beyond syntax with deep engineering internals across React, C++, Node.js, Python,
            SQL, and System Design.
          </p>
        </div>

        {/* TechDepth Stack Grid */}
        <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {techDepthStacks.map((stack) => (
            <Link key={stack.name} to="/techdepth"
              className="glass-1 hover:glass-2 group flex flex-col items-start gap-2.5 rounded-xl p-4 text-left transition-all duration-200"
            >
              <div className="flex w-full items-center justify-between">
                <span className="bg-brand/10 text-brand flex size-8 items-center justify-center rounded-lg">
                  <stack.icon className="size-4" />
                </span>
                <span className="text-muted-foreground font-mono text-[10px]">Explore</span>
              </div>
              <div>
                <div className="text-sm font-semibold">{stack.name}</div>
                <div className="text-muted-foreground mt-0.5 text-[11px]">{stack.detail}</div>
              </div>
            </Link>
          ))}
        </div>

        {/* Hiring Network Infinite Marquee */}
        <div className="border-border/60 dark:border-border/10 w-full border-t pt-10">
          <p className="text-muted-foreground mb-5 text-xs font-semibold tracking-wider uppercase">
            Placement Network · Companies That Hire from Our Community
          </p>
          <div
            data-slot="marquee"
            className="fade-x group relative flex w-full overflow-hidden [--duration:34s] [--gap:2.5rem]"
          >
            {[0, 1].map((dup) => (
              <div
                key={dup}
                data-slot="marquee-item"
                aria-hidden={dup === 1}
                className="animate-marquee flex shrink-0 items-center justify-around gap-10 pr-10 group-hover:[animation-play-state:paused]"
              >
                {hiringCompanies.map((company) => (
                  <span
                    key={company}
                    className="text-muted-foreground/80 hover:text-brand text-base font-bold tracking-tight transition-colors whitespace-nowrap"
                  >
                    {company}
                  </span>
                ))}
              </div>
            ))}
          </div>
          <p className="text-muted-foreground mt-5 text-xs font-medium">
            Offers secured across 20+ leading technology companies · Trusted by 200+ Colleges ·
            Built for Tier 2/3 Students
          </p>
        </div>
      </div>
    </Section>
  );
}


const testimonialsRow1 = [
  {
    name: 'Karthik N.',
    org: 'COEP Pune',
    initials: 'KN',
    quote:
      'Perfect for campus placements. Aptitude and DSA together helped me prepare without switching between different resources.',
  },
  {
    name: 'Pooja Y.',
    org: 'Wipro Elite',
    initials: 'PY',
    quote:
      'The Core CS section was exactly what I needed for revision before my Wipro interview.',
  },
  {
    name: 'Rohan D.',
    org: 'Oracle',
    initials: 'RD',
    quote:
      'The SQL and DBMS material helped me focus on the database questions that came up in my interview.',
  },
];

const testimonialsRow2 = [
  {
    name: 'Divya M.',
    org: 'Walmart',
    initials: 'DM',
    quote:
      'The company-specific sheets gave me a clear two-week plan instead of a huge list of random problems.',
  },
  {
    name: 'Sahil M.',
    org: 'PEC Chandigarh',
    initials: 'SM',
    quote:
      'The topic order made placement preparation much easier to manage alongside college work.',
  },
  {
    name: 'Ishita B.',
    org: 'Deloitte',
    initials: 'IB',
    quote:
      'The combination of aptitude, coding and revision material helped me prepare for every round in one place.',
  },
];

export function TestimonialsSection() {
  const vaultHighlights = [
    { value: '87+', label: 'Structured courses' },
    { value: '3000+', label: 'Practice problems' },
    { value: '2,500+', label: 'Q&A across 57 courses' },
    { value: '12,000+', label: 'Active Students' },
  ];

  return (
    <Section id="testimonials" className="overflow-hidden">
      <div className="max-w-container mx-auto flex flex-col items-center gap-12 text-center">
        <div className="flex flex-col items-center gap-4 px-1">
          <span className="text-brand font-mono text-xs font-semibold tracking-wider uppercase">
            Trusted by placement-season students
          </span>
          <h2 className="max-w-[700px] text-3xl leading-tight font-semibold text-balance sm:text-5xl sm:leading-tight">
            Trusted by placement-season students
          </h2>
          <p className="text-muted-foreground max-w-[600px] text-base font-medium sm:text-lg">
            Here&apos;s what students get when they choose the CodeStudio Premium Vault.
          </p>
        </div>

        {/* 4 Vault Metric Callouts */}
        <div className="grid w-full max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
          {vaultHighlights.map((m) => (
            <div key={m.label} className="glass-2 flex flex-col gap-1 rounded-xl p-4">
              <span className="from-foreground to-brand bg-linear-to-br bg-clip-text font-mono text-2xl font-bold text-transparent tabular-nums sm:text-3xl">
                {m.value}
              </span>
              <span className="text-muted-foreground text-xs font-medium">{m.label}</span>
            </div>
          ))}
        </div>

        {/* Dual-Row Counter-Scrolling Student Testimonials Marquee */}
        <div className="fade-x flex w-full flex-col gap-5 overflow-hidden">
          {[testimonialsRow1, testimonialsRow2].map((row, rowIndex) => (
            <div
              key={rowIndex}
              data-slot="marquee"
              className="group flex overflow-hidden [--duration:30s] [--gap:1.25rem]"
            >
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup === 1}
                  className={`flex shrink-0 gap-5 pr-5 group-hover:[animation-play-state:paused] ${
                    rowIndex === 0 ? 'animate-marquee' : 'animate-marquee-reverse'
                  }`}
                >
                  {row.map((item) => (
                    <div
                      key={item.name + dup}
                      data-slot="social-proof-item"
                      className="glass-1 hover:glass-2 flex w-[320px] shrink-0 flex-col justify-between gap-4 rounded-xl p-5 text-left shadow-md transition-colors sm:w-[370px]"
                    >
                      <p className="text-foreground/90 text-sm leading-relaxed">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                      <div className="flex items-center gap-3">
                        <span className="bg-brand/15 text-brand flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-bold">
                          {item.initials}
                        </span>
                        <div className="flex flex-col">
                          <span className="text-sm font-semibold">{item.name}</span>
                          <span className="text-muted-foreground text-xs">{item.org}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

const faqs = [
  {
    q: 'What is included in CodeStudio Yearly (₹499) and Lifetime (₹999) plans?',
    a: 'Both plans unlock all 17+ Premium Vault courses, all Topmate courses, all 57 TechDepth technology paths, 300+ projects with code, 650+ company-wise LeetCode sheets, and unlimited access to all four AI tools (R2I AI, AI Mock Interview, AI Resume Review, and AI Tutor).',
  },
  {
    q: 'Do Free accounts stay free forever?',
    a: 'Yes. Free accounts remain ₹0 forever and include 3 R2I AI chats, 5 free programming courses (C, C++, Java, Python, HTML & Web), 8 cheatsheets, 300+ projects with code, and company preparation guides.',
  },
  {
    q: 'How does R2I AI (Resume to Interview Intelligence) work?',
    a: 'Upload or paste your resume to get an ATS score, keyword gap analysis, line-by-line rewrites, a personalised question bank built directly from your own projects, and role-specific technical + HR mock interviews.',
  },
  {
    q: 'Which companies are covered in Company-Wise Prep?',
    a: 'You get exact exam patterns, previous-year questions, and week-by-week roadmaps for 30+ top recruiters including TCS, Infosys, Wipro, Cognizant, Accenture, Capgemini, Google, Microsoft, and Flipkart — plus 650+ company-filtered coding sheets.',
  },
  {
    q: 'What is TechDepth and when do Coming Soon modules unlock?',
    a: 'TechDepth goes beyond basic syntax into internals across React.js, C++, Node.js, Python, SQL, and System Design. Unfinished TechDepth modules remain Coming Soon and unlock automatically for Yearly and Lifetime members as they ship.',
  },
  {
    q: 'Is CodeStudio built for Tier 2/3 college students?',
    a: 'Yes! Created by Sanjay Saharan, CodeStudio is specifically structured to help B.Tech & CS students from 200+ colleges prepare for both service-based (TCS, Infosys, Wipro, Accenture) and product/FAANG drives in one cohesive workspace.',
  },
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <Section id="faq">
      <div className="max-w-container mx-auto flex max-w-3xl flex-col items-center gap-10">
        <h2 className="text-center text-3xl leading-tight font-semibold sm:text-5xl sm:leading-tight">
          Questions and Answers
        </h2>

        <div data-slot="accordion" className="w-full divide-y divide-border/60 dark:divide-border/10">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} data-slot="accordion-item" className="py-1">
                <button
                  type="button"
                  data-slot="accordion-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="hover:text-brand flex w-full items-center justify-between gap-4 py-4 text-left text-base font-semibold transition-colors sm:text-lg"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`text-muted-foreground size-4 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'text-brand rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  data-slot="accordion-content"
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] pb-4 opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-muted-foreground text-sm leading-relaxed sm:text-base">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

export function CtaSection() {
  return (
    <Section className="relative overflow-hidden">
      <div className="max-w-container relative z-10 mx-auto flex flex-col items-center gap-6 text-center sm:gap-8">
        <span className="border-border/80 dark:border-border/20 inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs font-semibold text-brand">
          All-in-One Placement Preparation Platform
        </span>

        <h2 className="from-foreground to-foreground dark:to-muted-foreground max-w-[780px] bg-linear-to-r bg-clip-text text-3xl leading-tight font-semibold text-balance text-transparent sm:text-5xl sm:leading-tight lg:text-6xl">
          Start preparing with CodeStudio today
        </h2>

        <p className="text-muted-foreground max-w-[580px] text-base font-medium text-balance sm:text-xl">
          Join 12,000+ CS &amp; B.Tech students mastering DSA, Core CS, TechDepth, and AI Mock
          Interviews in one vault.
        </p>

        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <Link
            to="/roadmaps"
            className="from-primary/80 to-primary text-primary-foreground hover:opacity-90 inline-flex h-10 items-center justify-center rounded-md bg-linear-to-b px-5 text-sm font-semibold shadow-sm transition-opacity"
          >
            Get Started Free
          </Link>
          <Link
            to="/premium-vault"
            className="glass-4 hover:glass-5 inline-flex h-10 items-center justify-center rounded-md px-5 text-sm font-medium shadow-md transition-colors"
          >
            Explore Premium Vault
          </Link>
        </div>
      </div>

      <Glow variant="bottom" className="-bottom-24 opacity-80" />
    </Section>
  );
}
