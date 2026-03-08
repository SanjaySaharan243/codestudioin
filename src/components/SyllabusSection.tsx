import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ExternalLink, Rocket, BookOpen, Zap, Monitor, Code, 
  Database, Globe, Puzzle, Calculator, MessageCircle, FileText,
  type LucideIcon
} from "lucide-react";

interface SyllabusCard {
  icon: LucideIcon;
  title: string;
  description: string;
  stats: { label: string; value: string }[];
  color: string;
  bgColor: string;
}

interface SyllabusTab {
  id: string;
  label: string;
  tagline: string;
  cards: SyllabusCard[];
}

const syllabusData: SyllabusTab[] = [
  {
    id: "dsa",
    label: "DSA Mastery",
    tagline: "Master DSA with structured roadmaps, 1000+ problems, and clear explanations to crack coding interviews faster.",
    cards: [
      {
        icon: Rocket,
        title: "DSA",
        description: "Designed for beginners as well as experts to prepare DSA.",
        stats: [
          { label: "Topics", value: "19+" },
          { label: "Contests", value: "16+" },
          { label: "Problems", value: "474+" },
        ],
        color: "text-sky-500",
        bgColor: "bg-sky-500/10",
      },
      {
        icon: BookOpen,
        title: "DSA (Concept Revision)",
        description: "For people looking to study concepts for similar problems.",
        stats: [
          { label: "Topics", value: "40+" },
          { label: "Problems", value: "199+" },
        ],
        color: "text-violet-500",
        bgColor: "bg-violet-500/10",
      },
      {
        icon: Zap,
        title: "DSA (Quick Revision)",
        description: "Bump up your last moment confidence with quick revision.",
        stats: [
          { label: "Topics", value: "10+" },
          { label: "Problems", value: "79+" },
        ],
        color: "text-amber-500",
        bgColor: "bg-amber-500/10",
      },
      {
        icon: Database,
        title: "SQL + DE Foundations",
        description: "Master SQL and data engineering concepts for technical interviews.",
        stats: [
          { label: "Topics", value: "106+" },
          { label: "Quiz", value: "16+" },
          { label: "Problems", value: "87+" },
        ],
        color: "text-emerald-500",
        bgColor: "bg-emerald-500/10",
      },
    ],
  },
  {
    id: "design",
    label: "Design Simplified",
    tagline: "Master low-level design patterns and system architecture.",
    cards: [
      {
        icon: Monitor,
        title: "Low Level Design (LLD)",
        description: "Master low-level design patterns and system architecture.",
        stats: [
          { label: "Topics", value: "13+" },
          { label: "Problems", value: "61+" },
        ],
        color: "text-rose-500",
        bgColor: "bg-rose-500/10",
      },
      {
        icon: Code,
        title: "OOPS",
        description: "Learn object-oriented programming principles and design patterns.",
        stats: [
          { label: "Topics", value: "6+" },
          { label: "Quizzes", value: "18+" },
          { label: "Problems", value: "52+" },
        ],
        color: "text-indigo-500",
        bgColor: "bg-indigo-500/10",
      },
    ],
  },
  {
    id: "corecs",
    label: "Core CS Fundamentals",
    tagline: "Build strong foundations in computer science.",
    cards: [
      {
        icon: Monitor,
        title: "Operating Systems",
        description: "Master OS concepts for technical interviews.",
        stats: [
          { label: "Topics", value: "9+" },
          { label: "Quiz", value: "9+" },
          { label: "Chapters", value: "63+" },
        ],
        color: "text-blue-500",
        bgColor: "bg-blue-500/10",
      },
      {
        icon: Database,
        title: "Database Management",
        description: "Learn SQL and database design principles.",
        stats: [
          { label: "Topics", value: "14+" },
          { label: "Quiz", value: "14+" },
          { label: "Chapters", value: "108+" },
        ],
        color: "text-teal-500",
        bgColor: "bg-teal-500/10",
      },
      {
        icon: Globe,
        title: "Computer Networks",
        description: "Learn computer networks concepts.",
        stats: [
          { label: "Topics", value: "10+" },
          { label: "Quiz", value: "10+" },
          { label: "Chapters", value: "50+" },
        ],
        color: "text-cyan-500",
        bgColor: "bg-cyan-500/10",
      },
    ],
  },
  {
    id: "aptitude",
    label: "Aptitude Accelerator",
    tagline: "Boost your problem-solving speed.",
    cards: [
      {
        icon: Puzzle,
        title: "Logical Reasoning",
        description: "Improve your logical thinking and problem solving.",
        stats: [
          { label: "Topics", value: "13+" },
          { label: "Problems", value: "840+" },
        ],
        color: "text-orange-500",
        bgColor: "bg-orange-500/10",
      },
      {
        icon: Calculator,
        title: "Quantitative Aptitude",
        description: "Master aptitude questions for placement tests.",
        stats: [
          { label: "Topics", value: "25+" },
          { label: "Problems", value: "1500+" },
        ],
        color: "text-pink-500",
        bgColor: "bg-pink-500/10",
      },
      {
        icon: MessageCircle,
        title: "Verbal Ability",
        description: "Enhance your verbal and communication skills.",
        stats: [
          { label: "Topics", value: "8+" },
          { label: "Problems", value: "480+" },
        ],
        color: "text-purple-500",
        bgColor: "bg-purple-500/10",
      },
      {
        icon: FileText,
        title: "Mock Test",
        description: "Practice with comprehensive mock tests.",
        stats: [
          { label: "Topics", value: "3+" },
          { label: "Quizzes", value: "60+" },
          { label: "Problems", value: "1500+" },
        ],
        color: "text-red-500",
        bgColor: "bg-red-500/10",
      },
    ],
  },
];

export function SyllabusSection() {
  const [activeTab, setActiveTab] = useState("dsa");

  const activeData = syllabusData.find((t) => t.id === activeTab)!;

  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            What You'll Get After{" "}
            <span className="text-primary">Subscription</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Structured learning paths covering DSA, System Design, Core CS, and
            Aptitude — everything you need to crack any tech interview.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {syllabusData.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tagline */}
        <AnimatePresence mode="wait">
          <motion.p
            key={activeTab + "-tagline"}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="text-center text-muted-foreground mb-10 max-w-xl mx-auto"
          >
            {activeData.tagline}
          </motion.p>
        </AnimatePresence>

        {/* Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {activeData.cards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08, duration: 0.3 }}
                  className="group relative rounded-2xl border border-border bg-card p-6 hover:shadow-xl hover:border-primary/30 hover:-translate-y-1 transition-all duration-300"
                >
                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-xl ${card.bgColor} flex items-center justify-center mb-4`}
                  >
                    <Icon className={`w-6 h-6 ${card.color}`} />
                  </div>

                  {/* Title */}
                  <h3 className="font-bold text-foreground text-lg mb-2 group-hover:text-primary transition-colors">
                    {card.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                    {card.description}
                  </p>

                  {/* Stats */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {card.stats.map((stat) => (
                      <span
                        key={stat.label}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-secondary text-xs font-medium text-foreground"
                      >
                        <span className="text-primary font-bold">
                          {stat.value}
                        </span>{" "}
                        {stat.label}
                      </span>
                    ))}
                  </div>

                  {/* View Syllabus */}
                  <button className="flex items-center gap-1.5 text-sm font-medium text-primary hover:underline transition-colors">
                    View Syllabus
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}