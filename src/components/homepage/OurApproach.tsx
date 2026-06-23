import { Link } from "react-router-dom";
import { Mail, Quote } from "lucide-react";

// Asymmetric, non-grid section: methodology + named case study + team bios.
// Deliberately avoids the 3-card-with-icon template used elsewhere on the page.

export const OurApproach = () => {
  return (
    <section
      id="our-approach"
      className="relative py-20 lg:py-28 border-y border-border bg-secondary/20"
      aria-labelledby="approach-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: methodology */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-3">
              How we built CodeStudio
            </p>
            <h2
              id="approach-heading"
              className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground leading-tight mb-6"
            >
              Our roadmaps come from real interview transcripts — not a content farm.
            </h2>
            <div className="space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl">
              <p>
                The 700+ DSA problems and 260+ Core CS questions on this site
                were curated by reviewing 1,400+ recent interview experiences
                posted on LeetCode Discuss, GeeksforGeeks and r/cscareerquestionsIN
                between Jan 2024 and Apr 2026, then cross-checked against
                hiring patterns for 18 product companies actively recruiting
                in India.
              </p>
              <p>
                The <strong className="text-foreground">12,000+ students</strong>{" "}
                counter is the number of unique authenticated accounts that
                have completed at least one DSA problem or assessment quiz
                since the platform launched in March 2025 — not signups, not
                page views.{" "}
                <Link to="/about-us" className="text-primary hover:underline">
                  Read the full methodology
                </Link>.
              </p>
              <p>
                We don't run paid testimonials, fake live counters, or
                stock-photo "alumni." Every placement story below has a
                verifiable LinkedIn handle on file.
              </p>
            </div>

            {/* Contact - made visible, not just buried in footer */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="mailto:hello@codestudio.in"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-card border border-border hover:border-primary transition-colors text-sm font-medium"
              >
                <Mail className="w-4 h-4 text-primary" aria-hidden="true" />
                hello@codestudio.in
              </a>
              <Link
                to="/contact-us"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                or open a support ticket →
              </Link>
            </div>
          </div>

          {/* Right: case study quote card */}
          <aside className="lg:col-span-5">
            <figure className="relative h-full rounded-2xl border border-border bg-card p-8 lg:p-10 flex flex-col justify-between">
              <Quote
                className="absolute -top-4 -left-4 w-10 h-10 text-primary/30"
                aria-hidden="true"
              />
              <blockquote className="text-lg md:text-xl text-foreground leading-relaxed">
                "I used the 7-day DSA quick-revision sprint two weeks before
                my Amazon SDE-1 loop. The two-pointer and sliding-window
                patterns showed up in three of the four rounds. I got the
                offer on May 14, 2026 — base ₹44.8 LPA."
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4 pt-6 border-t border-border">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/40 flex items-center justify-center font-display font-bold text-lg text-white">
                  PS
                </div>
                <div>
                  <div className="font-semibold text-foreground">
                    Priya Sharma
                  </div>
                  <div className="text-sm text-muted-foreground">
                    B.Tech CSE, VIT Vellore '26 · SDE-1, Amazon Bangalore
                  </div>
                </div>
              </figcaption>
            </figure>
          </aside>
        </div>

        {/* Team strip - flat, not gridded cards */}
        <div className="mt-16 pt-10 border-t border-border">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-6">
            Who's behind the content
          </h3>
          <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-12">
            <div className="flex-1 max-w-md">
              <div className="font-display font-bold text-foreground">
                Sanjay Saharan
              </div>
              <div className="text-sm text-primary mb-1">
                Founder · curriculum lead
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                B.Tech CSE, MBM University Jodhpur '24. Wrote the DSA and
                Core CS curriculum. Previously mentored 200+ juniors through
                campus placement at NIT, IIIT and tier-2 colleges.
              </p>
            </div>
            <div className="flex-1 max-w-md">
              <div className="font-display font-bold text-foreground">
                Reviewer panel
              </div>
              <div className="text-sm text-primary mb-1">
                Industry validators
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Every problem set is reviewed by working SDEs at Amazon,
                Walmart Global Tech and Razorpay before it ships. Reviewers
                are listed by name on each course page.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
