import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MessageCircle, Users, Zap, Shield, ExternalLink } from "lucide-react";

const features = [
  {
    icon: MessageCircle,
    title: "Ask Any Doubt",
    description: "Get answers to your DSA, System Design, and career questions",
  },
  {
    icon: Users,
    title: "Community Support",
    description: "Connect with 700+ students preparing for placements",
  },
  {
    icon: Zap,
    title: "Quick Responses",
    description: "Get responses within hours, not days",
  },
  {
    icon: Shield,
    title: "Expert Guidance",
    description: "Learn from students who cracked top companies",
  },
];

const faqs = [
  {
    q: "How do I join the community?",
    a: "Purchase any premium plan and you'll get instant access to our private Telegram group.",
  },
  {
    q: "What kind of questions can I ask?",
    a: "Anything related to DSA, placements, resume reviews, project guidance, and career advice.",
  },
  {
    q: "How quickly will I get responses?",
    a: "Most questions are answered within a few hours by community members or mentors.",
  },
  {
    q: "Is there a limit on questions?",
    a: "No limits! Ask as many questions as you need.",
  },
];

const PrivateQA = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute top-40 left-1/2 w-96 h-96 bg-pink-500/20 blur-[120px] rounded-full animate-pulse-glow" />

        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <div className="w-16 h-16 bg-pink-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <MessageCircle className="w-8 h-8 text-pink-400" />
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Private <span className="gradient-text">Q&A</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Ask doubts directly inside our exclusive Telegram community.
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-card border border-border text-center"
                >
                  <div className="w-12 h-12 bg-pink-500/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-pink-400" />
                  </div>
                  <h3 className="font-display font-bold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="p-8 rounded-2xl bg-gradient-to-br from-pink-500/10 to-purple-600/10 border border-pink-500/30 text-center">
            <h2 className="text-2xl font-display font-bold text-foreground mb-4">
              Join Our Exclusive Community
            </h2>
            <p className="text-muted-foreground mb-6">
              Get priority access to mentors and connect with fellow aspirants.
            </p>
            <a
              href="https://cosmofeed.com/vig/686f9aa61f8ef80013f08e66"
              target="_blank" rel="noopener noreferrer"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon"
            >
              Get Community Access
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-secondary/30 border-t border-border">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-display font-bold text-foreground mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="p-6 rounded-xl bg-card border border-border">
                <h3 className="font-display font-semibold text-foreground mb-2">
                  {faq.q}
                </h3>
                <p className="text-sm text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PrivateQA;
