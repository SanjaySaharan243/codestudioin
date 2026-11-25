import React from 'react';
import {
  Blocks,
  Code2,
  FastForward,
  Globe,
  MonitorSmartphone,
  Rocket,
  ScanFace,
  Settings2,
  Sparkles,
  SunMoon,
  Terminal,
  Zap,
} from 'lucide-react';
import { Glow, LaunchLogo, Section } from './LaunchPrimitives';

const featureItems = [
  {
    icon: ScanFace,
    title: 'Pattern-based DSA',
    description: 'Learn arrays to DP through placement patterns, not random problem lists.',
  },
  {
    icon: MonitorSmartphone,
    title: 'AI Mock Interviews',
    description: 'Practise voice interviews with follow-ups and a detailed feedback report.',
  },
  {
    icon: SunMoon,
    title: 'Resume Review',
    description: 'Get AI feedback on your resume tuned to your target role.',
  },
  {
    icon: FastForward,
    title: 'R2I AI',
    description: 'Turn your resume into project-specific interview questions.',
  },
  {
    icon: Rocket,
    title: 'TechDepth Courses',
    description: 'Deep technology courses with modules, Q&A and progress tracking.',
  },
  {
    icon: Blocks,
    title: 'Premium Vault',
    description: '57 courses with 40–50 interview Q&A each, unlocked yearly or lifetime.',
  },
  {
    icon: Globe,
    title: 'Company Prep',
    description: 'Company-wise questions and processes for top recruiters.',
  },
  {
    icon: Settings2,
    title: 'Daily Challenges',
    description: 'Fresh problems every day to keep your streak and skills sharp.',
  },
];

export function ItemsSection() {
  return (
    <Section>
      <div className="max-w-container mx-auto flex flex-col items-center gap-12 sm:gap-16">
        <h2 className="max-w-[560px] text-center text-3xl leading-tight font-semibold text-balance sm:text-5xl sm:leading-tight">
          Everything you need to get placed.
        </h2>

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 sm:gap-8 lg:grid-cols-4">
          {featureItems.map((item) => (
            <div key={item.title} data-slot="item" className="flex flex-col gap-3 p-2 sm:p-4">
              <div className="flex items-center gap-2.5">
                <span data-slot="item-icon" className="text-brand">
                  <item.icon className="size-5 stroke-[1.75]" />
                </span>
                <h3 data-slot="item-title" className="text-base font-semibold tracking-tight">
                  {item.title}
                </h3>
              </div>
              <p
                data-slot="item-description"
                className="text-muted-foreground max-w-[260px] text-sm leading-relaxed"
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function RadarSpotlightSection() {
  const angles = [0, 30, 60, 90, 120, 150];
  const rings = [100, 80, 60, 40];

  return (
    <Section id="spotlights" className="overflow-hidden pb-0 sm:pb-0 md:pb-0">
      <div className="max-w-container mx-auto flex flex-col items-center gap-12 pt-4 text-center">
        <div className="relative z-10 flex flex-col items-center gap-6">
          <h2 className="from-foreground to-foreground dark:to-muted-foreground inline-block max-w-[820px] bg-linear-to-r bg-clip-text text-3xl leading-tight font-semibold text-balance text-transparent drop-shadow-2xl sm:text-5xl sm:leading-tight lg:text-6xl lg:leading-tight">
            Your complete placement toolkit
          </h2>
          <p className="text-muted-foreground max-w-[680px] text-base font-medium text-balance sm:text-xl">
            Courses, DSA, AI interviews and company prep in one place — built to take you from first line of code to your first offer.
          </p>
        </div>

        {/* Massive Half-Circle Radar Illustration */}
        <div
          data-slot="radar-illustration"
          className="group relative mt-4 aspect-2/1 w-full max-w-[960px] overflow-hidden"
        >
          <div className="relative h-full w-full overflow-hidden">
            <div className="relative -top-[1px] aspect-square w-full p-6 sm:p-12">
              {angles.map((deg) => (
                <div
                  key={deg}
                  className="bg-brand-foreground/20 absolute top-1/2 left-0 h-[1px] w-full"
                  style={{ transform: `rotate(${deg}deg)` }}
                />
              ))}

              {rings.map((pct, i) => (
                <div
                  key={pct}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                  style={{
                    width: `${pct}%`,
                    height: `${pct}%`,
                    borderColor: `color-mix(in oklab, var(--brand) ${35 + i * 15}%, transparent)`,
                    boxShadow: `inset 0px 0px 96px color-mix(in oklab, var(--brand-foreground) ${
                      18 + i * 10
                    }%, transparent)`,
                  }}
                />
              ))}

              {/* Sweeping Radar Beam */}
              <div
                className="animate-spin-slow pointer-events-none absolute inset-0 rounded-full opacity-55"
                style={{
                  background:
                    'conic-gradient(from 180deg, color-mix(in oklab, var(--brand) 38%, transparent) 0deg, transparent 52deg, transparent 360deg)',
                }}
              />

              {/* Floating Orbital Tech Icons along Upper Semicircle */}
              <div className="glass-5 animate-hover absolute top-[26%] left-[18%] flex size-11 items-center justify-center rounded-xl shadow-lg sm:size-14">
                <Code2 className="text-brand size-5 sm:size-6" />
              </div>
              <div className="glass-5 animate-hover-reverse absolute top-[14%] left-[48%] flex size-11 -translate-x-1/2 items-center justify-center rounded-xl shadow-lg sm:size-14">
                <LaunchLogo className="text-brand size-5 sm:size-6" />
              </div>
              <div className="glass-5 animate-hover absolute top-[28%] right-[16%] flex size-11 items-center justify-center rounded-xl shadow-lg sm:size-14">
                <Terminal className="text-brand size-5 sm:size-6" />
              </div>
              <div className="glass-5 animate-hover-reverse absolute top-[41%] left-[32%] hidden size-11 items-center justify-center rounded-xl shadow-lg sm:flex">
                <Zap className="text-brand size-5" />
              </div>
              <div className="glass-5 animate-hover absolute top-[41%] right-[30%] hidden size-11 items-center justify-center rounded-xl shadow-lg sm:flex">
                <Sparkles className="text-brand size-5" />
              </div>
            </div>
          </div>

          <Glow variant="bottom" className="-bottom-16" />
        </div>
      </div>
    </Section>
  );
}

export function RisingHorizonSection() {
  return (
    <Section className="overflow-hidden pb-0 sm:pb-0 md:pb-0">
      <div className="max-w-container mx-auto flex flex-col items-center gap-10 text-center">
        <div className="relative z-10 flex flex-col items-center gap-6">
          <h2 className="from-foreground to-foreground dark:to-muted-foreground inline-block max-w-[920px] bg-linear-to-r bg-clip-text text-3xl leading-tight font-semibold text-balance text-transparent drop-shadow-2xl sm:text-5xl sm:leading-tight lg:text-6xl lg:leading-tight">
            You can change anything. But you don&apos;t have to.
          </h2>
          <p className="text-muted-foreground max-w-[660px] text-base font-medium text-balance sm:text-xl">
            Get full control of the code of your website. Change it or just use the defaults.
            Customize it in seconds with CSS variables.
          </p>
        </div>

        {/* Rising Large Glowing Planet Horizon */}
        <div
          data-slot="rising-large-illustration"
          className="group relative mt-4 w-full max-w-[1140px] pt-[36%] sm:pt-[28%]"
        >
          <div className="border-brand bg-background/50 absolute top-0 left-0 z-10 w-full overflow-hidden rounded-[100%] border-4 pt-[100%] shadow-[0px_0px_12px_var(--brand),_0px_0px_64px_var(--brand-foreground),0px_0px_12px_var(--brand)_inset]">
            <div
              className="bg-brand-foreground/50 absolute top-0 left-0 h-full w-full rounded-[100%]"
              style={{
                maskImage: 'radial-gradient(140% 95%, transparent 0%, transparent 35%, black 55%)',
                WebkitMaskImage:
                  'radial-gradient(140% 95%, transparent 0%, transparent 35%, black 55%)',
              }}
            />
            <div
              className="bg-brand/50 absolute top-0 left-0 h-full w-full translate-y-[-1rem] rounded-[100%] opacity-80 transition-all duration-1000 ease-in-out group-hover:translate-y-0 group-hover:opacity-100"
              style={{
                maskImage: 'radial-gradient(140% 110%, transparent 0%, transparent 35%, black 55%)',
                WebkitMaskImage:
                  'radial-gradient(140% 110%, transparent 0%, transparent 35%, black 55%)',
              }}
            />
            <div
              className="bg-brand absolute top-0 left-0 h-full w-full translate-y-[-1rem] rounded-[100%] opacity-80 transition-all duration-1000 ease-in-out group-hover:translate-y-0 group-hover:opacity-100 dark:bg-white"
              style={{
                maskImage: 'radial-gradient(140% 120%, transparent 0%, transparent 38%, black 43%)',
                WebkitMaskImage:
                  'radial-gradient(140% 120%, transparent 0%, transparent 38%, black 43%)',
              }}
            />
          </div>
          <Glow variant="center" />
        </div>
      </div>
    </Section>
  );
}
