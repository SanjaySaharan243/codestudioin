import { useEffect, useRef, useState } from "react";
import { Users, Flame, Target } from "lucide-react";

const stats = [
  { icon: Users, value: 12847, label: "active students", suffix: "" },
  { icon: Flame, value: 342, label: "problems solved today", suffix: "" },
  { icon: Target, value: 23, label: "offers this month", suffix: "" },
];

export const RealTimeStats = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const duration = 1500;
    const steps = 40;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      setCounts(stats.map(s => Math.min(Math.floor((s.value / steps) * step), s.value)));
      if (step >= steps) clearInterval(timer);
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isVisible]);

  return (
    <div ref={ref} className="flex flex-wrap items-center justify-center gap-6 md:gap-10 py-4">
      {stats.map((s, i) => (
        <div key={s.label} className="flex items-center gap-2 text-sm text-muted-foreground">
          <s.icon className="w-4 h-4 text-primary" />
          <span className="font-bold text-foreground">{counts[i].toLocaleString()}</span>
          {s.label}
        </div>
      ))}
    </div>
  );
};
