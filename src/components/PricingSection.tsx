import { DiwaliCountdown } from "@/components/DiwaliOffer";
import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Check, Loader2, X } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { pricingPlans, initiatePayment, PricingPlan } from "@/lib/razorpay";
import { Button } from "@/components/ui/button";
import { PremiumVaultTrust } from "@/components/vault/PremiumVaultTrust";

interface PricingSectionProps {
  showHeader?: boolean;
  showVaultCTA?: boolean;
  compact?: boolean;
}

type ComparisonValue = { text: string; included: boolean };

const comparisonRows: Array<{ label: string; values: Record<PricingPlan["id"], ComparisonValue> }> = [
  ["R2I AI", "3 total chats · never reset", "Unlimited for 1 year", "Unlimited forever"],
  ["Company preparation & problems", "Included", "Included", "Included"],
  ["Projects with code", "300+ projects", "300+ projects", "300+ projects"],
  ["Free courses", "8 cheatsheets + 5 programming courses", "Included", "Included"],
  ["TechDepth", "6 programming courses", "All 57 technology paths", "All 57 technology paths"],
  ["Premium Vault", "Not included", "17+ courses for 1 year", "17+ courses forever"],
  ["AI Mock Interview", "₹299/month separately", "Included for 1 year", "Included forever"],
  ["AI Resume Review", "₹299/month separately", "Included for 1 year", "Included forever"],
  ["AI Interview Prep", "₹299/month separately", "Included for 1 year", "Included forever"],
].map(([label, free, yearly, lifetime]) => ({ label, values: {
  free: {text: free, included: !free.includes("Not included") && !free.includes("separately")},
  "annual-999": {text: yearly, included: !yearly.includes("separately")},
  "lifetime-2999": {text: lifetime, included: true},
} }));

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
    if (plan.id === "free") { navigate({ to: user ? "/techdepth" : "/auth" }); return; }
    if (!user) {
      toast.info("Please sign in to continue");
      navigate({ to: "/auth" });
      return;
    }
    setProcessingPlan(plan.id);
    await initiatePayment({
      plan,
      userEmail: user.email || "",
      userName: userProfile?.name || user.user_metadata?.name || "",
      userId: user.id,
      onSuccess: async (receipt) => {
        await refreshEntitlements(receipt.payment_id);
        toast.success(`${plan.name} activated — courses, R2I and all three AI tools are unlocked.`);
        setProcessingPlan(null);

      },
      onCancel: () => setProcessingPlan(null),
      onError: (err) => {
        toast.error(err?.message || "Payment failed. Please try again.");
        setProcessingPlan(null);
      },
    });
  };

  return (
    <section id="pricing" className={compact ? "scroll-mt-24 py-10" : "scroll-mt-24 py-20"}>
      <div className="max-w-7xl mx-auto px-4">
        {showHeader && (
          <div className="text-center mb-10">
            <p className="text-sm font-semibold text-primary mb-3">Premium Access</p>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-3">Choose Your Plan</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Complete placement preparation from under ₹1.5 a day this Diwali. No hidden fees.</p>
            <a href="https://topmate.io/codestudio" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-2 text-sm font-semibold text-primary hover:bg-primary/10">All Topmate Courses — included in Yearly &amp; Lifetime →</a>
          </div>
        )}
        <DiwaliCountdown className="mx-auto mb-8 max-w-2xl" />

        <div className="hidden overflow-hidden rounded-[24px] border border-border bg-card shadow-xl md:block">
          <table className="w-full table-fixed border-collapse text-left">
            <caption className="sr-only">Compare CodeStudio Free, Yearly, and Lifetime plans</caption>
            <thead>
              <tr className="border-b border-border align-top">
                <th scope="col" className="w-[22%] p-5 text-sm font-semibold text-muted-foreground">Plan comparison</th>
                {pricingPlans.map((plan) => (
                  <th key={plan.id} scope="col" className={`w-[26%] p-5 ${plan.popular ? "ios-premium-border border-x bg-primary/5" : ""}`}>
                    {plan.popular && <span className="mb-2 block text-xs font-semibold text-primary">Most Popular</span>}
                    <span className="block text-xl font-bold text-foreground">{plan.name}</span>
                    {plan.originalPrice && <span className="mt-3 flex flex-wrap gap-x-3 text-sm font-normal text-muted-foreground"><s>{plan.originalPrice}</s>{plan.regularPrice && <span>Regular <s>{plan.regularPrice}</s></span>}</span>}
                    <span className="mt-3 block text-3xl font-bold text-foreground">{plan.displayPrice}</span>
                    <span className="mt-1 block text-sm font-normal text-muted-foreground">{plan.period}</span>
                    {plan.discount && <span className="mt-2 inline-flex rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">{plan.discount}</span>}
                    <span className="mt-1 block text-xs font-normal text-muted-foreground">{plan.smallText}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr key={row.label} className="border-b border-border align-top transition-colors last:border-b-0 hover:bg-secondary/40">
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
            <details key={plan.id} className={`group rounded-[20px] border bg-card ${plan.popular ? "ios-premium-border bg-primary/5" : "border-border"}`} open={index === 1}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5">
                <div>
                  {plan.popular && <span className="mb-1 block text-xs font-semibold text-primary">Most Popular</span>}
                  <h3 className="text-lg font-bold text-foreground">{plan.name}</h3>
                  {plan.originalPrice && <p className="mt-2 flex flex-wrap gap-x-3 text-sm text-muted-foreground"><s>{plan.originalPrice}</s>{plan.regularPrice && <span>Regular <s>{plan.regularPrice}</s></span>}</p>}
                  <p className="mt-1 text-2xl font-bold text-foreground">{plan.displayPrice}</p>
                  <p className="text-sm text-muted-foreground">{plan.period}</p>
                  {plan.discount && <span className="mt-2 inline-flex rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">{plan.discount}</span>}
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

        <p className="mt-6 text-center text-sm text-muted-foreground">Each AI tool is also available individually for ₹299/month, including R2I AI. Monthly purchases provide one month of access; renew manually. Existing purchases keep their benefits. Unfinished TechDepth courses remain Coming Soon.</p>
        <PremiumVaultTrust />
      </div>
    </section>
  );
}