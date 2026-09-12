import { Check, Quote, Star } from "lucide-react";

const vaultStats = [
  { value: "17", label: "Structured courses" },
  { value: "700+", label: "Practice problems" },
  { value: "100+", label: "Quizzes and tests" },
  { value: "2,500+", label: "Active Students" },
];

const vaultBenefits = [
  "Placement-focused DSA, OS, DBMS, CN, OOP, SQL, LLD, HLD, aptitude and HR preparation",
  "Topic-by-topic lessons, revision notes, practice problems and quizzes in one learning path",
  "Company-specific preparation kits for service-based companies, product companies and FAANG",
  "Progress tracking that makes it easy to pause, revise and continue where you left off",
  "Lifetime access and future updates with Pro Lifetime and Elite Lifetime plans",
  "AI mock interviews and AI resume reviews included with eligible lifetime plans",
];

const vaultReviews = [
  {
    quote: "Perfect for campus placements. Aptitude and DSA together helped me prepare without switching between different resources.",
    name: "Karthik N.",
    detail: "COEP Pune",
  },
  {
    quote: "The Core CS section was exactly what I needed for revision before my Wipro interview.",
    name: "Pooja Y.",
    detail: "Wipro Elite",
  },
  {
    quote: "The SQL and DBMS material helped me focus on the database questions that came up in my interview.",
    name: "Rohan D.",
    detail: "Oracle",
  },
  {
    quote: "The company-specific sheets gave me a clear two-week plan instead of a huge list of random problems.",
    name: "Divya M.",
    detail: "Walmart",
  },
  {
    quote: "The topic order made placement preparation much easier to manage alongside college work.",
    name: "Sahil M.",
    detail: "PEC Chandigarh",
  },
  {
    quote: "The combination of aptitude, coding and revision material helped me prepare for every round in one place.",
    name: "Ishita B.",
    detail: "Deloitte",
  },
];

export function PremiumVaultTrust({ unlocked = false }: { unlocked?: boolean }) {
  return (
    <section className="py-16" aria-labelledby="premium-vault-trust-title">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <h2 id="premium-vault-trust-title" className="font-display text-2xl font-bold text-foreground sm:text-3xl">
            Trusted by placement-season students
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
            {unlocked
              ? "Your complete placement-preparation library is ready whenever you need to learn, practise or revise."
              : "Here’s what students get when they choose the CodeStudio Premium Vault."}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {vaultStats.map((stat) => (
            <div key={stat.label} className="rounded-lg border border-border bg-card p-5 text-center">
              <p className="font-display text-2xl font-bold text-primary sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-lg border border-primary/30 bg-card p-6">
            <h3 className="font-display text-lg font-bold text-foreground">
              {unlocked ? "Included in your Vault" : "What you unlock"}
            </h3>
            <ul className="mt-4 space-y-3">
              {vaultBenefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                  <Check className="mt-0.5 size-4 shrink-0 text-emerald-500" aria-hidden="true" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {vaultReviews.map((review) => (
              <figure key={`${review.name}-${review.detail}`} className="rounded-lg border border-border bg-card p-5">
                <Quote className="size-4 text-primary" aria-hidden="true" />
                <blockquote className="mt-2 text-sm leading-relaxed text-muted-foreground">“{review.quote}”</blockquote>
                <figcaption className="mt-4">
                  <p className="text-sm font-bold text-foreground">{review.name}</p>
                  <p className="text-xs text-muted-foreground">{review.detail}</p>
                </figcaption>
                <div className="mt-2 flex gap-0.5" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="size-3 fill-amber-400 text-amber-400" aria-hidden="true" />
                  ))}
                </div>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}