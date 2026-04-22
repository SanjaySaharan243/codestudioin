import { Sun, Cloud, Check } from "lucide-react";
import { useEffect, useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const THEMES = [
  { id: "arctic", name: "White", icon: Sun, swatch: "#FFFFFF", border: "#1D4ED8" },
  { id: "sky", name: "Sky Blue", icon: Cloud, swatch: "#BAE6FD", border: "#0369A1" },
] as const;

type ThemeId = typeof THEMES[number]["id"];

const applyTheme = (id: ThemeId) => {
  const html = document.documentElement;
  ["theme-midnight", "theme-arctic", "theme-sky", "theme-forest", "theme-slate", "theme-neon"].forEach(c => html.classList.remove(c));
  html.classList.add(`theme-${id}`);
  // Also align next-themes attribute so existing dark: utilities behave (sky/arctic are both light)
  html.classList.remove("dark");
  html.setAttribute("data-theme", id);
  localStorage.setItem("cs-theme", id);
};

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [current, setCurrent] = useState<ThemeId>("arctic");

  useEffect(() => {
    const saved = (localStorage.getItem("cs-theme") as ThemeId) || "arctic";
    const valid = THEMES.find(t => t.id === saved) ? saved : "arctic";
    setCurrent(valid);
    applyTheme(valid);
    setMounted(true);
  }, []);

  const handlePick = (id: ThemeId) => {
    setCurrent(id);
    applyTheme(id);
  };

  if (!mounted) {
    return (
      <button className="w-10 h-10 rounded-full flex items-center justify-center bg-secondary border border-border">
        <Sun className="h-4 w-4 text-muted-foreground" />
      </button>
    );
  }

  const ActiveIcon = THEMES.find(t => t.id === current)?.icon || Sun;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="w-10 h-10 rounded-full flex items-center justify-center glass-panel border border-border hover:border-primary hover:scale-110 transition-all duration-300"
          aria-label="Choose theme"
        >
          <ActiveIcon className="h-4 w-4 text-primary" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        {THEMES.map((t) => (
          <DropdownMenuItem
            key={t.id}
            onClick={() => handlePick(t.id)}
            className="flex items-center gap-3 cursor-pointer"
          >
            <span
              className="w-5 h-5 rounded-full border-2 flex-shrink-0"
              style={{ background: t.swatch, borderColor: t.border }}
            />
            <span className="flex-1 text-sm">{t.name}</span>
            {current === t.id && <Check className="w-4 h-4 text-primary" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
