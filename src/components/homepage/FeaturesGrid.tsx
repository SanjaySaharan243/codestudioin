import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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
  Crown,
  Loader2
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { pricingPlans, initiatePayment, PricingPlan } from "@/lib/razorpay";
import { toast } from "sonner";
import { CountdownTimer, MoneyBackBadge } from "./CountdownTimer";

interface FeatureItem {
  icon: React.ElementType;
  title: string;
  description: string;
  href: string;
  badge?: string;
}

const features: FeatureItem[] = [
  { icon: FolderGit2, title: "Projects with Code", description: "Resume-ready projects with GitHub repos (Web, Python, ML).", href: "/projects", badge: "Try Now" },
  { icon: FileCode2, title: "DSA Sheets & Roadmaps", description: "FAANG-style DSA sheets, Blind 75, Top 150 patterns, and company-wise questions.", href: "/dsa-sheets" },
  { icon: Bell, title: "Hiring Alerts", description: "Real-time internship & off-campus job alerts — no spam, no fake drives.", href: "/hiring-alerts" },
  { icon: BookOpen, title: "Interview Kits", description: "HR, Aptitude, SQL & System Design interview prep kits.", href: "/interview-kits" },
  { icon: FileText, title: "ATS-Friendly Resumes", description: "Templates that clear ATS bots + portfolio guides used by top candidates.", href: "/ats-resumes" },
  { icon: MessageCircleQuestion, title: "Private Q&A", description: "Ask doubts directly inside our exclusive Telegram community.", href: "/private-qa" },
  { icon: Sparkles, title: "Premium Resources", description: "Curated guides, cheat sheets, and courses to accelerate your developer journey.", href: "/premium-resources" },
  { icon: Bot, title: "AI Mock Interview", description: "Practice with our AI interviewer. Get instant feedback and detailed scoring.", href: "/mock-interviews", badge: "AI-Powered" },
  { icon: Bot, title: "AI Resume Review", description: "Get your resume analyzed by AI with ATS scoring and keyword optimization.", href: "/resume-review", badge: "AI-Powered" },
  { icon: Sparkles, title: "AI Tutor", description: "Ask any DSA or CS question and get instant AI-powered explanations.", href: "/premium-vault", badge: "PREMIUM" },
  { icon: FileCode2, title: "Daily Coding Challenge", description: "New problem every day. AI hints for premium users. Build a streak.", href: "/daily-challenge", badge: "FREE" },
];

export const FeaturesGrid = () => {
  const { user, userProfile, isPremium, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [processingPlan, setProcessingPlan] = useState<string | null>(null);

  const handlePurchase = async (plan: PricingPlan) => {
    if (!user) {
      toast.error("Please sign in to purchase a plan");
      navigate("/auth");
      return;
    }
    setProcessingPlan(plan.id);
    try {
      await initiatePayment({
        plan,
        userEmail: user.email || "",
        userName: userProfile?.name || user.user_metadata?.name || "",
        userId: user.id,
        onSuccess: async () => {
          toast.success("Payment successful! Welcome to Premium!");
          await refreshProfile();
          navigate("/premium-vault");
        },
        onError: (error) => {
          toast.error(error?.description || "Payment failed. Please try again.");
        },
      });
    } catch {
      toast.error("Could not initiate payment. Please try again.");
    } finally {
      setProcessingPlan(null);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-secondary/30 to-background dark:from-[#0A0E1A] dark:to-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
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
              <feature.icon className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </Link>
          ))}
        </div>

        {/* Pricing Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
              <Crown className="w-4 h-4" />
              Premium Access
            </div>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
              Choose Your Plan
            </h3>
            <p className="text-muted-foreground text-lg">
              One-time payment. Instant access. No hidden fees.
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Join 1,200+ students who upgraded this month
            </p>
          </div>

          <CountdownTimer />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch pt-4">
            {pricingPlans.map((plan, idx) => {
              const isPopular = !!plan.popular;
              const isHighlight = !!plan.highlight;
              return (
                <div
                  key={idx}
                  className={`group relative p-8 rounded-2xl border transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl overflow-visible ${
                    isPopular
                      ? "border-primary/60 bg-gradient-to-br from-primary/10 via-blue-600/5 to-purple-600/10 scale-[1.03] z-10 shadow-lg shadow-primary/10"
                      : isHighlight
                      ? "border-primary/30 bg-gradient-to-br from-card to-primary/5 hover:border-primary/50"
                      : "border-border bg-card hover:border-primary/50"
                  }`}
                  style={isPopular ? { animation: "pulse-border 3s ease-in-out infinite" } : {}}
                >
                  {/* Shimmer on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  </div>

                  {/* Badges */}
                  <div className="absolute -top-3.5 left-6 px-3 py-1 rounded-full bg-gradient-to-r from-primary to-blue-500 text-primary-foreground text-xs font-bold z-20 shadow-md">
                    {plan.discount}
                  </div>

                  {isPopular && (
                    <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold flex items-center gap-1 animate-pulse">
                      🔥 Most Popular
                    </div>
                  )}

                  <h4 className="font-display font-bold text-2xl text-foreground mt-5 mb-1">
                    {plan.name}
                  </h4>
                  <p className="text-sm text-muted-foreground mb-6">{plan.subtitle}</p>

                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="text-red-400/70 line-through text-lg">
                      {plan.originalPrice}
                    </span>
                    <span className="text-4xl font-display font-bold text-emerald-400">
                      {plan.displayPrice}
                    </span>
                    <span className="text-muted-foreground text-sm">{plan.period}</span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIdx) => (
                      <li key={featureIdx} className="flex items-start gap-3 text-sm">
                        <Check className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => handlePurchase(plan)}
                    disabled={!!processingPlan}
                    className={`block w-full text-center py-3.5 rounded-full font-bold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 ${
                      isPopular || isHighlight
                        ? "bg-gradient-to-r from-primary to-blue-500 text-primary-foreground hover:from-primary hover:to-purple-500 shadow-lg shadow-primary/20"
                        : "bg-secondary text-foreground hover:bg-gradient-to-r hover:from-primary hover:to-blue-500 hover:text-primary-foreground"
                    }`}
                  >
                    {processingPlan === plan.id ? (
                      <span className="inline-flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Processing...
                      </span>
                    ) : (
                      plan.buttonText
                    )}
                  </button>
                  <MoneyBackBadge />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
