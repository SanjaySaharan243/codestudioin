import { Link } from "react-router-dom";
import {
  Bot,
  FileCode2,
  Bell,
  FolderGit2,
  BookOpen,
  FileText,
  MessageCircleQuestion,
  Sparkles,
  ArrowRight,
  Check,
} from "lucide-react";

interface FeatureItem {
  icon: React.ElementType;
  title: string;
  description: string;
  href: string;
  badge?: string;
}

const features: FeatureItem[] = [
  { icon: Bot, title: "AI-Powered Interview & Resume Tools", description: "Practice mock interviews with AI & get your resume reviewed and enhanced instantly", href: "/ai-tools", badge: "Try Now" },
  { icon: FileCode2, title: "DSA Sheets & Roadmaps", description: "FAANG-style DSA sheets, Blind 75, Top 150 patterns, and company-wise questions.", href: "/dsa-sheets" },
  { icon: Bell, title: "Hiring Alerts", description: "Real-time internship & off-campus job alerts — no spam, no fake drives.", href: "/hiring-alerts" },
  { icon: FolderGit2, title: "Projects with Code", description: "Resume-ready projects with GitHub repos (Web, Python, ML).", href: "/projects" },
  { icon: BookOpen, title: "Interview Kits", description: "HR, Aptitude, SQL & System Design interview prep kits.", href: "/interview-kits" },
  { icon: FileText, title: "ATS-Friendly Resumes", description: "Templates that clear ATS bots + portfolio guides used by top candidates.", href: "/ats-resumes" },
  { icon: MessageCircleQuestion, title: "Private Q&A", description: "Ask doubts directly inside our exclusive Telegram community.", href: "/private-qa" },
  { icon: Sparkles, title: "Premium Resources", description: "Curated guides, cheat sheets, and courses to accelerate your developer journey.", href: "/premium-resources" },
];

interface PricingPlan {
  name: string;
  badge?: string;
  discount: string;
  price: string;
  period: string;
  originalPrice: string;
  features: string[];
  href: string;
  cta: string;
  popular?: boolean;
}

const pricingPlans: PricingPlan[] = [
  {
    name: "Quick Start",
    badge: "POPULAR CHOICE",
    discount: "50% OFF",
    price: "₹199",
    period: "/ month",
    originalPrice: "₹399",
    features: [
      "DSA + LeetCode Premium Sheets",
      "Paid Courses (FREE Access)",
      "Projects with Code + GitHub",
      "OS, DBMS, CN, OOP Notes",
      "Interview Kits + Hiring Alerts",
      "Resume Templates + Telegram Access",
    ],
    href: "/premium-vault",
    cta: "Get Started →",
  },
  {
    name: "Pro Growth",
    badge: "BEST VALUE",
    discount: "70% OFF",
    price: "₹499",
    period: "/ year",
    originalPrice: "₹1,499",
    features: [
      "Everything in Quick Start +",
      "Semester Notes (All Branches)",
      "Career Reels + Placement Strategy",
      "Daily Updates (No Broken Links)",
      "Used by 700+ Students",
    ],
    href: "/premium-vault",
    cta: "Get Pro →",
    popular: true,
  },
  {
    name: "Infinite Access",
    badge: "LIFETIME DEAL",
    discount: "80% OFF",
    price: "₹999",
    period: "one-time",
    originalPrice: "₹4,999",
    features: [
      "Everything Included Forever",
      "All Future Updates FREE",
      "Private Telegram Priority Access",
      "20,000+ INR Worth Content",
    ],
    href: "/premium-vault",
    cta: "Unlock Lifetime →",
  },
];

export const FeaturesGrid = () => {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-card border border-border text-sm font-medium text-muted-foreground mb-4">
            Solutions
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-foreground mb-4">
            Everything You Need to <span className="gradient-text-neon">Get Hired</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We've organized everything students waste months searching for — in one powerful vault.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-24">
          {features.map((feature) => (
            <Link
              key={feature.title}
              to={feature.href}
              className="bg-card border border-border rounded-2xl p-6 group hover:-translate-y-1 hover:shadow-lg transition-all duration-300 relative"
            >
              {feature.badge && (
                <span className="absolute top-4 right-4 px-2.5 py-1 text-xs font-semibold rounded-full bg-green-500/10 text-green-600 dark:text-green-400">
                  {feature.badge}
                </span>
              )}
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-base font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </Link>
          ))}
        </div>

        {/* Pricing Section */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-card border border-border text-sm font-medium text-muted-foreground mb-4">
              Pricing
            </span>
            <h3 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
              Simple pricing plans
            </h3>
            <p className="text-muted-foreground text-lg">
              Choose Your Path to Success — Start Free, Scale as You Grow
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 ${
                  plan.popular
                    ? "bg-gradient-to-br from-primary to-neon-green text-white shadow-xl scale-[1.03] z-10"
                    : "bg-card border border-border"
                }`}
              >
                {plan.badge && (
                  <span
                    className={`absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-xs font-bold rounded-full ${
                      plan.popular
                        ? "bg-white text-primary"
                        : "bg-primary/10 text-primary"
                    }`}
                  >
                    {plan.badge}
                  </span>
                )}
                <span
                  className={`inline-block px-3 py-1 text-xs font-bold rounded-full mb-4 ${
                    plan.popular ? "bg-white/20 text-white" : "bg-green-500/10 text-green-600 dark:text-green-400"
                  }`}
                >
                  {plan.discount}
                </span>
                <h4
                  className={`text-2xl font-bold mb-1 ${
                    plan.popular ? "text-white" : "text-foreground"
                  }`}
                >
                  {plan.name}
                </h4>

                <div className="flex items-baseline gap-2 mb-6 mt-4">
                  <span
                    className={`text-4xl font-extrabold ${
                      plan.popular ? "text-white" : "text-foreground"
                    }`}
                  >
                    {plan.price}
                  </span>
                  <span className={plan.popular ? "text-white/70" : "text-muted-foreground"}>
                    {plan.period}
                  </span>
                  <span
                    className={`text-sm line-through ${
                      plan.popular ? "text-white/50" : "text-muted-foreground"
                    }`}
                  >
                    {plan.originalPrice}
                  </span>
                </div>

                <Link
                  to={plan.href}
                  className={`block text-center py-3 rounded-xl font-semibold transition-all mb-6 ${
                    plan.popular
                      ? "bg-white text-primary hover:bg-white/90"
                      : "bg-secondary text-foreground hover:bg-primary hover:text-white"
                  }`}
                >
                  {plan.cta}
                </Link>

                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className={`flex items-start gap-2 text-sm ${
                        plan.popular ? "text-white/90" : "text-foreground/80"
                      }`}
                    >
                      <Check
                        className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                          plan.popular ? "text-white" : "text-green-500"
                        }`}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <p
                  className={`text-xs text-center mt-4 ${
                    plan.popular ? "text-white/60" : "text-muted-foreground"
                  }`}
                >
                  🔒 Secure Payment via Razorpay
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="rounded-3xl bg-card border border-border p-8 md:p-12 text-center shadow-sm">
          <h3 className="text-2xl md:text-3xl font-extrabold text-foreground mb-4">
            One Vault = Everything You Need to Get Placed.
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Stop wasting 6 months hunting PDFs. Start preparing smart.
          </p>
          <Link
            to="/premium-vault"
            className="btn-gradient px-8 py-4 rounded-xl text-base inline-flex items-center gap-2"
          >
            Get Everything for Just ₹499
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
};
