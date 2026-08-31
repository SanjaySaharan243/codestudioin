import type React from "react";
import { PosterIcon, PosterTheme } from "./coursePosterConfig";

const motifs: Record<PosterIcon, React.JSX.Element> = {
  tree: (
    <g>
      <circle cx="60" cy="16" r="7" />
      <circle cx="32" cy="46" r="7" />
      <circle cx="88" cy="46" r="7" />
      <circle cx="18" cy="76" r="6" />
      <circle cx="46" cy="76" r="6" />
      <circle cx="102" cy="76" r="6" />
      <path d="M55 21 38 41M65 21 82 41M28 52 21 70M37 52 43 70M90 52 100 70" />
    </g>
  ),
  layers: (
    <g>
      <path d="M18 30h84v18H18zM18 56h84v18H18z" />
      <path d="M30 12h60v10H30z" />
      <path d="M40 82h40v10H40z" />
    </g>
  ),
  database: (
    <g>
      <ellipse cx="60" cy="22" rx="34" ry="11" />
      <path d="M26 22v56c0 6 15 11 34 11s34-5 34-11V22" />
      <path d="M26 42c0 6 15 11 34 11s34-5 34-11M26 60c0 6 15 11 34 11s34-5 34-11" />
    </g>
  ),
  nodes: (
    <g>
      <circle cx="60" cy="52" r="9" />
      <circle cx="20" cy="22" r="7" />
      <circle cx="100" cy="22" r="7" />
      <circle cx="20" cy="82" r="7" />
      <circle cx="100" cy="82" r="7" />
      <path d="M27 27l26 19M93 27L67 46M27 77l26-19M93 77L67 58M20 29v46M100 29v46" />
    </g>
  ),
  boxes: (
    <g>
      <rect x="14" y="14" width="92" height="76" rx="8" />
      <rect x="28" y="28" width="64" height="48" rx="6" />
      <rect x="42" y="42" width="36" height="20" rx="4" />
    </g>
  ),
  table: (
    <g>
      <rect x="16" y="18" width="88" height="68" rx="6" />
      <path d="M16 38h88M16 58h88M16 74h88M46 18v68M76 18v68" />
    </g>
  ),
  blueprint: (
    <g>
      <rect x="14" y="16" width="92" height="72" rx="6" />
      <path d="M14 34h92M34 34v54M34 56h30M64 56v32M64 46h42M84 46v42" />
      <circle cx="24" cy="25" r="3" />
    </g>
  ),
  puzzle: (
    <g>
      <path d="M30 24h20a8 8 0 0116 0h20v20a8 8 0 000 16v20H66a8 8 0 00-16 0H30V60a8 8 0 000-16V24z" />
    </g>
  ),
  chart: (
    <g>
      <path d="M20 88V20" />
      <path d="M20 88h84" />
      <rect x="34" y="58" width="14" height="30" />
      <rect x="56" y="42" width="14" height="46" />
      <rect x="78" y="28" width="14" height="60" />
    </g>
  ),
  speech: (
    <g>
      <path d="M18 24h64a6 6 0 016 6v28a6 6 0 01-6 6H46L30 78V64h-12a6 6 0 01-6-6V30a6 6 0 016-6z" />
      <path d="M92 42h12a6 6 0 016 6v24a6 6 0 01-6 6h-6v10l-12-10" />
    </g>
  ),
  handshake: (
    <g>
      <path d="M14 46l18-14 16 12 12-10 16 12 18-14v30L94 82 74 66 60 78 44 64 26 78 14 66z" />
      <path d="M48 44l14 12" />
    </g>
  ),
  target: (
    <g>
      <circle cx="60" cy="52" r="34" />
      <circle cx="60" cy="52" r="20" />
      <circle cx="60" cy="52" r="6" />
      <path d="M60 4v14M60 86v14M8 52h14M98 52h14" />
    </g>
  ),
  circuit: (
    <g>
      <path d="M14 30h24v-14M38 30h22v22h26M60 74h26M14 74h22V52" />
      <circle cx="94" cy="52" r="7" />
      <circle cx="94" cy="74" r="7" />
      <circle cx="38" cy="14" r="6" />
      <circle cx="14" cy="30" r="5" />
      <circle cx="14" cy="74" r="5" />
    </g>
  ),
};

interface Props {
  icon: PosterIcon;
  theme: PosterTheme;
  label?: string;
  className?: string;
}

export default function CoursePoster({ icon, theme, label, className = "" }: Props) {
  return (
    <div
      className={`relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-gradient-to-br ${theme.gradient} ${className}`}
      aria-hidden="true"
    >
      {/* soft light bloom */}
      <div className="absolute -top-8 -left-6 h-24 w-24 rounded-full bg-white/25 blur-2xl" />
      <div className="absolute bottom-0 right-0 h-28 w-28 translate-x-8 translate-y-8 rounded-full bg-black/20 blur-2xl" />
      {/* subtle grid */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.18]" viewBox="0 0 200 112" preserveAspectRatio="none">
        <defs>
          <pattern id={`grid-${icon}`} width="16" height="16" patternUnits="userSpaceOnUse">
            <path d="M16 0H0v16" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="200" height="112" fill={`url(#grid-${icon})`} />
      </svg>
      {/* motif */}
      <svg
        className="absolute left-1/2 top-1/2 h-[72%] -translate-x-1/2 -translate-y-1/2"
        viewBox="0 0 120 104"
        fill="none"
        stroke={theme.stroke}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {motifs[icon]}
      </svg>
      {label ? (
        <span className="absolute bottom-2 left-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/85">
          {label}
        </span>
      ) : null}
    </div>
  );
}
