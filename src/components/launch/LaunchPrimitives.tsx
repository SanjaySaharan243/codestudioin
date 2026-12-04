import React from 'react';
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Clock,
  Command,
  FileCode2,
  FolderKanban,
  Layers,
  LayoutGrid,
  Plus,
  Search,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';

export function LaunchLogo({ className = 'size-6' }: { className?: string }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M8 7L3 12L8 17" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 7L21 12L16 17" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.5 5L10.5 19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function Glow({
  variant = 'top',
  className = '',
}: {
  variant?: 'top' | 'above' | 'bottom' | 'center';
  className?: string;
}) {
  const variantClasses = {
    top: 'top-0',
    above: '-top-[128px]',
    bottom: 'bottom-0',
    center: 'top-[50%]',
  }[variant];

  const centerOffset = variant === 'center' ? '-translate-y-1/2' : '';

  return (
    <div
      data-slot="glow"
      className={`pointer-events-none absolute w-full ${variantClasses} ${className}`}
    >
      <div
        className={`from-brand-foreground/50 to-brand-foreground/0 absolute left-1/2 h-[256px] w-[60%] -translate-x-1/2 scale-[2.5] rounded-[50%] bg-radial from-10% to-60% opacity-20 sm:h-[512px] dark:opacity-100 ${centerOffset}`}
      />
      <div
        className={`from-brand/35 to-brand-foreground/0 absolute left-1/2 h-[128px] w-[40%] -translate-x-1/2 scale-200 rounded-[50%] bg-radial from-10% to-60% opacity-25 sm:h-[256px] dark:opacity-100 ${centerOffset}`}
      />
    </div>
  );
}

export function MockupFrame({
  children,
  className = '',
  size = 'small',
}: {
  children: React.ReactNode;
  className?: string;
  size?: 'small' | 'large';
}) {
  return (
    <div
      data-slot="mockup-frame"
      className={`bg-border/50 dark:bg-border/10 relative z-10 flex overflow-hidden rounded-2xl ${
        size === 'large' ? 'p-4' : 'p-2'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function Mockup({
  children,
  className = '',
  type = 'responsive',
}: {
  children: React.ReactNode;
  className?: string;
  type?: 'responsive' | 'mobile';
}) {
  return (
    <div
      data-slot="mockup"
      className={`border-border/70 dark:border-border/5 dark:border-t-border/15 relative z-10 flex overflow-hidden border shadow-2xl ${
        type === 'mobile' ? 'max-w-[350px] rounded-[48px]' : 'rounded-md'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function Beam({
  children,
  className = '',
  tone = 'brand',
}: {
  children: React.ReactNode;
  className?: string;
  tone?: 'brand' | 'brand-foreground';
}) {
  const glowColor =
    tone === 'brand'
      ? 'after:from-brand/20 dark:after:from-brand/35 after:to-brand/0'
      : 'after:from-brand-foreground/15 dark:after:from-brand-foreground/30 after:to-brand-foreground/0';
  return (
    <div
      data-slot="beam"
      className={`relative after:pointer-events-none after:absolute after:inset-0 after:scale-200 after:rounded-full after:bg-radial after:from-10% after:to-60% after:content-[''] ${glowColor} ${className}`}
    >
      {children}
    </div>
  );
}

export function Section({
  children,
  className = '',
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      data-slot="section"
      className={`line-b bg-background text-foreground px-4 py-12 sm:py-24 md:py-32 ${className}`}
    >
      {children}
    </section>
  );
}

/**
 * Interactive high-craft UI screens rendered inside Mockup frames.
 * They inherit theme CSS variables (--brand, --brand-foreground, --background, --card)
 * so switching any of the 8 color swatches or Light/Dark mode updates the 3D mockups live!
 */

export function DashboardPreviewScreen({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`bg-card text-foreground flex w-full flex-col overflow-hidden select-none ${
        compact ? 'min-h-[320px] p-4' : 'min-h-[460px] p-5 sm:p-6'
      }`}
    >
      {/* Top App Chrome */}
      <div className="border-border/60 dark:border-border/10 mb-4 flex items-center justify-between border-b pb-3">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="bg-foreground/15 size-2.5 rounded-full" />
            <span className="bg-foreground/15 size-2.5 rounded-full" />
            <span className="bg-foreground/15 size-2.5 rounded-full" />
          </div>
          <div className="bg-muted/70 text-muted-foreground flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px]">
            <LaunchLogo className="text-brand size-3.5" />
            <span className="text-foreground font-semibold">CodeStudio</span>
            <span className="opacity-40">/</span>
            <span>Overview</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="border-border/60 dark:border-border/10 text-muted-foreground hidden items-center gap-1.5 rounded-md border px-2 py-1 text-[11px] sm:flex">
            <Search className="size-3" />
            <span>Search courses...</span>
            <kbd className="bg-muted rounded px-1 font-mono text-[9px]">⌘K</kbd>
          </div>
          <div className="bg-brand text-primary-foreground flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium">
            <Plus className="size-3" />
            <span>Start</span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid flex-1 grid-cols-12 gap-4">
        {/* Mini Sidebar */}
        <div className="border-border/50 dark:border-border/10 col-span-3 hidden flex-col justify-between border-r pr-3 sm:flex">
          <div className="flex flex-col gap-1 text-[11px]">
            {[
              { icon: LayoutGrid, label: 'Dashboard', active: true },
              { icon: FolderKanban, label: 'Courses (57)', active: false },
              { icon: FileCode2, label: 'Mock Interviews', active: false },
              { icon: Users, label: 'Students', active: false },
              { icon: BarChart3, label: 'Progress', active: false },
            ].map((item) => (
              <div
                key={item.label}
                className={`flex items-center gap-2 rounded-md px-2 py-1.5 font-medium ${
                  item.active
                    ? 'bg-brand/15 text-foreground'
                    : 'text-muted-foreground hover:bg-muted/50'
                }`}
              >
                <item.icon className={`size-3.5 ${item.active ? 'text-brand' : ''}`} />
                <span className="truncate">{item.label}</span>
              </div>
            ))}
          </div>
          <div className="glass-4 rounded-lg p-2.5 text-[10px]">
            <div className="text-foreground mb-1 font-semibold">Placement Prep 2026</div>
            <div className="text-muted-foreground mb-2">DSA · TechDepth · AI tools</div>
            <div className="bg-muted h-1.5 w-full overflow-hidden rounded-full">
              <div className="bg-brand h-full w-4/5 rounded-full" />
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="col-span-12 flex flex-col gap-3 sm:col-span-9">
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { label: 'Placement Rate', value: '+38.4%', delta: '+12.1%', icon: TrendingUp },
              { label: 'Active Students', value: '12,000+', delta: '+4.8k', icon: Users },
              { label: 'Practice Problems', value: '3000+', delta: '57 courses', icon: Activity },
            ].map((stat) => (
              <div
                key={stat.label}
                className="border-border/60 dark:border-border/10 bg-muted/30 rounded-lg border p-2.5"
              >
                <div className="text-muted-foreground mb-1 flex items-center justify-between text-[10px]">
                  <span className="truncate">{stat.label}</span>
                  <stat.icon className="text-brand size-3 shrink-0" />
                </div>
                <div className="flex items-baseline justify-between gap-1">
                  <span className="font-mono text-sm font-bold tabular-nums sm:text-base">
                    {stat.value}
                  </span>
                  <span className="text-brand text-[10px] font-medium tabular-nums">
                    {stat.delta}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Chart Card */}
          <div className="border-border/60 dark:border-border/10 bg-muted/20 relative flex flex-1 flex-col justify-between overflow-hidden rounded-lg border p-3">
            <div className="mb-2 flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold">Weekly Learning Activity</div>
                <div className="text-muted-foreground text-[10px]">
                  Live CLI installations across 14 regions
                </div>
              </div>
              <div className="flex items-center gap-1 text-[10px]">
                <span className="bg-brand/15 text-brand rounded px-1.5 py-0.5 font-medium">
                  30D
                </span>
                <span className="text-muted-foreground px-1.5 py-0.5">90D</span>
              </div>
            </div>
            {/* SVG Area Chart */}
            <svg viewBox="0 0 420 110" className="h-28 w-full overflow-visible">
              <defs>
                <linearGradient id="dashAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="var(--brand)" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[25, 55, 85].map((y) => (
                <line
                  key={y}
                  x1="0"
                  y1={y}
                  x2="420"
                  y2={y}
                  stroke="currentColor"
                  strokeOpacity="0.08"
                  strokeDasharray="3 3"
                />
              ))}
              <path
                d="M0 92 C 40 84, 65 62, 105 66 C 145 70, 175 34, 215 40 C 255 46, 285 18, 325 22 C 365 26, 390 10, 420 6 L 420 110 L 0 110 Z"
                fill="url(#dashAreaGrad)"
              />
              <path
                d="M0 92 C 40 84, 65 62, 105 66 C 145 70, 175 34, 215 40 C 255 46, 285 18, 325 22 C 365 26, 390 10, 420 6"
                fill="none"
                stroke="var(--brand)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <circle cx="325" cy="22" r="4" fill="var(--brand)" />
              <circle cx="325" cy="22" r="9" fill="var(--brand)" fillOpacity="0.22" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TasksPreviewScreen() {
  const tasks = [
    { id: 'CS-104', title: 'Arrays, Strings & Hashing patterns', status: 'Shipped', tag: 'Hero' },
    { id: 'CS-105', title: 'Trees, Graphs & DP mastery', status: 'Shipped', tag: 'Bento' },
    { id: 'CS-106', title: 'AI Mock Interview practice', status: 'Active', tag: 'Theme' },
    { id: 'CS-107', title: 'Company-wise interview prep', status: 'Shipped', tag: 'Social' },
  ];

  return (
    <div className="bg-card text-foreground flex min-h-[420px] w-full flex-col gap-4 p-5 select-none">
      <div className="border-border/60 dark:border-border/10 flex items-center justify-between border-b pb-3">
        <div className="flex items-center gap-2">
          <Layers className="text-brand size-4" />
          <span className="text-xs font-semibold">Placement Roadmap</span>
        </div>
        <span className="bg-brand/15 text-brand rounded px-2 py-0.5 font-mono text-[10px] font-medium">
          v2.10.2
        </span>
      </div>
      <div className="flex flex-col gap-2">
        {tasks.map((t) => (
          <div
            key={t.id}
            className="border-border/60 dark:border-border/10 bg-muted/25 flex items-center justify-between rounded-lg border px-3 py-2.5 text-xs"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <CheckCircle2
                className={`size-4 shrink-0 ${
                  t.status === 'Shipped' ? 'text-brand' : 'text-muted-foreground'
                }`}
              />
              <span className="text-muted-foreground font-mono text-[10px]">{t.id}</span>
              <span className="truncate font-medium">{t.title}</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-muted-foreground text-[10px]">{t.tag}</span>
              <span
                className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${
                  t.status === 'Shipped'
                    ? 'bg-brand/15 text-brand'
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                {t.status}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="border-border/60 dark:border-border/10 bg-muted/15 mt-auto flex items-center justify-between rounded-lg border p-3 text-xs">
        <div className="flex items-center gap-2">
          <Command className="text-brand size-3.5" />
          <span className="font-mono text-[11px]">npx shadcn@latest add @launchui/hero</span>
        </div>
        <ArrowUpRight className="text-muted-foreground size-3.5" />
      </div>
    </div>
  );
}

export function ExamplesPreviewScreen() {
  const blocks = [
    { name: 'TechDepth React', count: '17 modules', metric: 'Q&A' },
    { name: 'DSA Flagship', count: 'Pattern paths', metric: 'Placement' },
    { name: 'R2I AI', count: 'Resume to interview', metric: 'AI' },
    { name: 'Premium Vault', count: '57 courses', metric: 'Lifetime' },
  ];

  return (
    <div className="bg-card text-foreground flex min-h-[420px] w-full flex-col gap-4 p-5 select-none">
      <div className="border-border/60 dark:border-border/10 flex items-center justify-between border-b pb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="text-brand size-4" />
          <span className="text-xs font-semibold">Course Library</span>
        </div>
        <span className="text-muted-foreground text-[11px]">100+ Ready Blocks</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {blocks.map((b) => (
          <div
            key={b.name}
            className="border-border/60 dark:border-border/10 bg-muted/25 flex flex-col justify-between gap-3 rounded-lg border p-3"
          >
            <div className="bg-brand/10 flex h-16 items-center justify-center rounded-md">
              <div className="border-brand/40 bg-card/70 flex items-center gap-1.5 rounded border px-2.5 py-1 text-[10px] font-medium">
                <span className="bg-brand size-1.5 rounded-full" />
                {b.name}
              </div>
            </div>
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold">{b.count}</span>
              <span className="text-muted-foreground font-mono text-[10px]">{b.metric}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MobilePreviewScreen() {
  return (
    <div className="bg-card text-foreground flex h-[430px] w-[280px] flex-col justify-between p-5 select-none">
      <div>
        {/* Dynamic Island */}
        <div className="bg-foreground/15 mx-auto mb-5 h-4 w-20 rounded-full" />
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <LaunchLogo className="text-brand size-5" />
            <span className="text-xs font-bold">CodeStudio</span>
          </div>
          <Clock className="text-muted-foreground size-3.5" />
        </div>
        <div className="glass-4 mb-3 rounded-xl p-3.5">
          <div className="text-muted-foreground mb-1 text-[10px]">Problems solved</div>
          <div className="font-mono text-xl font-bold tabular-nums">1,284</div>
          <div className="text-brand mt-1 text-[10px] font-medium">+24.6% from last month</div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="border-border/60 dark:border-border/10 bg-muted/30 rounded-lg border p-2.5">
            <div className="text-muted-foreground text-[10px]">Courses</div>
            <div className="font-mono text-sm font-bold tabular-nums">57</div>
          </div>
          <div className="border-border/60 dark:border-border/10 bg-muted/30 rounded-lg border p-2.5">
            <div className="text-muted-foreground text-[10px]">Interviews</div>
            <div className="font-mono text-sm font-bold tabular-nums">30+</div>
          </div>
        </div>
      </div>
      <div className="border-border/60 dark:border-border/10 bg-muted/30 flex items-center justify-between rounded-xl border px-3 py-2 text-[10px]">
        <span className="font-medium">Learn anywhere</span>
        <span className="text-brand font-semibold">100%</span>
      </div>
    </div>
  );
}
