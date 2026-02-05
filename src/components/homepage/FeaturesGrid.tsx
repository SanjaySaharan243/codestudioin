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
  Check
} from "lucide-react";

interface FeatureItem {
  icon: React.ElementType;
  title: string;
  description: string;
  href: string;
  badge?: string;
}

const features: FeatureItem[] = [
  {
    icon: Bot,
    title: "AI-Powered Interview & Resume Tools",
    description: "Practice mock interviews with AI & get your resume reviewed and enhanced instantly",
    href: "/ai-tools",
    badge: "Try Now",
  },
  {
    icon: FileCode2,
    title: "DSA Sheets & Roadmaps",
    description: "FAANG-style DSA sheets, Blind 75, Top 150 patterns, and company-wise questions.",
    href: "/dsa-sheets",
  },
  {
    icon: Bell,
    title: "Hiring Alerts",
    description: "Real-time internship & off-campus job alerts — no spam, no fake drives.",
    href: "/hiring-alerts",
  },
  {
    icon: FolderGit2,
    title: "Projects with Code",
    description: "Resume-ready projects with GitHub repos (Web, Python, ML).",
    href: "/projects",
  },
  {
    icon: BookOpen,
    title: "Interview Kits",
    description: "HR, Aptitude, SQL & System Design interview prep kits.",
    href: "/interview-kits",
  },
  {
    icon: FileText,
    title: "ATS-Friendly Resumes",
    description: "Templates that clear ATS bots + portfolio guides used by top candidates.",
    href: "/ats-resumes",
  },
  {
    icon: MessageCircleQuestion,
    title: "Private Q&A",
    description: "Ask doubts directly inside our exclusive Telegram community.",
    href: "/private-qa",
  },
  {
    icon: Sparkles,
    title: "Premium Resources",
    description: "Curated guides, cheat sheets, and courses to accelerate your developer journey.",
    href: "/premium-resources",
  },
];

interface ProductItem {
  title: string;
  description: string;
  price: string;
  originalPrice?: string;
  features?: string[];
  href: string;
  cta: string;
  popular?: boolean;
  discount?: string;
}

const products: ProductItem[] = [
  {
    title: "Engineer Placement Bundle",
    description: "From BTech to FAANG – Everything you need for Placements & Tech Interviews in One Place.",
    price: "₹199",
    href: "/premium",
    cta: "Get Access →",
    popular: true,
  },
  {
    title: "Ultimate DSA Preparation",
    description: "Comprehensive resource hub for mastering Data Structures and Algorithms.",
    price: "₹199",
    features: ["DSA Notes", "Interview Q&A", "Cheat Sheets"],
    href: "/premium",
    cta: "Get Now →",
  },
  {
    title: "500+ Projects Bundle",
    description: "Web & Python projects to build your portfolio.",
    price: "₹99",
    href: "/projects",
    cta: "Get Now →",
  },
  {
    title: "React.js Course",
    description: "Video lectures + projects. Zero to Frontend Ready.",
    price: "₹199",
    href: "/premium",
    cta: "Get Now →",
  },
  {
    title: "Resume for Top Companies",
    description: "The exact format that landed interviews at Amazon, Google & Flipkart.",
    price: "FREE",
    href: "/ats-resumes",
    cta: "Download Free →",
  },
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
    name: "Student Booster",
    badge: "Best for quick revision & interviews",
    discount: "50.3% OFF",
    price: "₹99",
    period: "/ month",
    originalPrice: "₹199",
    features: [
      "DSA + LeetCode Premium Sheets",
      "Paid Courses (FREE Access)",
      "Projects with Code + GitHub",
      "OS, DBMS, CN, OOP Notes",
      "Interview Kits + Hiring Alerts",
      "Resume Templates + Telegram Access",
    ],
    href: "/premium",
    cta: "Start Monthly",
  },
  {
    name: "Ultimate Engineer",
    badge: "Perfect for full placement prep",
    discount: "70.1% OFF",
    price: "₹149",
    period: "/ year",
    originalPrice: "₹499",
    features: [
      "Everything in Monthly Plan +",
      "Semester Notes (All Branches)",
      "Career Reels + Placement Strategy",
      "Daily Updates (No Broken Links)",
      "Used by 700+ Students",
    ],
    href: "/premium",
    cta: "Get Yearly Access",
    popular: true,
  },
  {
    name: "Premium Lifetime Vault",
    badge: "One-time payment. Lifetime access.",
    discount: "80.1% OFF",
    price: "₹199",
    period: "one-time",
    originalPrice: "₹999",
    features: [
      "Everything Included Forever",
      "All Future Updates FREE",
      "Private Telegram Priority Access",
      "20,000+ INR Worth Content",
    ],
    href: "/premium",
    cta: "Unlock Lifetime",
  },
];

export const FeaturesGrid = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-[#0A0E1A] to-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            Everything You Need to <span className="gradient-text-neon">Get Hired</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            We've organized everything students waste months searching for — in one powerful vault.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {features.map((feature, index) => (
            <Link
              key={feature.title}
              to={feature.href}
              className="feature-card-glass rounded-2xl p-6 group relative"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {feature.badge && (
                <span className="absolute top-4 right-4 px-2 py-1 text-xs font-medium rounded-full bg-neon-green/20 text-neon-green">
                  {feature.badge}
                </span>
              )}
              <feature.icon className="w-10 h-10 text-neon-cyan mb-4" />
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-neon-cyan transition-colors">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </Link>
          ))}
        </div>

        {/* Products Section */}
        <div className="mb-20">
          <h3 className="text-2xl font-display font-bold text-white mb-2 text-center">Most Popular</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {products.slice(0, 3).map((product, index) => (
              <Link
                key={product.title}
                to={product.href}
                className="feature-card-glass rounded-2xl p-6 group relative"
              >
                {product.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 text-xs font-bold rounded-full bg-neon-green text-background">
                    POPULAR
                  </span>
                )}
                <h4 className="text-lg font-bold text-white mb-2">{product.title}</h4>
                <p className="text-muted-foreground text-sm mb-4">{product.description}</p>
                {product.features && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.features.map((f) => (
                      <span key={f} className="text-xs px-2 py-1 rounded-full bg-secondary text-foreground/80">
                        {f}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-neon-cyan">{product.price}</span>
                  <span className="text-sm text-neon-green font-medium flex items-center gap-1">
                    {product.cta} <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Pricing Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
              Engineer Premium Content Vault
            </h3>
            <p className="text-muted-foreground text-lg">
              Your shortcut to cracking internships, placements & tech jobs — without wasting months hunting random PDFs.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl p-6 ${
                  plan.popular 
                    ? "bg-gradient-to-b from-neon-cyan/20 to-neon-green/10 border-2 border-neon-cyan/50" 
                    : "feature-card-glass"
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-xs font-bold rounded-full bg-neon-cyan text-background">
                    Most Popular
                  </span>
                )}
                <span className="inline-block px-3 py-1 text-xs font-bold rounded-full bg-neon-green/20 text-neon-green mb-4">
                  {plan.discount}
                </span>
                <h4 className="text-xl font-bold text-white mb-1">{plan.name}</h4>
                <p className="text-sm text-muted-foreground mb-4">{plan.badge}</p>
                
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-3xl font-bold text-white">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                  <span className="text-sm text-muted-foreground line-through">{plan.originalPrice}</span>
                </div>
                
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-foreground/80">
                      <Check className="w-4 h-4 text-neon-green mt-0.5 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Link
                  to={plan.href}
                  className={`block text-center py-3 rounded-xl font-bold transition-all ${
                    plan.popular 
                      ? "btn-gradient-neon" 
                      : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="relative rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan/20 via-neon-green/20 to-neon-teal/20" />
          <div className="relative p-8 md:p-12 text-center">
            <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
              One Vault = Everything You Need to Get Placed.
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Stop wasting 6 months hunting PDFs. Start preparing smart.
            </p>
            <Link
              to="/premium"
              className="btn-gradient-neon px-8 py-4 rounded-xl text-lg inline-flex items-center gap-2"
            >
              Get Everything for Just ₹149
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
