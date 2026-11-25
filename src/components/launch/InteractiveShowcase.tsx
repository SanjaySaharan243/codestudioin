import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Calendar,
  LayoutTemplate,
  MessageSquare,
  Paintbrush,
  PencilLine,
  Sparkles,
} from 'lucide-react';
import {
  DashboardPreviewScreen,
  ExamplesPreviewScreen,
  Glow,
  Mockup,
  MockupFrame,
  Section,
  TasksPreviewScreen,
} from './LaunchPrimitives';

const workflowTabs = [
  {
    id: 'sections',
    icon: Blocks,
    title: 'Choose your sections',
    description:
      'Pick from 100+ pre-designed blocks and sections tailored for SaaS, AI, and product launches.',
    preview: <ExamplesPreviewScreen />,
  },
  {
    id: 'content',
    icon: PencilLine,
    title: 'Add your content',
    description:
      'Swap headlines, metrics, and copy cleanly using strongly typed props or your headless CMS.',
    preview: <TasksPreviewScreen />,
  },
  {
    id: 'customize',
    icon: Paintbrush,
    title: 'Customize',
    description:
      'Dial in brand colors, light/dark surface tokens, and border radii in seconds via CSS variables.',
    preview: <DashboardPreviewScreen />,
  },
];

export function TabsSection() {
  const [activeId, setActiveId] = useState('sections');
  const current = workflowTabs.find((t) => t.id === activeId) || workflowTabs[0];

  return (
    <Section id="tabs">
      <div className="max-w-container mx-auto flex flex-col gap-10 sm:gap-14">
        <div className="flex flex-col gap-4">
          <h2 className="max-w-[680px] text-3xl leading-tight font-semibold text-balance sm:text-5xl sm:leading-tight">
            Make the right impression
          </h2>
          <p className="text-muted-foreground max-w-[640px] text-base font-medium text-balance sm:text-xl">
            Launch UI makes it easy to build an unforgettable website that resonates with
            design-centric audiences.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left Interactive Tab Triggers */}
          <div data-slot="tabs-list" className="flex flex-col gap-3 lg:col-span-5">
            {workflowTabs.map((tab) => {
              const isActive = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  data-slot="tabs-trigger"
                  onClick={() => setActiveId(tab.id)}
                  className={`flex flex-col gap-2 rounded-xl p-5 text-left transition-all duration-200 ${
                    isActive
                      ? 'glass-3 shadow-lg'
                      : 'hover:bg-muted/40 border border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex size-8 items-center justify-center rounded-lg ${
                        isActive ? 'bg-brand/15 text-brand' : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      <tab.icon className="size-4" />
                    </span>
                    <h3 className="text-base font-semibold">{tab.title}</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {tab.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Live Preview Frame */}
          <div data-slot="tabs-content" className="relative lg:col-span-7">
            <MockupFrame size="large" className="shadow-mockup">
              <Mockup className="w-full">{current.preview}</Mockup>
            </MockupFrame>
            <Glow variant="center" />
          </div>
        </div>
      </div>
    </Section>
  );
}

const slides = [
  {
    category: 'Blocks',
    title: 'Hero',
    description: '10 high-impact hero sections with 3D stacked layers, glows, and CTAs.',
    badge: '10 variants',
    icon: Sparkles,
  },
  {
    category: 'Blocks',
    title: 'Bento Grid',
    description: 'Asymmetric modular feature grids with 11 animated SVG & CSS illustrations.',
    badge: '12 illustrations',
    icon: Blocks,
  },
  {
    category: 'Blocks',
    title: 'Feature Spotlight',
    description: 'Full-width radar sweeps, rising horizons, and split product reveals.',
    badge: '6 variants',
    icon: LayoutTemplate,
  },
  {
    category: 'Blocks',
    title: 'Testimonials',
    description: 'Dual-row infinite marquees and single-column founder quote cards.',
    badge: '5 variants',
    icon: MessageSquare,
  },
  {
    category: 'Blocks',
    title: 'Pricing Matrix',
    description: 'Conversion-tuned multi-tier pricing cards with glowing pro highlights.',
    badge: '4 variants',
    icon: Sparkles,
  },
  {
    category: 'Website Templates',
    title: 'Saturn & Neptune',
    description: 'Complete multi-page SaaS and AI product marketing templates ready to ship.',
    badge: '4 templates',
    icon: LayoutTemplate,
  },
  {
    category: 'App Templates',
    title: 'Calendar & AI Chat App',
    description: 'Full application shells sharing the exact same glass & token primitives.',
    badge: '2 app shells',
    icon: Calendar,
  },
];

export function CarouselBlocksSection({
  onInspectBlock,
}: {
  onInspectBlock: (title: string, id: string) => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (dir: -1 | 1) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir * 360, behavior: 'smooth' });
  };

  return (
    <Section id="whats-inside" className="overflow-hidden">
      <div className="max-w-container mx-auto flex flex-col gap-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-4">
            <h2 className="text-3xl leading-tight font-semibold sm:text-5xl sm:leading-tight">
              What&apos;s inside?
            </h2>
            <p className="text-muted-foreground max-w-[600px] text-base font-medium text-balance sm:text-xl">
              Hundreds of components, blocks and templates, all created with React, Shadcn/ui and
              Tailwind that will help you make your product look special.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              data-slot="carousel-previous"
              onClick={() => scrollByAmount(-1)}
              aria-label="Previous slide"
              className="glass-4 hover:glass-5 inline-flex size-10 items-center justify-center rounded-full shadow-sm transition-colors"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              data-slot="carousel-next"
              onClick={() => scrollByAmount(1)}
              aria-label="Next slide"
              className="glass-4 hover:glass-5 inline-flex size-10 items-center justify-center rounded-full shadow-sm transition-colors"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Carousel */}
        <div
          ref={scrollRef}
          data-slot="carousel-content"
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {slides.map((slide) => (
            <div
              key={slide.title}
              data-slot="slide"
              onClick={() => onInspectBlock(slide.title, slide.title.toLowerCase().replace(/\s+/g, '-'))}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onInspectBlock(slide.title, slide.title.toLowerCase());
                }
              }}
              className="glass-1 hover:glass-2 group flex w-[300px] shrink-0 snap-start cursor-pointer flex-col justify-between gap-6 rounded-xl p-6 shadow-lg transition-all duration-300 sm:w-[340px]"
            >
              <div className="flex flex-col gap-3">
                <div className="text-muted-foreground flex items-center justify-between text-xs font-medium">
                  <span>{slide.category}</span>
                  <span className="text-brand font-mono">{slide.badge}</span>
                </div>
                <div className="bg-muted/30 border-border/50 dark:border-border/10 relative flex h-40 items-center justify-center overflow-hidden rounded-lg border">
                  <div className="glass-4 flex size-14 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:scale-110">
                    <slide.icon className="text-brand size-6" />
                  </div>
                  <Glow variant="bottom" className="-bottom-24 opacity-60" />
                </div>
              </div>

              <div className="flex items-end justify-between gap-3">
                <div className="flex flex-col gap-1.5">
                  <h3 data-slot="slide-title" className="text-lg font-semibold">
                    {slide.title}
                  </h3>
                  <p data-slot="slide-description" className="text-muted-foreground text-sm">
                    {slide.description}
                  </p>
                </div>
                <ArrowUpRight className="text-muted-foreground group-hover:text-foreground size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

const showcaseSites = [
  {
    name: 'Libra AI',
    category: 'AI Coding Agent',
    url: 'libra.dev',
    accent: 'from-brand/30 to-brand-foreground/5',
  },
  {
    name: 'Brine',
    category: 'Design System Studio',
    url: 'brine.design',
    accent: 'from-brand-foreground/25 to-brand/5',
  },
  {
    name: 'Persite',
    category: 'Developer Portfolio',
    url: 'persite.io',
    accent: 'from-brand/20 to-transparent',
  },
  {
    name: 'Smigli',
    category: 'SaaS Analytics',
    url: 'smigli.app',
    accent: 'from-brand-foreground/20 to-transparent',
  },
  {
    name: 'Gramsite',
    category: 'Creator Platform',
    url: 'gramsite.co',
    accent: 'from-brand/25 to-brand-foreground/10',
  },
];

export function GallerySection({
  onInspectBlock,
}: {
  onInspectBlock: (title: string, id: string) => void;
}) {
  return (
    <Section id="gallery" className="overflow-hidden">
      <div className="max-w-container mx-auto flex flex-col gap-10">
        <div className="flex flex-col gap-4">
          <h2 className="text-3xl leading-tight font-semibold sm:text-5xl sm:leading-tight">
            Recently built with Launch UI
          </h2>
          <p className="text-muted-foreground max-w-[600px] text-base font-medium sm:text-xl">
            Dozens of designers and developers have already shipped their flagship websites with
            Launch UI.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {showcaseSites.map((site, idx) => (
            <div
              key={site.name}
              data-slot="gallery-item"
              onClick={() => onInspectBlock(site.name, 'template-' + site.name.toLowerCase())}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onInspectBlock(site.name, 'template-' + site.name.toLowerCase());
                }
              }}
              className={`glass-1 hover:glass-2 group flex cursor-pointer flex-col overflow-hidden rounded-xl p-4 shadow-lg transition-all duration-300 ${
                idx === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div
                data-slot="gallery-item-visual"
                className={`border-border/60 dark:border-border/10 relative flex h-48 items-center justify-center overflow-hidden rounded-lg border bg-linear-to-br ${site.accent}`}
              >
                <div className="glass-4 w-[82%] rounded-lg p-3 shadow-xl transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-[1.02]">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex gap-1">
                      <span className="bg-foreground/20 size-1.5 rounded-full" />
                      <span className="bg-foreground/20 size-1.5 rounded-full" />
                    </div>
                    <span className="text-muted-foreground font-mono text-[10px]">{site.url}</span>
                  </div>
                  <div className="text-foreground text-sm font-semibold">{site.name}</div>
                  <div className="bg-brand/20 mt-2 h-2 w-2/3 rounded-full" />
                  <div className="bg-foreground/10 mt-1.5 h-2 w-1/2 rounded-full" />
                </div>
              </div>

              <div data-slot="gallery-item-content" className="flex items-center justify-between pt-4">
                <div>
                  <h3 data-slot="gallery-item-title" className="text-base font-semibold">
                    {site.name}
                  </h3>
                  <p data-slot="gallery-item-description" className="text-muted-foreground text-xs">
                    {site.category}
                  </p>
                </div>
                <ArrowUpRight className="text-muted-foreground group-hover:text-foreground size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function StatsSection() {
  const stats = [
    { prefix: 'trusted by', value: '12,000+', label: 'active students' },
    { prefix: 'over', value: '3000+', label: 'practice problems' },
    { prefix: 'access', value: '57', label: 'courses with Q&A' },
    { prefix: 'each with', value: '40–50', label: 'interview questions' },
  ];

  return (
    <Section>
      <div className="max-w-container mx-auto flex flex-col gap-10 md:flex-row md:items-center md:gap-16">
        <div className="flex flex-col gap-4 md:max-w-[440px]">
          <h2 className="text-3xl leading-tight font-semibold text-balance sm:text-5xl sm:leading-tight">
            A proven path to your first offer
          </h2>
          <p className="text-muted-foreground text-base font-medium sm:text-lg">
            Thousands of students already prepare with CodeStudio for placements and technical interviews.
          </p>
        </div>

        <div className="grid flex-1 grid-cols-2 gap-8 sm:gap-10">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col gap-1">
              <span className="text-muted-foreground text-xs font-medium">{s.prefix}</span>
              <span className="from-foreground to-foreground/65 bg-linear-to-br bg-clip-text font-mono text-4xl font-bold text-transparent tabular-nums sm:text-5xl">
                {s.value}
              </span>
              <span className="text-muted-foreground text-sm font-medium">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
