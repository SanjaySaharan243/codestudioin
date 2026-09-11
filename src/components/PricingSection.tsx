import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, BookOpen, Check, Loader2, Send, X } from "lucide-react";
import {
  TELEGRAM_URL,
  TELEGRAM_HEADLINE,
  TELEGRAM_TAGLINE,
  TELEGRAM_COPY,
  TELEGRAM_CTA,
  TELEGRAM_BENEFITS,
} from "@/config/community";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { pricingPlans, initiatePayment, PricingPlan } from "@/lib/razorpay";
import { Button } from "@/components/ui/button";

interface PricingSectionProps {
  showHeader?: boolean;
  showVaultCTA?: boolean;
  compact?: boolean;
}

type ComparisonValue = { text: string; included: boolean };

const comparisonRows: Array<{
  label: string;
  values: Record<PricingPlan["id"], ComparisonValue>;
}> = [
  {
    label: "Core courses",
    values: {
      starter: { text: "12 courses (DSA, OS, DBMS, CN, OOP, SQL, LLD, HLD, Aptitude ×3, HR)", included: true },
      "pro-lifetime": { text: "Everything in Starter, forever", included: true },
      "elite-lifetime": { text: "Everything in Pro, forever", included: true },
    },
  },
  {
    label: "Company kits",
    values: {
      starter: { text: "20 companies", included: true },
      "pro-lifetime": { text: "50+ kits incl. FAANG", included: true },
      "elite-lifetime": { text: "50+ kits incl. FAANG", included: true },
    },
  },
  {
    label: "AI Mock Interviews",
    values: {
      starter: { text: "Not included", included: false },
      "pro-lifetime": { text: "Unlimited", included: true },
      "elite-lifetime": { text: "Unlimited + AI Interview Kit", included: true },
    },
  },
  {
    label: "AI Resume Review",
    values: {
      starter: { text: "Not included", included: false },
      "pro-lifetime": { text: "Unlimited", included: true },
      "elite-lifetime": { text: "Unlimited", included: true },
    },
  },
  {
    label: "AI/ML, Full Stack, Data Science",
    values: {
      starter: { text: "Not included", included: false },
      "pro-lifetime": { text: "Not included", included: false },
      "elite-lifetime": { text: "Included (3 full courses)", included: true },
    },
  },
  {
    label: "Future updates",
    values: {
      starter: { text: "Not included (6-month plan)", included: false },
      "pro-lifetime": { text: "Free forever", included: true },
      "elite-lifetime": { text: "Free forever + early access", included: true },
    },
  },
  {
    label: "Best for",
    values: {
      starter: { text: "Placement within next 6 months", included: true },
      "pro-lifetime": { text: "Most students — best value for money", included: true },
      "elite-lifetime": { text: "Students also targeting tech/data roles", included: true },
    },
  },
];

function FeatureValue({ value }: { value: ComparisonValue }) {
  const Icon = value.included ? Check : X;
  return (
    <span className={`flex items-start gap-2 text-sm leading-5 ${value.included ? "text-foreground" : "text-muted-foreground"}`}>
      <Icon className={`mt-0.5 size-4 shrink-0 ${value.included ? "text-emerald-500" : "text-destructive/70"}`} aria-hidden="true" />
      <span>{value.text}</span>
    </span>
  );
}

export function PricingSection({
  showHeader = true,
  showVaultCTA = true,
  compact = false,
}: PricingSectionProps) {
  const { user, userProfile, refreshEntitlements } = useAuth();
  const navigate = useNavigate();
  const [processingPlan, setProcessingPlan] = useState<string | null>(null);

  const handlePurchase = async (plan: PricingPlan) => {
    if (!user) {
      toast.info("Please sign in to continue");
      navigate("/auth");
      return;
    }
    setProcessingPlan(plan.id);
    await initiatePayment({
      plan,
      userEmail: user.email || "",
      userName: userProfile?.name || user.user_metadata?.name || "",
      userId: user.id,
      onSuccess: async () => {
        await refreshEntitlements();
        toast.success("Welcome to CodeStudio Premium!");
        setProcessingPlan(null);
        setTimeout(() => window.location.reload(), 1000);
      },
      onError: (err) => {
        toast.error(err?.message || "Payment failed. Please try again.");
        setProcessingPlan(null);
      },
    });
  };

  return (
    <section id="pricing" className={compact ? "py-10" : "py-20"}>
      <div className="max-w-7xl mx-auto px-4">
        {showHeader && (
          <div className="text-center mb-10">
            <p className="text-sm font-semibold text-primary mb-3">Premium Access</p>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-3">Choose Your Plan</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Clear access, transparent pricing, no hidden fees.</p>
          </div>
        )}

        <div className="hidden md:block overflow-hidden rounded-lg border border-border bg-card">
          <table className="w-full table-fixed border-collapse text-left">
            <caption className="sr-only">Compare CodeStudio Starter, Pro Lifetime, and Elite Lifetime plans</caption>
            <thead>
              <tr className="border-b border-border align-top">
                <th scope="col" className="w-[22%] p-5 text-sm font-semibold text-muted-foreground">Plan comparison</th>
                {pricingPlans.map((plan) => (
                  <th key={plan.id} scope="col" className={`w-[26%] p-5 ${plan.popular ? "border-x border-primary/30 bg-primary/5" : ""}`}>
                    {plan.popular && <span className="mb-2 block text-xs font-semibold text-primary">Most Popular</span>}
                    <span className="block text-xl font-bold text-foreground">{plan.name}</span>
                    <span className="mt-3 block text-3xl font-bold text-foreground">{plan.displayPrice}</span>
                    <span className="mt-1 block text-sm font-normal text-muted-foreground">{plan.period}</span>
                    <span className="mt-1 block text-xs font-normal text-muted-foreground">{plan.smallText}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr key={row.label} className="border-b border-border last:border-b-0 align-top">
                  <th scope="row" className="p-5 text-sm font-semibold text-foreground">{row.label}</th>
                  {pricingPlans.map((plan) => (
                    <td key={plan.id} className={`p-5 ${plan.popular ? "border-x border-primary/30 bg-primary/5" : ""}`}>
                      <FeatureValue value={row.values[plan.id]} />
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="align-top">
                <th scope="row" className="p-5 text-sm font-semibold text-foreground">Choose plan</th>
                {pricingPlans.map((plan) => (
                  <td key={plan.id} className={`p-5 ${plan.popular ? "border-x border-primary/30 bg-primary/5" : ""}`}>
                    <Button className="w-full" variant={plan.popular ? "default" : "outline"} onClick={() => handlePurchase(plan)} disabled={!!processingPlan}>
                      {processingPlan === plan.id && <Loader2 className="animate-spin" />}
                      {processingPlan === plan.id ? "Processing..." : plan.buttonText}
                    </Button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <div className="space-y-3 md:hidden">
          {pricingPlans.map((plan, index) => (
            <details key={plan.id} className={`group rounded-lg border bg-card ${plan.popular ? "border-primary/50 bg-primary/5" : "border-border"}`} open={index === 1}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5">
                <div>
                  {plan.popular && <span className="mb-1 block text-xs font-semibold text-primary">Most Popular</span>}
                  <h3 className="text-lg font-bold text-foreground">{plan.name}</h3>
                  <p className="mt-1 text-2xl font-bold text-foreground">{plan.displayPrice}</p>
                  <p className="text-sm text-muted-foreground">{plan.period}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{plan.smallText}</p>
                </div>
                <span className="mt-2 text-xl text-muted-foreground group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <div className="border-t border-border px-5 pb-5">
                <dl className="divide-y divide-border">
                  {comparisonRows.map((row) => (
                    <div key={row.label} className="py-4">
                      <dt className="mb-2 text-sm font-semibold text-foreground">{row.label}</dt>
                      <dd><FeatureValue value={row.values[plan.id]} /></dd>
                    </div>
                  ))}
                </dl>
                <Button className="mt-2 w-full" variant={plan.popular ? "default" : "outline"} onClick={() => handlePurchase(plan)} disabled={!!processingPlan}>
                  {processingPlan === plan.id && <Loader2 className="animate-spin" />}
                  {processingPlan === plan.id ? "Processing..." : plan.buttonText}
                </Button>
              </div>
            </details>
          ))}
        </div>

        {showVaultCTA && (
          <div className="text-center mt-10">
            <Button asChild variant="outline" size="lg">
              <Link to="/premium-vault"><BookOpen />Explore Premium Vault<ArrowRight /></Link>
            </Button>
          </div>
        )}

        <div className="mt-24">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-2">Join the <span className="text-sky-500">CodeStudio Telegram Community</span></h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">{TELEGRAM_COPY}</p>
          </div>
          <div className="max-w-4xl mx-auto rounded-lg border border-border bg-card p-6 sm:p-10">
            <div className="flex flex-col sm:flex-row items-start gap-5 mb-6">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-primary/10"><Send className="size-7 text-primary" /></div>
              <div>
                <h4 className="font-display font-bold text-xl sm:text-2xl text-foreground mb-2">{TELEGRAM_HEADLINE}</h4>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{TELEGRAM_TAGLINE}</p>
              </div>
            </div>
            <ul className="grid sm:grid-cols-2 gap-3 mb-8">
              {TELEGRAM_BENEFITS.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-foreground"><Check className="size-4 text-emerald-500 mt-0.5 shrink-0" /><span>{feature}</span></li>
              ))}
            </ul>
            <div className="flex justify-center pt-4 border-t border-border">
              <Button asChild><a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer"><Send />{TELEGRAM_CTA}<ArrowRight /></a></Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}