import { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  iconColor?: string;
  large?: boolean;
  children?: React.ReactNode;
}

export function FeatureCard({
  title,
  description,
  icon: Icon,
  href,
  iconColor = "text-primary",
  large = false,
  children,
}: FeatureCardProps) {
  return (
    <Link
      to={href}
      className={cn(
        "site-feature-card group block p-6 bg-card border border-border hover:border-primary/50 transition-all duration-300 card-hover relative overflow-hidden",
        large && "md:col-span-2"
      )}
    >
      {/* Background Icon */}
      <div className="absolute right-0 top-0 opacity-5 group-hover:opacity-10 transition-opacity">
        <Icon className={cn("w-32 h-32", iconColor)} />
      </div>

      <div className="relative z-10">
        <div
          className={cn(
            "w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform",
            iconColor.includes("blue") && "bg-blue-500/10",
            iconColor.includes("green") && "bg-green-500/10",
            iconColor.includes("purple") && "bg-purple-500/10",
            iconColor.includes("orange") && "bg-orange-500/10",
            iconColor.includes("pink") && "bg-pink-500/10",
            iconColor.includes("primary") && "bg-primary/10"
          )}
        >
          <Icon className={cn("w-6 h-6", iconColor)} />
        </div>

        <h3 className={cn(
          "font-display font-bold text-foreground mb-2",
          large ? "text-2xl" : "text-lg"
        )}>
          {title}
        </h3>

        <p className="text-sm text-muted-foreground">
          {description}
        </p>

        {children}
      </div>
    </Link>
  );
}
