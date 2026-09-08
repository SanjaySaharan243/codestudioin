import { useMemo } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Crown,
  Sparkles,
  Target,
  Trophy,
  Users,
  Zap,
  ChevronRight,
  Lock,
} from "lucide-react";
import { getSyllabusById } from "@/data/courseSyllabi";
import { getCourseById } from "@/data/courseData";
import { PRICING, formatPrice } from "@/config/pricing";
import { useAuth } from "@/contexts/AuthContext";
import { Seo, breadcrumbLd, SITE_URL } from "@/components/Seo";
import { courseLd } from "@/components/JsonLd";
import { CourseSeoContentSection } from "@/components/CourseSeoContent";
import { getSeoSpec } from "@/data/seoMeta";

const gradients: Record<string, string> = {
  amber: "from-amber-500/20 via-orange-500/10 to-transparent",
  blue: "from-blue-500/20 via-cyan-500/10 to-transparent",
  purple: "from-purple-500/20 via-fuchsia-500/10 to-transparent",
  green: "from-emerald-500/20 via-teal-500/10 to-transparent",
  rose: "from-rose-500/20 via-pink-500/10 to-transparent",
  pink: "from-pink-500/20 via-rose-500/10 to-transparent",
};
const rings: Record<string, string> = {
  amber: "ring-amber-500/30 text-amber-500",
  blue: "ring-blue-500/30 text-blue-500",
  purple: "ring-purple-500/30 text-purple-500",
  green: "ring-emerald-500/30 text-emerald-500",
  rose: "ring-rose-500/30 text-rose-500",
  pink: "ring-pink-500/30 text-pink-500",
};

const CourseSyllabus = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { isPremium, isOwner } = useAuth();

  const syllabus = useMemo(() => (courseId ? getSyllabusById(courseId) : undefined), [courseId]);
  const course = useMemo(() => (courseId ? getCourseById(courseId) : undefined), [courseId]);

  if (!syllabus || !course) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-3xl mx-auto pt-32 pb-20 px-4 text-center">
          <h1 className="text-3xl font-bold mb-3">Syllabus not found</h1>
          <p className="text-muted-foreground mb-6">We couldn't find a syllabus for this course.</p>
          <Link to="/premium-vault" className="text-primary underline">Back to Premium Vault</Link>
        </div>
        <Footer />
      </div>
    );
  }

  const color = course.categoryColor || "blue";
  const totalTopics = syllabus.modules.reduce((s, m) => s + m.topics.length, 0);
  const totalQuizzes = syllabus.modules.filter((m) => m.quiz).length;
  const yearly = PRICING.premium.yearly;

  const handleUnlock = () => {
    if (isPremium || isOwner) {
      navigate(`/vault/course/${course.id}`);
    } else {
      navigate("/premium-vault");
    }
  };

  const seoDescription = `${course.title} syllabus — ${syllabus.modules.length} modules, ${totalTopics} topics and ${totalQuizzes} quizzes, built for placement interviews.`;


  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={getSeoSpec(`/syllabus/${course.id}`)?.title ?? `${course.title} Syllabus & Course Curriculum | CodeStudio`}
        description={getSeoSpec(`/syllabus/${course.id}`)?.description ?? seoDescription}
        path={`/syllabus/${course.id}`}
        jsonLd={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Premium Vault", path: "/premium-vault" },
            { name: `${course.title} Syllabus`, path: `/syllabus/${course.id}` },
          ]),
          courseLd({
            name: course.title,
            description: seoDescription,
            url: `${SITE_URL}/syllabus/${course.id}`,
            modules: syllabus.modules.map((m) => m.title),
          }),
        ]}
      />
      <Navbar />

      {/* Hero */}
      <section className={`relative pt-28 pb-14 bg-gradient-to-b ${gradients[color]}`}>
        <div className="absolute inset-0 pointer-events-none opacity-40">
          <div className="absolute top-20 left-1/4 w-80 h-80 bg-primary/20 blur-[120px] rounded-full" />
          <div className="absolute top-40 right-1/4 w-80 h-80 bg-purple-500/20 blur-[120px] rounded-full" />
        </div>
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <Link
            to="/premium-vault"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Premium Vault
          </Link>

          <div className="grid lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold mb-4">
                <Crown className="w-3.5 h-3.5" /> Premium Course Syllabus
              </div>
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-3 leading-tight">
                {course.title}
              </h1>
              <p className="text-xl text-muted-foreground mb-4">
                Condensed Placement Preparation Syllabus
              </p>
              <p className="text-base text-muted-foreground mb-6 max-w-2xl">
                {syllabus.tagline || `${course.category} • Placement-focused, pattern-first curriculum`}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                <Badge variant="outline" className={`ring-1 ${rings[color]} bg-background/60`}>
                  {syllabus.modules.length} Modules
                </Badge>
                <Badge variant="outline" className={`ring-1 ${rings[color]} bg-background/60`}>
                  {totalTopics} Topics
                </Badge>
                <Badge variant="outline" className={`ring-1 ${rings[color]} bg-background/60`}>
                  {totalQuizzes} {course.id === "dsa-quick-revision" ? "Drills" : "Quizzes"}
                </Badge>
                <Badge variant="outline" className={`ring-1 ${rings[color]} bg-background/60`}>
                  {course.category}
                </Badge>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button size="lg" className="btn-neon neon-glow" onClick={handleUnlock}>
                  {isPremium || isOwner ? (
                    <>Start Learning <ArrowRight className="w-4 h-4 ml-2" /></>
                  ) : (
                    <>Unlock Full Course <Lock className="w-4 h-4 ml-2" /></>
                  )}
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => document.getElementById("modules")?.scrollIntoView({ behavior: "smooth" })}
                >
                  <BookOpen className="w-4 h-4 mr-2" /> View Modules
                </Button>
              </div>
            </div>

            {/* Right rail: pricing tease */}
            <aside className="lg:sticky lg:top-24">
              <div className="rounded-2xl border border-purple-500/40 bg-gradient-to-br from-purple-500/5 via-card/80 to-fuchsia-500/5 backdrop-blur-xl p-6 shadow-lg">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <span className="text-xs font-semibold text-purple-400 uppercase tracking-wide">
                    💎 Pro Lifetime · Best Value
                  </span>
                </div>
                <div className="mb-4">
                  <div className="text-sm font-semibold text-foreground mb-1">Pro Lifetime</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-purple-400">{formatPrice(PRICING.plans.proLifetime.discounted)}</span>
                    <span className="text-sm text-muted-foreground line-through">
                      {formatPrice(PRICING.plans.proLifetime.original)}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">One-time · forever access to all 14 placement courses</p>
                </div>
                <ul className="space-y-2 text-sm mb-5">
                  {[
                    "DSA — Condensed + Quick Revision",
                    "SQL, OS, DBMS, CN, OOP",
                    "LLD + HLD (System Design)",
                    "Logical Reasoning, Quant, Verbal",
                    "HR Interview + Company-Specific Tracks",
                    "All 14 structured courses · lifetime",
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full" size="lg" onClick={handleUnlock}>
                  {isPremium || isOwner ? "Open Course" : "Unlock Now"}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <p className="text-[11px] text-center text-muted-foreground mt-3">
                  Join 1,200+ students who upgraded this month
                </p>
              </div>

            </aside>
          </div>
        </div>
      </section>

      {/* Ideal For */}
      {syllabus.idealFor.length > 0 && (
        <section className="py-12">
          <div className="max-w-6xl mx-auto px-4">
            <div className="rounded-2xl border border-border bg-card/60 p-6 md:p-8">
              <div className="flex items-center gap-2 mb-4">
                <Target className={`w-5 h-5 ${rings[color].split(" ")[1]}`} />
                <h2 className="text-xl font-display font-bold">Ideal For</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                {syllabus.idealFor.map((it, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-secondary/40">
                    <div className={`p-1.5 rounded-md bg-primary/10 ${rings[color].split(" ")[1]}`}>
                      <Users className="w-4 h-4" />
                    </div>
                    <span className="text-sm text-foreground">{it}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Modules */}
      <section id="modules" className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-3">
              Module-Wise <span className="gradient-text">Curriculum</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A concise, placement-focused syllabus — covers every key concept without overloading.
            </p>
          </div>

          <div className="space-y-5">
            {syllabus.modules.map((m) => (
              <div
                key={m.n}
                className={`rounded-2xl border border-border bg-card/70 backdrop-blur-xl overflow-hidden hover:shadow-xl transition-shadow`}
              >
                <div className={`px-6 py-4 border-b border-border bg-gradient-to-r ${gradients[color]} flex items-center gap-4`}>
                  <div className={`w-11 h-11 rounded-xl bg-background/70 border border-border flex items-center justify-center font-bold text-lg ${rings[color].split(" ")[1]}`}>
                    {m.n}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Module {m.n}
                    </p>
                    <h3 className="text-lg md:text-xl font-display font-bold text-foreground truncate">
                      {m.title}
                    </h3>
                  </div>
                  <Badge variant="outline" className="hidden sm:inline-flex text-xs">
                    {m.topics.length} topics{m.quiz ? " + assessment" : ""}
                  </Badge>
                </div>

                <div className="p-6">
                  <ul className="grid md:grid-cols-2 gap-x-6 gap-y-2.5">
                    {m.topics.map((t, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm">
                        <ChevronRight className={`w-4 h-4 mt-0.5 shrink-0 ${rings[color].split(" ")[1]}`} />
                        <span className="text-foreground/90 leading-relaxed">{t}</span>
                      </li>
                    ))}
                  </ul>
                  {m.quiz && (
                    <div className="mt-4 pt-4 border-t border-border flex items-center gap-2 text-sm">
                      <Trophy className="w-4 h-4 text-amber-500" />
                      <span className="text-muted-foreground">{m.quiz}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes / Why */}
      <section className="py-12 bg-secondary/20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { icon: Zap, title: "Pattern-First", desc: "Learn recurring patterns, not one-off tricks — the fastest path to solving new problems." },
              { icon: Trophy, title: "Placement-Ready", desc: "Every module ends with an assessment or drill mapped to the way rounds are actually run." },
              { icon: Sparkles, title: "AI-Assisted", desc: "Unlimited AI Tutor, Mock Interviews and Resume Review are included with your subscription." },
            ].map((f) => (
              <div key={f.title} className="rounded-2xl border border-border bg-card p-6">
                <f.icon className={`w-6 h-6 mb-3 ${rings[color].split(" ")[1]}`} />
                <h3 className="font-display font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 via-purple-500/5 to-transparent p-8 md:p-12 text-center">
            <Crown className="w-10 h-10 text-primary mx-auto mb-4" />
            <h2 className="text-2xl md:text-4xl font-display font-bold mb-3">
              Unlock <span className="gradient-text">{course.title}</span> and 13 more courses
            </h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              One subscription. Every structured course, every AI tool, every private update — for a full year.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Button size="lg" className="btn-neon neon-glow" onClick={handleUnlock}>
                {isPremium || isOwner ? "Open This Course" : "Unlock Full Access"}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Link to="/premium-vault">
                <Button size="lg" variant="outline">See all 14 courses</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CourseSeoContentSection
        id={course.id}
        courseTitle={course.title}
        moduleTitles={syllabus.modules.map((m) => m.title)}
        tier="premium"
      />

      <Footer />

    </div>
  );
};

export default CourseSyllabus;
