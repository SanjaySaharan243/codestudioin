import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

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
  const [current, setCurrent] = useState<ThemeId>("midnight");

  useEffect(() => {
    const stored = localStorage.getItem("cs-theme-v2");
    const id: ThemeId = stored === "theme-arctic" ? "arctic" : "midnight";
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
      <button className="h-8 px-3 rounded-full flex items-center gap-2 bg-secondary border border-border">
        <Moon className="h-3.5 w-3.5" />
      </button>
    );
  }

  const isDark = current === "midnight";
  const Icon = isDark ? Moon : Sun;

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="h-8 px-3 rounded-full flex items-center gap-2 text-xs font-medium border transition-colors hover:opacity-90"
      style={
        isDark
          ? { background: "rgba(255,255,255,0.08)", borderColor: "rgba(255,255,255,0.12)", color: "#F0F4FF" }
          : { background: "rgba(0,0,0,0.06)", borderColor: "rgba(0,0,0,0.12)", color: "#0A0F1E" }
      }
    >
      <Icon className="h-3.5 w-3.5" />
      <span>{isDark ? "Dark" : "Light"}</span>
    </button>
  );
}
