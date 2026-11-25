import React, { useState } from 'react';
import {
  Boxes,
  Check,
  Code2,
  Copy,
  Cpu,
  Database,
  Globe,
  Layers,
  Moon,
  Palette,
  ScanFace,
  ShieldCheck,
  Sparkles,
  Smartphone,
  Zap,
} from 'lucide-react';
import {
  Beam,
  DashboardPreviewScreen,
  Glow,
  LaunchLogo,
  MobilePreviewScreen,
  Mockup,
  MockupFrame,
} from './LaunchPrimitives';

export function MockupMobileIllustration() {
  return (
    <div
      data-slot="mockup-mobile-illustration"
      className="relative flex h-[320px] w-full items-start justify-center overflow-hidden pt-4"
    >
      <div className="bg-border/50 dark:bg-border/10 relative z-10 flex translate-y-2 rounded-[56px] p-2 transition-all duration-1000 ease-in-out group-hover:-translate-y-6">
        <Mockup type="mobile">
          <MobilePreviewScreen />
        </Mockup>
      </div>
      <Glow
        variant="bottom"
        className="translate-y-20 scale-x-[1.2] opacity-70 transition-all duration-1000 group-hover:translate-y-8 group-hover:opacity-100"
      />
    </div>
  );
}

export function TilesIllustration() {
  return (
    <div className="flex min-h-[260px] w-full items-center justify-center overflow-hidden p-4 lg:px-8">
      <div
        data-slot="tiles-illustration"
        className="relative grid h-[290px] w-[480px] -rotate-6 skew-y-3 grid-flow-col grid-cols-5 grid-rows-6 gap-4 transition-transform duration-1000 ease-in-out group-hover:-rotate-3 group-hover:skew-y-1"
      >
        <div className="row-span-2 row-start-2" />
        <div className="fade-left-lg bg-border/40 dark:bg-background/40 z-1 row-span-2 rounded-xl transition-all duration-1000 ease-in-out" />
        <div className="fade-top-lg bg-border/40 dark:bg-background/40 z-1 row-span-2 rounded-xl transition-all duration-1000 ease-in-out" />

        {/* Glowing Tailwind Tile */}
        <div className="glass-4 outline-border/30 dark:outline-background/30 relative z-10 row-span-2 flex items-center justify-center rounded-xl outline-4 transition-all duration-1000 ease-in-out group-hover:scale-105">
          <Beam tone="brand-foreground">
            <div className="text-light relative z-10 opacity-85">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12z" />
              </svg>
            </div>
          </Beam>
        </div>

        <div className="fade-bottom-lg bg-border/40 dark:bg-background/40 z-1 row-span-2 rounded-xl transition-all duration-1000 ease-in-out" />

        {/* Glowing React Tile */}
        <div className="glass-4 outline-border/30 dark:outline-background/30 relative z-10 row-span-2 row-start-2 flex items-center justify-center rounded-xl outline-4 transition-all duration-1000 ease-in-out group-hover:scale-90">
          <Beam tone="brand">
            <div className="text-light relative z-10 opacity-85">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
                <ellipse cx="12" cy="12" rx="10" ry="4" />
                <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
                <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
              </svg>
            </div>
          </Beam>
        </div>

        {/* Center Launch UI Emblem Tile */}
        <div className="glass-4 outline-border/30 dark:outline-background/30 relative z-10 row-span-2 row-start-4 flex items-center justify-center rounded-xl outline-4 transition-all duration-1000 ease-in-out group-hover:scale-110">
          <Beam tone="brand">
            <LaunchLogo className="text-brand relative z-10 size-6" />
          </Beam>
        </div>

        <div className="fade-top-lg bg-border/40 dark:bg-background/40 z-1 row-span-2 rounded-xl" />

        {/* Glowing Shadcn Tile */}
        <div className="glass-4 outline-border/30 dark:outline-background/30 relative z-10 row-span-2 row-start-3 flex items-center justify-center rounded-xl outline-4 transition-all duration-1000 ease-in-out group-hover:scale-105">
          <Beam tone="brand-foreground">
            <Code2 className="text-light relative z-10 size-5 opacity-85" />
          </Beam>
        </div>

        <div className="fade-right-lg bg-border/40 dark:bg-background/40 z-1 row-span-2 row-start-2 rounded-xl" />

        {/* Glowing Figma Tile */}
        <div className="glass-4 outline-border/30 dark:outline-background/30 relative z-10 row-span-2 row-start-4 flex items-center justify-center rounded-xl outline-4 transition-all duration-1000 ease-in-out group-hover:scale-95">
          <Beam tone="brand">
            <Layers className="text-light relative z-10 size-5 opacity-85" />
          </Beam>
        </div>
      </div>
    </div>
  );
}

const codeTabs = [
  {
    id: 'react',
    label: 'two-sum.cpp',
    lines: [
      { n: 1, text: 'import { Glow } from "@/components/ui/glow";', tone: 'muted' },
      { n: 2, text: 'import { MockupFrame } from "@/components/ui/mockup";', tone: 'muted' },
      { n: 3, text: '', tone: 'plain' },
      { n: 4, text: 'export function HeroSection() {', tone: 'brand' },
      { n: 5, text: '  return (', tone: 'plain' },
      { n: 6, text: '    <section className="relative overflow-hidden">', tone: 'plain' },
      { n: 7, text: '      <h1 className="text-6xl font-semibold">', tone: 'accent' },
      { n: 8, text: '        Two Sum — hash map in O(n)', tone: 'plain' },
      { n: 9, text: '      </h1>', tone: 'accent' },
      { n: 10, text: '      <MockupFrame className="rotate-[-24deg] skew-y-12">', tone: 'brand' },
      { n: 11, text: '        <DashboardPreview />', tone: 'plain' },
      { n: 12, text: '      </MockupFrame>', tone: 'brand' },
      { n: 13, text: '      <Glow variant="center" />', tone: 'accent' },
      { n: 14, text: '    </section>', tone: 'plain' },
      { n: 15, text: '  );', tone: 'plain' },
      { n: 16, text: '}', tone: 'brand' },
    ],
  },
  {
    id: 'css',
    label: 'notes.md',
    lines: [
      { n: 1, text: ':root {', tone: 'brand' },
      { n: 2, text: '  --brand: #e9680c;', tone: 'accent' },
      { n: 3, text: '  --brand-foreground: #fb923c;', tone: 'accent' },
      { n: 4, text: '  --radius: 0.5rem;', tone: 'plain' },
      { n: 5, text: '}', tone: 'brand' },
      { n: 6, text: '', tone: 'plain' },
      { n: 7, text: '.dark {', tone: 'brand' },
      { n: 8, text: '  --brand: #fdba72;', tone: 'accent' },
      { n: 9, text: '  --background: #09090b;', tone: 'plain' },
      { n: 10, text: '}', tone: 'brand' },
    ],
  },
];

export function CodeEditorIllustration() {
  const [activeTab, setActiveTab] = useState<'react' | 'css'>('react');
  const [copied, setCopied] = useState(false);

  const current = codeTabs.find((t) => t.id === activeTab) || codeTabs[0];

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(current.lines.map((l) => l.text).join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div data-slot="code-editor-illustration" className="relative h-[300px] w-full overflow-hidden">
      <div className="border-border/90 bg-muted/60 dark:border-border/10 dark:border-t-border/20 dark:bg-accent/30 relative flex h-full flex-col rounded-[12px] border transition-transform duration-700 ease-out group-hover:-translate-y-1">
        {/* Window Top Chrome */}
        <div className="border-border/60 dark:border-border/10 flex items-center justify-between border-b px-3 py-2">
          <div className="flex items-center gap-3">
            <div className="hidden gap-1.5 sm:flex">
              <div className="bg-foreground/15 size-2.5 rounded-full" />
              <div className="bg-foreground/15 size-2.5 rounded-full" />
              <div className="bg-foreground/15 size-2.5 rounded-full" />
            </div>
            <div className="flex gap-1">
              {codeTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveTab(tab.id as 'react' | 'css');
                  }}
                  className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    activeTab === tab.id
                      ? 'bg-card text-foreground shadow-xs font-medium'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy snippet"
            className="text-muted-foreground hover:text-foreground hover:bg-muted inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] transition-colors"
          >
            {copied ? <Check className="text-brand size-3" /> : <Copy className="size-3" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        {/* Code Content */}
        <div className="fade-bottom overflow-hidden p-4 font-mono text-[11.5px] leading-5">
          {current.lines.map((line) => (
            <div key={line.n} className="flex gap-4 whitespace-pre">
              <span className="text-muted-foreground/50 w-4 text-right select-none tabular-nums">
                {line.n}
              </span>
              <span
                className={
                  line.tone === 'brand'
                    ? 'text-brand font-medium'
                    : line.tone === 'accent'
                      ? 'text-brand-foreground'
                      : line.tone === 'muted'
                        ? 'text-muted-foreground'
                        : 'text-foreground/90'
                }
              >
                {line.text || ' '}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PipelineIllustration() {
  const nodes = [
    { icon: Boxes, label: 'Learn', delay: '0s' },
    { icon: Database, label: 'Practice', delay: '0.6s' },
    { icon: Layers, label: 'Get placed', delay: '1.2s' },
  ];

  return (
    <div
      data-slot="pipeline-illustration"
      className="relative flex min-h-[240px] w-full flex-col justify-center gap-6 p-4 text-xs"
    >
      <div className="relative flex items-center justify-between gap-2 px-2">
        {/* Horizontal Connecting Beam Track */}
        <div className="bg-border/60 dark:bg-border/15 absolute top-1/2 right-12 left-12 h-[1px] -translate-y-1/2 overflow-hidden">
          <div className="animate-impulse bg-brand relative h-full w-16 rounded-full shadow-[0_0_12px_var(--brand)]" />
        </div>

        {nodes.map((node, idx) => (
          <div key={node.label} className="relative z-10 flex flex-col items-center gap-2">
            <div className="border-border dark:border-border/10 flex items-center justify-center rounded-full border p-1.5">
              <div className="border-border dark:border-border/15 flex items-center justify-center rounded-full border p-1.5">
                <div
                  className="glass-4 relative z-10 flex size-12 items-center justify-center rounded-full shadow-md backdrop-blur-lg transition-all duration-700 ease-in-out group-hover:scale-95 sm:size-14"
                  style={{ transitionDelay: `${idx * 75}ms` }}
                >
                  <node.icon className="text-brand size-5 stroke-[1.75]" />
                </div>
              </div>
            </div>
            <span className="text-muted-foreground font-mono text-[10px]">{node.label}</span>
          </div>
        ))}
      </div>

      {/* Secondary Impulse Line */}
      <div className="border-border/50 dark:border-border/10 bg-muted/20 relative flex items-center justify-between overflow-hidden rounded-lg border px-3 py-2">
        <span className="text-muted-foreground font-mono text-[10px]">Courses / DSA / Mock</span>
        <div className="bg-border/50 relative mx-3 h-[2px] flex-1 overflow-hidden rounded-full">
          <div
            className="animate-impulse bg-brand-foreground relative h-full w-12 rounded-full"
            style={{ animationDelay: '1.1s' }}
          />
        </div>
        <span className="text-brand font-mono text-[10px] font-semibold">Offer Ready</span>
      </div>
    </div>
  );
}

export function InfrastructureIllustration() {
  const matrixOpacities = [0.75, 0.42, 0.35, 0.85, 0.68, 0.55, 0.4, 0.9, 0.6, 0.3, 0.8, 0.5];

  return (
    <div
      data-slot="infrastructure-illustration"
      className="relative flex min-h-[280px] w-full items-end justify-center overflow-hidden pt-4"
    >
      <div className="border-border dark:border-border/10 bg-card/40 relative flex w-full max-w-[540px] flex-col overflow-hidden rounded-2xl border p-3.5 transition-transform duration-700 group-hover:-translate-y-1">
        <div className="grid grid-cols-3 gap-3">
          {/* Card 1: AI-Powered Matrix */}
          <div className="glass-3 flex flex-col justify-between gap-4 rounded-xl p-4">
            <div className="flex items-center gap-2">
              <div className="bg-brand ring-brand/20 size-2 animate-pulse rounded-full ring-4" />
              <span className="text-muted-foreground font-mono text-[10px] font-medium tracking-wider uppercase">
                runtime stack
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {matrixOpacities.map((op, i) => (
                <div
                  key={i}
                  className="border-border/50 bg-brand/35 animate-wave size-3 rounded-sm border"
                  style={{ opacity: op, animationDelay: `${i * 150}ms` }}
                />
              ))}
            </div>
          </div>

          {/* Card 2: ACTIVE STUDENTS Counter */}
          <div className="glass-4 relative flex flex-col items-center justify-center gap-1 overflow-hidden rounded-xl p-4">
            <div className="from-foreground to-foreground/60 dark:to-muted-foreground bg-linear-to-br bg-clip-text font-mono text-2xl font-bold text-transparent tabular-nums">
              12,000+
            </div>
            <div className="text-muted-foreground text-[10px] tracking-wider uppercase">
              ACTIVE STUDENTS
            </div>
            <Glow variant="bottom" className="-bottom-[120px]" />
          </div>

          {/* Card 3: Core Latency */}
          <div className="glass-3 flex flex-col justify-between gap-3 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <Cpu className="text-brand size-4" />
              <span className="text-brand font-mono text-[10px] font-semibold">99.98%</span>
            </div>
            <div className="flex items-end gap-1 h-9">
              {[40, 75, 55, 90, 65, 95, 80, 100].map((h, i) => (
                <div
                  key={i}
                  className="bg-brand/60 flex-1 rounded-t-xs transition-all duration-500 group-hover:bg-brand"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function RadarSmallIllustration() {
  const angles = [0, 30, 60, 90, 120, 150];
  const rings = [100, 80, 60, 40];

  return (
    <div
      data-slot="radar-small-illustration"
      className="relative flex h-[260px] w-full items-center justify-center overflow-hidden p-4"
    >
      <div className="relative aspect-square h-[240px] w-[240px]">
        {/* Radial Spokes */}
        {angles.map((deg) => (
          <div
            key={deg}
            className="bg-brand-foreground/15 absolute top-1/2 left-0 h-[1px] w-full"
            style={{ transform: `rotate(${deg}deg)` }}
          />
        ))}

        {/* Concentric Rings */}
        {rings.map((size, i) => (
          <div
            key={size}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-transform duration-700 group-hover:scale-105"
            style={{
              width: `${size}%`,
              height: `${size}%`,
              borderColor: `color-mix(in oklab, var(--brand) ${35 + i * 14}%, transparent)`,
              boxShadow: `inset 0px 0px 42px color-mix(in oklab, var(--brand-foreground) ${
                15 + i * 8
              }%, transparent)`,
            }}
          />
        ))}

        {/* Rotating Radar Beam */}
        <div
          className="animate-spin-slow pointer-events-none absolute inset-0 rounded-full opacity-55"
          style={{
            background:
              'conic-gradient(from 0deg, color-mix(in oklab, var(--brand) 38%, transparent) 0deg, transparent 58deg, transparent 360deg)',
          }}
        />

        {/* Orbiting Floating Badges */}
        <div className="glass-5 animate-hover absolute top-5 left-7 flex size-9 items-center justify-center rounded-full shadow-lg">
          <Zap className="text-brand size-4" />
        </div>
        <div className="glass-5 animate-hover-reverse absolute right-6 bottom-8 flex size-9 items-center justify-center rounded-full shadow-lg">
          <ShieldCheck className="text-brand size-4" />
        </div>

        {/* Center Core */}
        <div className="glass-5 absolute top-1/2 left-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full shadow-xl">
          <LaunchLogo className="text-brand size-5" />
        </div>
      </div>
    </div>
  );
}

export function GlobeIllustration() {
  return (
    <div
      data-slot="globe-illustration"
      className="relative flex h-[280px] w-full items-center justify-center overflow-hidden"
    >
      <div className="relative size-[270px]">
        <svg viewBox="0 0 300 300" className="size-full overflow-visible">
          <defs>
            <radialGradient id="globeGrad" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.22" />
              <stop offset="70%" stopColor="var(--brand-foreground)" stopOpacity="0.06" />
              <stop offset="100%" stopColor="var(--background)" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle
            cx="150"
            cy="150"
            r="116"
            fill="url(#globeGrad)"
            stroke="var(--brand)"
            strokeOpacity="0.25"
            strokeWidth="1"
          />

          {/* Latitude & Longitude Grid */}
          {[36, 70, 100].map((ry) => (
            <ellipse
              key={ry}
              cx="150"
              cy="150"
              rx="116"
              ry={ry}
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.1"
            />
          ))}
          {[38, 76, 108].map((rx) => (
            <ellipse
              key={rx}
              cx="150"
              cy="150"
              rx={rx}
              ry="116"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.1"
            />
          ))}

          {/* Animated Orbital Connection Arcs */}
          <path
            d="M 65 165 Q 150 60 235 135"
            fill="none"
            stroke="var(--brand)"
            strokeWidth="2"
            strokeDasharray="60 200"
            className="animate-orbit"
          />
          <path
            d="M 85 105 Q 160 220 245 170"
            fill="none"
            stroke="var(--brand-foreground)"
            strokeWidth="2"
            strokeDasharray="60 200"
            className="animate-orbit"
            style={{ animationDelay: '2.2s' }}
          />

          {/* Pulsing Global Nodes */}
          {[
            { cx: 88, cy: 122, label: 'EN' },
            { cx: 158, cy: 96, label: 'DE' },
            { cx: 224, cy: 145, label: 'JP' },
            { cx: 140, cy: 192, label: 'BR' },
          ].map((pt) => (
            <g key={pt.label}>
              <circle cx={pt.cx} cy={pt.cy} r="10" fill="var(--brand)" fillOpacity="0.15" />
              <circle cx={pt.cx} cy={pt.cy} r="3.5" fill="var(--brand)" />
            </g>
          ))}
        </svg>

        <div className="glass-4 absolute right-3 bottom-4 flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[10px] font-medium shadow-md">
          <Globe className="text-brand size-3" />
          <span>i18n &amp; RTL ready</span>
        </div>
      </div>
    </div>
  );
}

export function ChatIllustration() {
  return (
    <div
      data-slot="chat-illustration"
      className="relative flex min-h-[260px] w-full flex-col justify-center gap-6 p-4 text-xs"
    >
      <div className="flex flex-col items-start gap-6">
        <div className="glass-4 text-muted-foreground max-w-[260px] rounded-xl px-3.5 py-2.5 shadow-md">
          Tell me about your MERN project's auth flow.
        </div>
        <div className="border-brand-foreground bg-brand-foreground/80 text-primary-foreground animate-hover-reverse relative z-10 flex items-center rounded-lg border px-2.5 py-0.5 text-[11px] font-medium shadow-lg">
          AI Interviewer
          <svg
            width="16"
            height="20"
            viewBox="0 0 18 23"
            fill="none"
            className="absolute -top-5 -right-3"
          >
            <path
              d="M14.55 1.5L1.5 14.55C.74 15.31 1.28 16.6 2.35 16.6H8.5c.64 0 1.25.25 1.7.7l4.35 4.35c.76.76 2.05.22 2.05-.85V2.35c0-1.07-1.29-1.61-2.05-.85z"
              className="fill-brand-foreground stroke-brand"
            />
          </svg>
        </div>
      </div>

      <div className="flex flex-col items-end gap-2">
        <div className="glass-4 text-muted-foreground max-w-[260px] rounded-xl px-3.5 py-2.5 shadow-md">
          I used JWT with refresh-token rotation.
        </div>
        <div className="glass-4 text-foreground max-w-[180px] rounded-xl px-3.5 py-2 font-medium shadow-md">
          Done!
        </div>
        <div className="animate-hover relative z-10 -translate-x-20">
          <div className="border-border/60 bg-brand text-primary-foreground flex rounded-lg border px-2.5 py-0.5 text-[11px] font-medium shadow-lg">
            You
          </div>
          <svg
            width="16"
            height="20"
            viewBox="0 0 18 23"
            fill="none"
            className="absolute -top-5 -left-3 -scale-x-100"
          >
            <path
              d="M14.55 1.5L1.5 14.55C.74 15.31 1.28 16.6 2.35 16.6H8.5c.64 0 1.25.25 1.7.7l4.35 4.35c.76.76 2.05.22 2.05-.85V2.35c0-1.07-1.29-1.61-2.05-.85z"
              className="fill-brand stroke-brand-foreground"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

export function RippleIllustration() {
  const rings = Array.from({ length: 8 });
  return (
    <div
      data-slot="ripple-illustration"
      className="relative flex h-[280px] w-full items-center justify-center overflow-hidden pt-4"
    >
      <div className="relative flex size-[320px] items-center justify-center">
        {rings.map((_, idx) => {
          const pct = 100 - idx * 11;
          return (
            <div
              key={idx}
              className="absolute rounded-full border transition-all duration-1000 ease-in-out group-hover:scale-[1.04]"
              style={{
                width: `${pct}%`,
                height: `${pct}%`,
                borderColor: `color-mix(in oklab, var(--primary) ${idx * 9 + 6}%, transparent)`,
                transitionDelay: `${idx * 45}ms`,
              }}
            />
          );
        })}
        <div className="glass-5 relative z-10 flex size-16 items-center justify-center rounded-full shadow-2xl transition-transform duration-700 group-hover:scale-110">
          <LaunchLogo className="text-brand size-7" />
        </div>
      </div>
      <Glow variant="center" />
    </div>
  );
}

export function CarouselIllustration() {
  const pills = [
    { icon: ScanFace, label: 'Pattern-based DSA' },
    { icon: Smartphone, label: 'AI mock interviews' },
    { icon: Moon, label: 'Resume review' },
    { icon: Palette, label: 'Company prep' },
    { icon: Sparkles, label: 'TechDepth courses' },
  ];

  return (
    <div
      data-slot="carousel-illustration"
      className="fade-x relative flex min-h-[220px] w-full flex-col justify-center gap-3 overflow-hidden py-4"
    >
      {[0, 1].map((row) => (
        <div key={row} className="flex overflow-hidden [--duration:22s] [--gap:0.75rem]">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className={`flex shrink-0 gap-3 pr-3 ${
                row === 0 ? 'animate-marquee' : 'animate-marquee-reverse'
              }`}
            >
              {pills.map((p) => (
                <div
                  key={p.label + row}
                  className="glass-4 flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-medium shadow-sm whitespace-nowrap"
                >
                  <span className="text-brand bg-brand/10 rounded-full p-1.5">
                    <p.icon className="size-3.5" />
                  </span>
                  <span>{p.label}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function MockupResponsiveBottomIllustration() {
  return (
    <div
      data-slot="mockup-responsive-bottom-illustration"
      className="relative h-[260px] w-full overflow-hidden sm:h-[300px]"
    >
      <div className="absolute right-0 bottom-0 left-0 translate-y-4 transition-all duration-1000 ease-in-out group-hover:translate-y-1">
        <MockupFrame>
          <Mockup className="w-full">
            <DashboardPreviewScreen compact />
          </Mockup>
        </MockupFrame>
      </div>
      <Glow
        variant="top"
        className="translate-y-4 opacity-40 transition-all duration-1000 group-hover:translate-y-12 group-hover:opacity-65"
      />
    </div>
  );
}
