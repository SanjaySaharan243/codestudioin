import { useState } from "react";
import { Mail, Briefcase, Code, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      toast.error("Enter a valid email address");
      return;
    }
    setSubmitting(true);
    try {
      const { error } = await supabase
        .from("newsletter_subscribers" as any)
        .insert({ email: trimmed, source: "homepage_footer" });
      if (error) {
        if (error.code === "23505" || error.message?.includes("duplicate")) {
          toast.info("Already subscribed!");
          setSuccess(true);
        } else {
          throw error;
        }
      } else {
        setSuccess(true);
        toast.success("You're in. Check your inbox for confirmation.");
      }
      setEmail("");
    } catch (err) {
      toast.error("Could not subscribe. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-16 bg-primary/5 dark:bg-primary/[0.03]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card reveal-3d rounded-3xl p-8 md:p-10 text-center">
          <Mail className="w-10 h-10 text-primary mx-auto mb-4" />
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-3">
            Weekly placement intel, <span className="gradient-text-neon">straight to your inbox</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-6">
            DSA patterns, job alerts, interview experiences, and placement tips — every Tuesday.
            No spam. Unsubscribe anytime.
          </p>

          <div className="grid sm:grid-cols-3 gap-3 mb-7 text-sm text-left max-w-xl mx-auto">
            <div className="flex items-start gap-2"><Code className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /><span className="text-foreground/80">One DSA pattern explained with example</span></div>
            <div className="flex items-start gap-2"><Briefcase className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /><span className="text-foreground/80">Top job openings and drives</span></div>
            <div className="flex items-start gap-2"><Mail className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /><span className="text-foreground/80">Interview experience from a placed student</span></div>
          </div>

          {success ? (
            <p className="text-emerald-500 font-semibold">✓ Subscribed — check your inbox.</p>
          ) : (
            <form onSubmit={submit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                maxLength={255}
                className="flex-1 px-4 py-3 rounded-full border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-bold hover:opacity-90 transition-opacity disabled:opacity-60 inline-flex items-center justify-center gap-2"
              >
                {submitting ? <><Loader2 className="w-4 h-4 animate-spin" /> Subscribing…</> : "Subscribe free →"}
              </button>
            </form>
          )}
          <p className="text-xs text-muted-foreground mt-3">
            Join 3,200+ students already subscribed
          </p>
        </div>
      </div>
    </section>
  );
};
