import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Check, Sparkles, Crown, Loader2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { pricingPlans, initiatePayment, PricingPlan } from "@/lib/razorpay";
import { toast } from "sonner";

const PremiumVault = () => {
  const { user, userProfile, isPremium, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [processingPlan, setProcessingPlan] = useState<string | null>(null);

  const handlePurchase = async (plan: PricingPlan) => {
    if (!user) {
      toast.error("Please sign in to purchase a plan");
      navigate("/auth");
      return;
    }

    if (isPremium) {
      toast.info("You're already a premium member!");
      navigate("/premium");
      return;
    }

    setProcessingPlan(plan.id);

    try {
      await initiatePayment({
        plan,
        userEmail: user.email || "",
        userName: userProfile?.name || user.displayName || "",
        userId: user.uid,
        onSuccess: async (response) => {
          toast.success("Payment successful! Welcome to Premium!");
          await refreshProfile();
          navigate("/premium");
        },
        onError: (error) => {
          console.error("Payment error:", error);
          toast.error(error?.description || "Payment failed. Please try again.");
        },
      });
    } catch (error) {
      console.error("Payment initiation error:", error);
      toast.error("Could not initiate payment. Please try again.");
    } finally {
      setProcessingPlan(null);
    }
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
            Engineer Premium Content Vault
          </div>

          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Your shortcut to cracking{" "}
            <span className="gradient-text">internships, placements & tech jobs</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            — without wasting months hunting random PDFs.
          </p>

          {isPremium && (
            <div className="mt-6">
              <Link 
                to="/premium"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold hover:opacity-90 transition-opacity"
              >
                <Crown className="w-5 h-5" />
                Access Your Premium Content
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, idx) => (
              <div
                key={idx}
                className={`relative p-8 rounded-2xl border transition-all duration-300 ${
                  plan.popular
                    ? "bg-gradient-to-br from-primary/10 to-blue-600/10 border-primary/50 scale-105 z-10"
                    : plan.highlight
                    ? "bg-card border-primary/30"
                    : "bg-card border-border hover:border-primary/50"
                }`}
              >
                {/* Discount Badge */}
                <div className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold">
                  {plan.discount}
                </div>

                {plan.popular && (
                  <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-foreground text-background text-xs font-bold">
                    Most Popular
                  </div>
                )}

                <h3 className="font-display font-bold text-2xl text-foreground mt-4 mb-1">
                  {plan.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-6">{plan.subtitle}</p>

                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-muted-foreground line-through text-lg">
                    {plan.originalPrice}
                  </span>
                  <span className="text-4xl font-display font-bold text-foreground">
                    {plan.displayPrice}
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
                  onClick={() => handlePurchase(plan)}
                  disabled={!!processingPlan || isPremium}
                  className={`block w-full text-center py-3 rounded-full font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                    plan.popular || plan.highlight
                      ? "bg-primary text-primary-foreground hover:bg-foreground btn-neon"
                      : "bg-secondary text-foreground hover:bg-primary hover:text-primary-foreground"
                  }`}
                >
                  {processingPlan === plan.id ? (
                    <span className="inline-flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Processing...
                    </span>
                  ) : isPremium ? (
                    "Already Premium"
                  ) : (
                    `Get ${plan.name}`
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-secondary/30 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-4xl font-display font-bold text-foreground mb-4">
            One Vault = Everything You Need to Get Placed.
          </h2>
          <p className="text-muted-foreground mb-8">
            Stop wasting 6 months hunting PDFs. Start preparing smart.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {!isPremium ? (
              <button
                onClick={() => handlePurchase(pricingPlans[2])}
                disabled={!!processingPlan}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon neon-glow disabled:opacity-50"
              >
                <Sparkles className="w-5 h-5" />
                {processingPlan ? "Processing..." : "Get Lifetime Access"}
              </button>
            ) : (
              <Link
                to="/premium"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon neon-glow"
              >
                <Crown className="w-5 h-5" />
                Access Premium Content
              </Link>
            )}
            <Link
              to="/resources"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border border-border text-foreground font-medium hover:border-primary hover:text-primary transition-all"
            >
              Browse Free Resources
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PremiumVault;
