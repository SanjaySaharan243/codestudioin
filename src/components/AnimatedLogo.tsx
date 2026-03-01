import { Link } from "react-router-dom";
import codestudioLogo from "@/assets/codestudio-logo.png";

interface AnimatedLogoProps {
  size?: "sm" | "md" | "lg";
  animated?: boolean;
  linkTo?: string;
}

export function AnimatedLogo({ size = "md", animated = true, linkTo = "/" }: AnimatedLogoProps) {
  const sizeClasses = {
    sm: { img: "w-7 h-7", text: "text-lg" },
    md: { img: "w-8 h-8", text: "text-xl" },
    lg: { img: "w-12 h-12", text: "text-2xl" },
  };

  const s = sizeClasses[size];

  const content = (
    <div className="flex items-center gap-2 group">
      <img
        src={codestudioLogo}
        alt="CodeStudio Logo"
        className={`${s.img} rounded-lg object-contain group-hover:scale-105 transition-transform duration-200`}
        style={{ opacity: 1, filter: 'none' }}
      />
      <span className={`font-bold ${s.text} tracking-tight`}>
        <span className="text-foreground">Code</span>
        <span className="gradient-text-neon">Studio</span>
      </span>
    </div>
  );

  if (linkTo) {
    return <Link to={linkTo} className="flex-shrink-0">{content}</Link>;
  }

  return content;
}
