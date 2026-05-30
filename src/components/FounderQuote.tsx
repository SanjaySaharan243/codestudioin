import { Quote } from "lucide-react";

interface FounderQuoteProps {
  /** Show the homepage-only subtitle below attribution */
  showHomepageSubtitle?: boolean;
  /** Wrap with <section> + vertical padding (true for standalone homepage section) */
  asSection?: boolean;
}

export const FounderQuote = ({
  showHomepageSubtitle = false,
  asSection = false,
}: FounderQuoteProps) => {
  const card = (
    <div
      className="relative mx-auto max-w-[800px] overflow-hidden rounded-xl border p-10 text-center"
      style={{
        background:
          "linear-gradient(135deg, hsl(var(--primary) / 0.05), transparent)",
        borderColor: "hsl(var(--primary) / 0.2)",
        borderLeft: "4px solid hsl(var(--primary))",
      }}
    >
      <Quote
        className="pointer-events-none absolute -top-2 left-4 text-primary"
        style={{ width: 80, height: 80, opacity: 0.15 }}
        aria-hidden="true"
      />
      <blockquote className="relative">
        <p
          className="italic text-foreground/90"
          style={{ fontSize: "21px", lineHeight: 1.8 }}
        >
          “Whenever you get sad or have a bad moment in your life, just
          remember that it is only 0.0002% of your entire journey. Do not
          ruin the remaining 99.9998% of your life. Forget that moment, and
          live the rest of your life happily.”
        </p>
        <footer className="mt-6 text-sm text-muted-foreground">
          — Sanjay Saharan, Founder, CodeStudio.pro
        </footer>
        {showHomepageSubtitle && (
          <p className="mt-2 text-xs text-muted-foreground/80">
            A reminder for every student facing placement stress.
          </p>
        )}
      </blockquote>
    </div>
  );

  if (asSection) {
    return (
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{card}</div>
      </section>
    );
  }

  return card;
};
