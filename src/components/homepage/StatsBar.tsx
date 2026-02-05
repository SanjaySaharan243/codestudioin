import { useEffect, useRef, useState } from "react";

interface StatItem {
  emoji: string;
  value: string;
  numericValue: number;
  label: string;
}

const stats: StatItem[] = [
  { emoji: "📊", value: "450+", numericValue: 450, label: "DSA Problems" },
  { emoji: "🏢", value: "20+", numericValue: 20, label: "Top Companies" },
  { emoji: "👥", value: "12,000+", numericValue: 12000, label: "Active Students" },
  { emoji: "✅", value: "50,000+", numericValue: 50000, label: "Solutions Submitted" },
];

const AnimatedCounter = ({ 
  value, 
  numericValue, 
  isVisible 
}: { 
  value: string; 
  numericValue: number; 
  isVisible: boolean;
}) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const steps = 60;
    const increment = numericValue / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= numericValue) {
        setDisplayValue(numericValue);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isVisible, numericValue]);

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return num.toLocaleString();
    }
    return num.toString();
  };

  return (
    <span className="text-5xl font-bold gradient-text-blue-purple">
      {isVisible ? formatNumber(displayValue) : "0"}+
    </span>
  );
};

export const StatsBar = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="py-16 bg-[#0A0E1A]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-2xl bg-white/5 border border-white/10 hover:-translate-y-1 transition-transform duration-300 cursor-default"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-5xl mb-4">{stat.emoji}</div>
              <AnimatedCounter
                value={stat.value}
                numericValue={stat.numericValue}
                isVisible={isVisible}
              />
              <p className="text-muted-foreground text-lg mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};