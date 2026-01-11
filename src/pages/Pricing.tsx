import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Check, Crown, Sparkles, Zap, Star, Shield, Clock, Users } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const pricingPlans = [
  {
    id: "monthly",
    name: "Student Booster",
    subtitle: "Best for quick revision & interviews",
    discount: "50% OFF",
    originalPrice: "₹199",
    price: "₹99",
    period: "/ month",
    features: [
      "DSA + LeetCode Premium Sheets",
      "Paid Courses (FREE Access)",
      "Projects with Code + GitHub",
      "OS, DBMS, CN, OOP Notes",
      "Interview Kits + Hiring Alerts",
      "Resume Templates + Telegram Access",
    ],
    paymentLink: "https://cosmofeed.com/vig/686f9aa61f8ef80013f08e66",
    cta: "Start Monthly",
    popular: false,
    icon: Zap,
  },
  {
    id: "yearly",
    name: "Ultimate Booster",
    subtitle: "Perfect for full placement prep",
    discount: "70% OFF",
    originalPrice: "₹999",
    price: "₹299",
    period: "/ year",
    features: [
      "Everything in Monthly Plan +",
      "Semester Notes (All Branches)",
      "Career Reels + Placement Strategy",
      "Daily Updates (No Broken Links)",
      "Used by 700+ Students",
      "Priority Support",
    ],
    paymentLink: "https://cosmofeed.com/vig/686f9aa61f8ef80013f08e66",
    cta: "Get Yearly Access",
    popular: true,
    icon: Star,
  },
  {
    id: "lifetime",
    name: "Premium Lifetime Vault",
    subtitle: "One-time payment. Lifetime access.",
    discount: "83% OFF",
    originalPrice: "₹2999",
    price: "₹499",
    period: "one-time",
    features: [
      "Everything Included Forever",
      "All Future Updates FREE",
      "Private Telegram Priority Access",
      "20,000+ INR Worth Content",
      "Exclusive Lifetime Badge",
      "1-on-1 Doubt Support",
    ],
    paymentLink: "https://cosmofeed.com/vig/686f9aa61f8ef80013f08e66",
    cta: "Unlock Lifetime",
    popular: false,
    highlight: true,
    icon: Crown,
  },
];

const comparisonFeatures = [
  { feature: "DSA Sheets & Roadmaps", monthly: true, yearly: true, lifetime: true },
  { feature: "Premium Courses Access", monthly: true, yearly: true, lifetime: true },
  { feature: "Projects with GitHub", monthly: true, yearly: true, lifetime: true },
  { feature: "Interview Kits", monthly: true, yearly: true, lifetime: true },
  { feature: "Semester Notes", monthly: false, yearly: true, lifetime: true },
  { feature: "Career Strategy Reels", monthly: false, yearly: true, lifetime: true },
  { feature: "Daily Updates", monthly: false, yearly: true, lifetime: true },
  { feature: "Future Updates FREE", monthly: false, yearly: false, lifetime: true },
  { feature: "Priority Telegram Access", monthly: false, yearly: false, lifetime: true },
  { feature: "1-on-1 Support", monthly: false, yearly: false, lifetime: true },
];

const Pricing = () => {
  const { user } = useAuth();
  const location = useLocation();
  const isExpired = location.state?.expired;

  const handlePlanClick = (paymentLink: string) => {
    // Redirect to payment with callback to /auth?payment=success
    window.open(paymentLink, "_blank");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/20 blur-[150px] rounded-full animate-pulse-glow" />

        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6">
            <Crown className="w-4 h-4" />
            Student Booster Premium Plans
          </div>

          {isExpired && (
            <div className="mb-6 p-4 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive max-w-md mx-auto">
              <p className="font-medium">Your plan has expired. Renew to continue access.</p>
            </div>
          )}

          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Choose Your{" "}
            <span className="gradient-text">Learning Journey</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Unlock premium resources, courses, and exclusive content to fast-track your placement preparation.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan) => {
              const IconComponent = plan.icon;
              return (
                <div
                  key={plan.id}
                  className={`relative p-8 rounded-2xl border transition-all duration-300 ${
                    plan.popular
                      ? "bg-gradient-to-br from-primary/10 to-blue-600/10 border-primary/50 scale-105 z-10"
                      : plan.highlight
                      ? "bg-card border-primary/30 hover:border-primary/60"
                      : "bg-card border-border hover:border-primary/50"
                  }`}
                >
                  {/* Discount Badge */}
                  <div className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold">
                    {plan.discount}
                  </div>

                  {plan.popular && (
                    <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-foreground text-background text-xs font-bold flex items-center gap-1">
                      <Star className="w-3 h-3" />
                      Most Popular
                    </div>
                  )}

                  {plan.highlight && (
                    <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold flex items-center gap-1">
                      <Crown className="w-3 h-3" />
                      Best Value
                    </div>
                  )}

                  <div className="flex items-center gap-3 mt-4 mb-1">
                    <div className={`p-2 rounded-lg ${plan.popular ? 'bg-primary/20' : 'bg-secondary'}`}>
                      <IconComponent className={`w-5 h-5 ${plan.popular ? 'text-primary' : 'text-muted-foreground'}`} />
                    </div>
                    <h3 className="font-display font-bold text-2xl text-foreground">
                      {plan.name}
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-6">{plan.subtitle}</p>

                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="text-muted-foreground line-through text-lg">
                      {plan.originalPrice}
                    </span>
                    <span className="text-4xl font-display font-bold text-foreground">
                      {plan.price}
                    </span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIdx) => (
                      <li key={featureIdx} className="flex items-start gap-3 text-sm">
                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => handlePlanClick(plan.paymentLink)}
                    className={`block w-full text-center py-3 rounded-full font-bold transition-all ${
                      plan.popular || plan.highlight
                        ? "bg-primary text-primary-foreground hover:bg-foreground btn-neon"
                        : "bg-secondary text-foreground hover:bg-primary hover:text-primary-foreground"
                    }`}
                  >
                    {plan.cta}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 bg-secondary/30 border-y border-border">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-center mb-12">
            Compare Plans
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4 font-medium text-muted-foreground">Feature</th>
                  <th className="text-center py-4 px-4 font-bold text-foreground">Monthly</th>
                  <th className="text-center py-4 px-4 font-bold text-primary">Yearly</th>
                  <th className="text-center py-4 px-4 font-bold text-amber-500">Lifetime</th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((row, idx) => (
                  <tr key={idx} className="border-b border-border/50">
                    <td className="py-4 px-4 text-foreground">{row.feature}</td>
                    <td className="text-center py-4 px-4">
                      {row.monthly ? (
                        <Check className="w-5 h-5 text-primary mx-auto" />
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </td>
                    <td className="text-center py-4 px-4">
                      {row.yearly ? (
                        <Check className="w-5 h-5 text-primary mx-auto" />
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </td>
                    <td className="text-center py-4 px-4">
                      {row.lifetime ? (
                        <Check className="w-5 h-5 text-amber-500 mx-auto" />
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 rounded-2xl bg-card border border-border">
              <Shield className="w-10 h-10 text-primary mx-auto mb-4" />
              <h3 className="font-bold text-foreground mb-2">Secure Payment</h3>
              <p className="text-sm text-muted-foreground">100% secure checkout with encrypted payments</p>
            </div>
            <div className="p-6 rounded-2xl bg-card border border-border">
              <Clock className="w-10 h-10 text-primary mx-auto mb-4" />
              <h3 className="font-bold text-foreground mb-2">Instant Access</h3>
              <p className="text-sm text-muted-foreground">Get immediate access after payment confirmation</p>
            </div>
            <div className="p-6 rounded-2xl bg-card border border-border">
              <Users className="w-10 h-10 text-primary mx-auto mb-4" />
              <h3 className="font-bold text-foreground mb-2">700+ Students</h3>
              <p className="text-sm text-muted-foreground">Join our growing community of learners</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-secondary/30 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-4xl font-display font-bold text-foreground mb-4">
            Ready to Accelerate Your Career?
          </h2>
          <p className="text-muted-foreground mb-8">
            Choose a plan and start your placement preparation journey today.
          </p>
          {!user && (
            <Link
              to="/auth"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-secondary text-foreground font-bold hover:bg-primary hover:text-primary-foreground transition-all"
            >
              Already have an account? Sign In
            </Link>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Pricing;
