import { Link } from "react-router-dom";

interface FeatureItem {
  icon: string;
  title: string;
  description: string;
  href: string;
}

const features: FeatureItem[] = [
  {
    icon: "📝",
    title: "450+ Pattern-Wise DSA",
    description: "Arrays to DP. Every pattern explained. Company-tagged problems.",
    href: "/dsa-practice",
  },
  {
    icon: "🎯",
    title: "Amazon, Google, Microsoft",
    description: "Real interview questions asked in 2025. Updated monthly with latest patterns.",
    href: "/dsa-sheets",
  },
  {
    icon: "📈",
    title: "Track Every Win",
    description: "Streaks, progress graphs, skill analysis. Stay motivated with visual feedback.",
    href: "/dashboard",
  },
  {
    icon: "🤖",
    title: "AI-Powered Hints",
    description: "Stuck on a problem? Get intelligent hints without spoilers. Learn, don't copy.",
    href: "/ai-tools",
  },
  {
    icon: "🗺️",
    title: "Clear Roadmaps",
    description: "SDE-1, Frontend, Backend paths. Know exactly what to study week-by-week.",
    href: "/roadmaps",
  },
  {
    icon: "📄",
    title: "Resume + Mock Tests",
    description: "ATS-optimized templates. Mock interviews with feedback. Placement-ready portfolio.",
    href: "/ats-resumes",
  },
];

export const FeaturesGrid = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-[#0A0E1A] to-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            Everything You Need to Ace Placements
          </h2>
          <p className="text-xl text-muted-foreground">
            All-in-one platform. No scattered resources.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Link
              key={feature.title}
              to={feature.href}
              className="feature-card-glass rounded-2xl p-8 group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};