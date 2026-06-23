import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Briefcase, ExternalLink, FileText, Brain, Database, Users, Code, BookOpen, Lightbulb, Target, Zap, Award, Star, Lock } from "lucide-react";
import { CompanyInterviews } from "@/components/homepage/CompanyInterviews";
import { Leaderboard } from "@/components/homepage/Leaderboard";

// Premium Interview Kits
const premiumKits = [
  {
    title: "DSA Interview Kit",
    description: "Complete DSA preparation with patterns, problems, and solutions",
    icon: Brain,
    topics: ["Arrays", "Trees", "Graphs", "DP", "Sorting"],
    url: "https://topmate.io/codestudio/1664177",
    price: "₹149",
  },
  {
    title: "HR Interview Kit",
    description: "Common HR questions with best answers and tips",
    icon: Users,
    topics: ["Tell me about yourself", "Strengths & Weaknesses", "Salary Negotiation"],
    url: "https://topmate.io/codestudio/1746105",
    price: "₹99",
  },
  {
    title: "SQL Interview Kit",
    description: "SQL queries and database concepts for interviews",
    icon: Database,
    topics: ["Joins", "Subqueries", "Aggregations", "Indexes"],
    url: "https://topmate.io/codestudio/1831645",
    price: "₹99",
  },
  {
    title: "Aptitude Kit",
    description: "Quantitative aptitude and logical reasoning",
    icon: FileText,
    topics: ["Number System", "Probability", "Permutations", "Time & Work"],
    url: "https://superprofile.bio/vp/68de5e3ae1910c0013a6d23c",
    price: "₹79",
  },
  {
    title: "System Design Kit",
    description: "System design concepts and interview questions",
    icon: Briefcase,
    topics: ["Scalability", "Load Balancing", "Caching", "Databases"],
    url: "https://superprofile.bio/vp/68de60d7e1910c0013a70995",
    price: "₹199",
  },
  {
    title: "Complete Placement Kit",
    description: "All-in-one bundle for placement preparation",
    icon: Award,
    topics: ["DSA", "HR", "Aptitude", "Projects", "Resume"],
    url: "https://topmate.io/codestudio/1698524",
    price: "₹499",
    featured: true,
  },
];

// Free Resources
const freeResources = [
  {
    title: "LeetCode Patterns",
    description: "14 essential coding patterns for interviews",
    icon: Code,
    url: "https://hackernoon.com/14-patterns-to-ace-any-coding-interview-question-c5bb3357f6ed",
    source: "Hackernoon",
  },
  {
    title: "Top 50 HR Questions",
    description: "Most asked HR interview questions with sample answers",
    icon: Users,
    url: "https://www.indiabix.com/hr-interview/questions-and-answers/",
    source: "IndiaBix",
  },
  {
    title: "SQL Practice Problems",
    description: "Free SQL exercises with solutions",
    icon: Database,
    url: "https://www.sql-practice.com/",
    source: "SQL Practice",
  },
  {
    title: "System Design Primer",
    description: "Learn how to design large-scale systems",
    icon: Lightbulb,
    url: "https://github.com/donnemartin/system-design-primer",
    source: "GitHub",
  },
  {
    title: "Aptitude Practice",
    description: "Quantitative aptitude questions for placements",
    icon: Target,
    url: "https://www.indiabix.com/aptitude/questions-and-answers/",
    source: "IndiaBix",
  },
  {
    title: "GeeksforGeeks Interview Corner",
    description: "Company-wise interview experiences",
    icon: BookOpen,
    url: "https://www.geeksforgeeks.org/company-interview-corner/",
    source: "GFG",
  },
];

// CS Subject Notes
const csSubjects = [
  {
    title: "Operating Systems",
    topics: ["Process Management", "Memory Management", "File Systems", "Deadlocks"],
    url: "https://www.geeksforgeeks.org/operating-systems/",
    icon: Zap,
  },
  {
    title: "Database Management",
    topics: ["Normalization", "ACID Properties", "Indexing", "Transactions"],
    url: "https://www.geeksforgeeks.org/dbms/",
    icon: Database,
  },
  {
    title: "Computer Networks",
    topics: ["OSI Model", "TCP/IP", "HTTP/HTTPS", "DNS"],
    url: "https://www.geeksforgeeks.org/computer-network-tutorials/",
    icon: Code,
  },
  {
    title: "Object-Oriented Programming",
    topics: ["Encapsulation", "Inheritance", "Polymorphism", "Abstraction"],
    url: "https://www.geeksforgeeks.org/object-oriented-programming-oops-concept-in-java/",
    icon: BookOpen,
  },
];

// Video Resources
const videoResources = [
  {
    title: "Striver's DSA Playlist",
    description: "Complete DSA course with 200+ videos",
    url: "https://www.youtube.com/playlist?list=PLgUwDviBIf0oF6QL8m22w1hIDC1vJ_BHz",
    channel: "take U forward",
  },
  {
    title: "System Design by Gaurav Sen",
    description: "System design concepts explained simply",
    url: "https://www.youtube.com/playlist?list=PLMCXHnjXnTnvo6alSjVkgxV-VH6EPyvoX",
    channel: "Gaurav Sen",
  },
  {
    title: "SQL Tutorial",
    description: "Complete SQL course for beginners",
    url: "https://www.youtube.com/watch?v=HXV3zeQKqGY",
    channel: "freeCodeCamp",
  },
  {
    title: "OS by Gate Smashers",
    description: "Operating Systems for interviews",
    url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiGz9donHRrE9I3Mwn6XdP8p",
    channel: "Gate Smashers",
  },
];

// Practice Platforms
const practicePlatforms = [
  { name: "LeetCode", url: "https://leetcode.com/", description: "Best for DSA practice" },
  { name: "HackerRank", url: "https://www.hackerrank.com/", description: "Skill certifications" },
  { name: "InterviewBit", url: "https://www.interviewbit.com/", description: "Structured prep" },
  { name: "CodeSignal", url: "https://codesignal.com/", description: "Company assessments" },
  { name: "Pramp", url: "https://www.pramp.com/", description: "Mock interviews" },
  { name: "Exercism", url: "https://exercism.org/", description: "Language learning" },
];

const InterviewKits = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute top-40 left-1/3 w-96 h-96 bg-purple-500/20 blur-[120px] rounded-full animate-pulse-glow" />

        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <div className="w-16 h-16 bg-purple-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Briefcase className="w-8 h-8 text-purple-400" />
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Interview <span className="gradient-text">Kits</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Complete preparation materials for HR, Aptitude, SQL, System Design & more. Free resources + Premium bundles.
          </p>
        </div>
      </section>

      {/* Premium Kits Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <Star className="w-6 h-6 text-yellow-500" />
            <h2 className="text-2xl font-display font-bold text-foreground">Premium Interview Kits</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {premiumKits.map((kit, idx) => {
              const Icon = kit.icon;
              return (
                <a
                  key={idx}
                  href={kit.url}
                  target="_blank" rel="noopener noreferrer"
                  rel="noopener noreferrer"
                  className={`group p-6 rounded-2xl bg-card border transition-all card-hover relative ${
                    kit.featured ? 'border-primary/50 ring-2 ring-primary/20' : 'border-border hover:border-primary/50'
                  }`}
                >
                  {kit.featured && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full">
                      BEST VALUE
                    </div>
                  )}
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center">
                      <Icon className="w-6 h-6 text-purple-400" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-primary">{kit.price}</span>
                      <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  </div>

                  <h3 className="font-display font-bold text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
                    {kit.title}
                  </h3>

                  <p className="text-sm text-muted-foreground mb-4">
                    {kit.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {kit.topics.slice(0, 3).map((topic, i) => (
                      <span key={i} className="px-2 py-1 text-xs rounded-full bg-secondary text-muted-foreground">
                        {topic}
                      </span>
                    ))}
                    {kit.topics.length > 3 && (
                      <span className="px-2 py-1 text-xs rounded-full bg-secondary text-primary">
                        +{kit.topics.length - 3}
                      </span>
                    )}
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Free Resources */}
      <section className="py-12 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <Zap className="w-6 h-6 text-green-500" />
            <h2 className="text-2xl font-display font-bold text-foreground">Free Resources</h2>
            <span className="px-2 py-1 text-xs rounded-full bg-green-500/20 text-green-500 font-medium">100% FREE</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {freeResources.map((resource, idx) => {
              const Icon = resource.icon;
              return (
                <a
                  key={idx}
                  href={resource.url}
                  target="_blank" rel="noopener noreferrer"
                  rel="noopener noreferrer"
                  className="group p-6 rounded-2xl bg-card border border-border hover:border-green-500/50 transition-all card-hover"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center">
                      <Icon className="w-6 h-6 text-green-500" />
                    </div>
                    <span className="text-xs px-2 py-1 rounded-full bg-secondary text-muted-foreground">
                      {resource.source}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-foreground mb-2 group-hover:text-green-500 transition-colors">
                    {resource.title}
                  </h3>

                  <p className="text-sm text-muted-foreground">
                    {resource.description}
                  </p>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* CS Subjects */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <BookOpen className="w-6 h-6 text-blue-500" />
            <h2 className="text-2xl font-display font-bold text-foreground">Core CS Subjects</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {csSubjects.map((subject, idx) => {
              const Icon = subject.icon;
              return (
                <a
                  key={idx}
                  href={subject.url}
                  target="_blank" rel="noopener noreferrer"
                  rel="noopener noreferrer"
                  className="group p-6 rounded-2xl bg-card border border-border hover:border-blue-500/50 transition-all card-hover"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6 text-blue-500" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display font-bold text-lg text-foreground mb-2 group-hover:text-blue-500 transition-colors">
                        {subject.title}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {subject.topics.map((topic, i) => (
                          <span key={i} className="px-2 py-1 text-xs rounded-full bg-secondary text-muted-foreground">
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-blue-500 transition-colors shrink-0" />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Video Resources */}
      <section className="py-12 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <Target className="w-6 h-6 text-red-500" />
            <h2 className="text-2xl font-display font-bold text-foreground">Video Tutorials</h2>
            <span className="px-2 py-1 text-xs rounded-full bg-red-500/20 text-red-500 font-medium">YouTube</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {videoResources.map((video, idx) => (
              <a
                key={idx}
                href={video.url}
                target="_blank" rel="noopener noreferrer"
                rel="noopener noreferrer"
                className="group p-6 rounded-2xl bg-card border border-border hover:border-red-500/50 transition-all card-hover"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-display font-bold text-lg text-foreground group-hover:text-red-500 transition-colors">
                    {video.title}
                  </h3>
                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-red-500 transition-colors shrink-0" />
                </div>
                <p className="text-sm text-muted-foreground mb-2">{video.description}</p>
                <span className="text-xs text-red-500 font-medium">{video.channel}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Practice Platforms */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <Code className="w-6 h-6 text-cyan-500" />
            <h2 className="text-2xl font-display font-bold text-foreground">Practice Platforms</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {practicePlatforms.map((platform, idx) => (
              <a
                key={idx}
                href={platform.url}
                target="_blank" rel="noopener noreferrer"
                rel="noopener noreferrer"
                className="group p-4 rounded-xl bg-card border border-border hover:border-cyan-500/50 transition-all text-center card-hover"
              >
                <h3 className="font-display font-bold text-foreground mb-1 group-hover:text-cyan-500 transition-colors">
                  {platform.name}
                </h3>
                <p className="text-xs text-muted-foreground">{platform.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-primary/10 to-purple-600/10 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Lock className="w-12 h-12 text-primary mx-auto mb-4" />
          <h2 className="text-2xl font-display font-bold text-foreground mb-4">
            Get All Interview Kits
          </h2>
          <p className="text-muted-foreground mb-6">
            Complete placement bundle with everything you need - DSA, HR, Aptitude, System Design & more.
          </p>
          <a
            href="https://cosmofeed.com/vig/686f9aa61f8ef80013f08e66"
            target="_blank" rel="noopener noreferrer"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon"
          >
            Unlock Premium Vault
          </a>
        </div>
      </section>

      {/* Company Interview Experiences */}
      <CompanyInterviews />

      {/* Leaderboard */}
      <Leaderboard />

      <Footer />
    </div>
  );
};

export default InterviewKits;
