import { useState, useEffect } from "react";
import { Palette, Check, X } from "lucide-react";

const themes = [
  { id: "midnight", name: "Midnight", preview: "#050A14", brand: "#2563EB" },
  { id: "arctic", name: "Arctic", preview: "#F8FAFF", brand: "#1D4ED8" },
  { id: "sky", name: "Sky", preview: "#E0F2FE", brand: "#0369A1" },
  { id: "forest", name: "Forest", preview: "#021207", brand: "#16A34A" },
  { id: "slate", name: "Slate", preview: "#F8F7F4", brand: "#0F172A" },
  { id: "neon", name: "Neon", preview: "#0D0014", brand: "#7C3AED" },
];

export function getStoredTheme(): string {
  if (typeof window === "undefined") return "midnight";
  return localStorage.getItem("cs-theme") || "midnight";
}

export function applyTheme(themeId: string) {
  const html = document.documentElement;
  themes.forEach((t) => html.classList.remove(`theme-${t.id}`));
  html.classList.add(`theme-${themeId}`);
  localStorage.setItem("cs-theme", themeId);
}

export function ThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(getStoredTheme);

  useEffect(() => {
    applyTheme(current);
  }, [current]);

  const selectTheme = (id: string) => {
    setCurrent(id);
    applyTheme(id);
  };

  return (
    <div className="fixed bottom-6 left-6 z-[9999]">
      {open && (
        <div className="mb-3 p-4 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-strong)] shadow-2xl backdrop-blur-xl w-[200px]">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>
              Choose Theme
            </span>
            <button onClick={() => setOpen(false)} className="p-1 rounded-lg hover:bg-[var(--bg-surface)]">
              <X className="w-3.5 h-3.5" style={{ color: "var(--text-muted)" }} />
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {themes.map((t) => (
              <button
                key={t.id}
                onClick={() => selectTheme(t.id)}
                className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-[var(--bg-surface)] transition-all"
              >
                <div
                  className="w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all"
                  style={{
                    background: t.preview,
                    borderColor: current === t.id ? t.brand : "var(--border)",
                    boxShadow: current === t.id ? `0 0 8px ${t.brand}40` : "none",
                  }}
                >
                  {current === t.id && <Check className="w-3.5 h-3.5 text-white" />}
                </div>
                <span className="text-[10px]" style={{ color: "var(--text-secondary)" }}>
                  {t.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-4 py-2.5 rounded-full shadow-lg transition-all hover:scale-105"
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border-strong)",
          color: "var(--text-primary)",
        }}
      >
        <Palette className="w-4 h-4" style={{ color: "var(--brand)" }} />
        <span className="text-xs font-medium">Theme</span>
      </button>
    </div>
  );
}
