import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

type ThemeId = "midnight" | "arctic";

const applyTheme = (id: ThemeId) => {
  const html = document.documentElement;
  ["theme-midnight", "theme-arctic", "theme-sky", "theme-forest", "theme-slate", "theme-neon"].forEach(c => html.classList.remove(c));
  html.classList.add(`theme-${id}`);
  if (id === "midnight") html.classList.add("dark"); else html.classList.remove("dark");
  html.setAttribute("data-theme", id);
  localStorage.setItem("cs-theme-v2", `theme-${id}`);
  localStorage.setItem("cs-theme", id);
};

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [current, setCurrent] = useState<ThemeId>("arctic");

  useEffect(() => {
    const stored = localStorage.getItem("cs-theme-v2");
    const legacy = localStorage.getItem("cs-theme");
    const id: ThemeId = stored === "theme-midnight" || (!stored && legacy === "midnight") ? "midnight" : "arctic";
    setCurrent(id);
    applyTheme(id);
    setMounted(true);
  }, []);

  const toggle = () => {
    const next: ThemeId = current === "midnight" ? "arctic" : "midnight";
    setCurrent(next);
    applyTheme(next);
  };

  if (!mounted) {
    return (
      <Button variant="secondary" size="sm" aria-label="Loading theme preference">
        <Moon className="h-3.5 w-3.5" />
      </Button>
    );
  }

  const isDark = current === "midnight";
  const Icon = isDark ? Moon : Sun;

  return (
    <Button
      onClick={toggle}
      aria-label="Toggle theme"
      variant="secondary"
      size="sm"
      className="border border-border text-xs [&_span]:hidden sm:[&_span]:inline"
    >
      <Icon className="h-3.5 w-3.5" />
      <span>{isDark ? "Dark" : "Light"}</span>
    </Button>
  );
}
