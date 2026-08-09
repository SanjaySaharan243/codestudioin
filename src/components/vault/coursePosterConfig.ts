export type PosterFamily = "dsa" | "coreCS" | "design" | "aptitude" | "softSkills" | "industry";

export type PosterIcon =
  | "tree"
  | "layers"
  | "database"
  | "nodes"
  | "boxes"
  | "table"
  | "blueprint"
  | "puzzle"
  | "chart"
  | "speech"
  | "handshake"
  | "target"
  | "circuit";

export interface PosterTheme {
  family: PosterFamily;
  /** tailwind gradient classes for the poster */
  gradient: string;
  /** badge pill classes */
  badge: string;
  /** border-top accent */
  borderTop: string;
  /** hover glow */
  glow: string;
  /** stroke color for the SVG motif */
  stroke: string;
  /** ring/progress color */
  ring: string;
}

export const posterThemes: Record<PosterFamily, PosterTheme> = {
  dsa: {
    family: "dsa",
    gradient: "from-rose-600/90 via-red-500/70 to-orange-400/50",
    badge: "bg-rose-500/20 text-rose-400 border-rose-500/30",
    borderTop: "border-t-rose-500",
    glow: "hover:border-rose-500/60 hover:shadow-rose-500/25",
    stroke: "rgba(255,255,255,0.85)",
    ring: "#f43f5e",
  },
  coreCS: {
    family: "coreCS",
    gradient: "from-blue-600/90 via-sky-500/70 to-cyan-400/50",
    badge: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    borderTop: "border-t-blue-500",
    glow: "hover:border-blue-500/60 hover:shadow-blue-500/25",
    stroke: "rgba(255,255,255,0.85)",
    ring: "#3b82f6",
  },
  design: {
    family: "design",
    gradient: "from-purple-600/90 via-violet-500/70 to-fuchsia-400/50",
    badge: "bg-purple-500/20 text-purple-400 border-purple-500/30",
    borderTop: "border-t-purple-500",
    glow: "hover:border-purple-500/60 hover:shadow-purple-500/25",
    stroke: "rgba(255,255,255,0.85)",
    ring: "#a855f7",
  },
  aptitude: {
    family: "aptitude",
    gradient: "from-emerald-600/90 via-green-500/70 to-lime-400/50",
    badge: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    borderTop: "border-t-emerald-500",
    glow: "hover:border-emerald-500/60 hover:shadow-emerald-500/25",
    stroke: "rgba(255,255,255,0.85)",
    ring: "#10b981",
  },
  softSkills: {
    family: "softSkills",
    gradient: "from-amber-500/90 via-orange-500/70 to-yellow-400/50",
    badge: "bg-amber-500/20 text-amber-400 border-amber-500/30",
    borderTop: "border-t-amber-500",
    glow: "hover:border-amber-500/60 hover:shadow-amber-500/25",
    stroke: "rgba(255,255,255,0.9)",
    ring: "#f59e0b",
  },
  industry: {
    family: "industry",
    gradient: "from-teal-600/90 via-teal-500/70 to-emerald-400/50",
    badge: "bg-teal-500/20 text-teal-300 border-teal-500/30",
    borderTop: "border-t-teal-500",
    glow: "hover:border-teal-500/60 hover:shadow-teal-500/25",
    stroke: "rgba(255,255,255,0.85)",
    ring: "#14b8a6",
  },
};

const byId: Record<string, { family: PosterFamily; icon: PosterIcon }> = {
  // DSA — red/coral
  dsa: { family: "dsa", icon: "tree" },
  "dsa-quick-revision": { family: "dsa", icon: "nodes" },
  "dsa-essentials": { family: "dsa", icon: "tree" },
  // Core CS — blue
  os: { family: "coreCS", icon: "layers" },
  "os-essentials": { family: "coreCS", icon: "layers" },
  dbms: { family: "coreCS", icon: "database" },
  "dbms-essentials": { family: "coreCS", icon: "database" },
  cn: { family: "coreCS", icon: "nodes" },
  "computer-networks-essentials": { family: "coreCS", icon: "nodes" },
  oops: { family: "coreCS", icon: "boxes" },
  "oops-essentials": { family: "coreCS", icon: "boxes" },
  sql: { family: "coreCS", icon: "table" },
  "sql-essentials": { family: "coreCS", icon: "table" },
  // Design — purple
  lld: { family: "design", icon: "blueprint" },
  hld: { family: "design", icon: "blueprint" },
  // Aptitude — green
  "logical-reasoning": { family: "aptitude", icon: "puzzle" },
  "pseudocode-essentials": { family: "aptitude", icon: "puzzle" },
  "quantitative-aptitude": { family: "aptitude", icon: "chart" },
  "aptitude-essentials": { family: "aptitude", icon: "chart" },
  "verbal-ability": { family: "aptitude", icon: "speech" },
  // Soft skills — amber
  "hr-interview": { family: "softSkills", icon: "handshake" },
  "company-tracks": { family: "softSkills", icon: "target" },
  // Industry — teal
  ml: { family: "industry", icon: "circuit" },
  "data-science": { family: "industry", icon: "chart" },
  "full-stack-web-development": { family: "industry", icon: "circuit" },
};

const byCategory: Record<string, { family: PosterFamily; icon: PosterIcon }> = {
  DSA: { family: "dsa", icon: "tree" },
  "Core CS": { family: "coreCS", icon: "layers" },
  Design: { family: "design", icon: "blueprint" },
  Aptitude: { family: "aptitude", icon: "puzzle" },
  "Soft Skills": { family: "softSkills", icon: "handshake" },
  Industry: { family: "industry", icon: "circuit" },
};

export function getPosterMeta(id: string, category: string) {
  const meta = byId[id] || byCategory[category] || { family: "coreCS" as PosterFamily, icon: "layers" as PosterIcon };
  return { ...meta, theme: posterThemes[meta.family] };
}
