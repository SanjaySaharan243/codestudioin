import { Link } from "react-router-dom";
import codestudioLogo from "@/assets/codestudio-logo.webp";

interface AnimatedLogoProps {
  size?: "sm" | "md" | "lg";
  animated?: boolean;
  linkTo?: string;
}

export function AnimatedLogo({ size = "md", animated = true, linkTo = "/" }: AnimatedLogoProps) {
  const sizeClasses = {
    sm: { img: "w-7 h-7", px: 28, text: "text-lg" },
    md: { img: "w-9 h-9", px: 36, text: "text-xl" },
    lg: { img: "w-14 h-14", px: 56, text: "text-3xl" },
  };

  const s = sizeClasses[size];

  const content = (
    <div className="flex items-center gap-2.5 group">
      <img
        src={codestudioLogo}
        alt="CodeStudio Logo"
        width={s.px}
        height={s.px}
        decoding="async"
        className={`${s.img} rounded object-contain infinity-glow group-hover:scale-110 transition-transform`}
      />
      <span className={`font-display font-bold ${s.text} tracking-tight`}>
        <span className="text-foreground">Code</span>
        <span className="text-primary">Studio</span>
      </span>
    </div>
  );

  if (linkTo) {
    return <Link to={linkTo} className="flex-shrink-0">{content}</Link>;
  }

  return content;
}
