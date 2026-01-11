import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { 
  Crown, 
  FileSpreadsheet, 
  BookOpen, 
  Github, 
  Briefcase, 
  FileText, 
  MessageCircle,
  Bell,
  Download,
  ExternalLink,
  Sparkles,
  Calendar,
  Zap
} from "lucide-react";
import { Link } from "react-router-dom";

const premiumResources = [
  {
    title: "DSA Sheets & Roadmaps",
    description: "FAANG-style DSA sheets, Blind 75, and company-wise questions",
    icon: FileSpreadsheet,
    href: "/dsa-sheets",
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
  },
  {
    title: "Premium Courses",
    description: "Access to paid courses from top instructors - FREE for you",
    icon: BookOpen,
    href: "/resources",
    color: "text-purple-400",
    bgColor: "bg-purple-500/10",
  },
  {
    title: "Projects with Code",
    description: "Resume-ready projects with complete GitHub repositories",
    icon: Github,
    href: "/projects",
    color: "text-green-400",
    bgColor: "bg-green-500/10",
  },
  {
    title: "Interview Kits",
    description: "HR, Aptitude, SQL & System Design prep kits",
    icon: Briefcase,
    href: "/interview-kits",
    color: "text-orange-400",
    bgColor: "bg-orange-500/10",
  },
  {
    title: "ATS Resumes",
    description: "Templates that pass ATS bots + portfolio guides",
    icon: FileText,
    href: "/ats-resumes",
    color: "text-pink-400",
    bgColor: "bg-pink-500/10",
  },
  {
    title: "Private Q&A",
    description: "Exclusive Telegram community access for doubts",
    icon: MessageCircle,
    href: "/private-qa",
    color: "text-cyan-400",
    bgColor: "bg-cyan-500/10",
  },
  {
    title: "Hiring Alerts",
    description: "Real-time internship & off-campus job notifications",
    icon: Bell,
    href: "/hiring-alerts",
    color: "text-yellow-400",
    bgColor: "bg-yellow-500/10",
  },
  {
    title: "Core CS Notes",
    description: "OS, DBMS, CN, OOP comprehensive notes",
    icon: Download,
    href: "/core-cs",
    color: "text-indigo-400",
    bgColor: "bg-indigo-500/10",
  },
];

const Dashboard = () => {
  const { userProfile } = useAuth();

  const getPlanBadge = () => {
    switch (userProfile?.plan) {
      case "monthly":
        return { text: "Student Booster", color: "bg-blue-500", icon: Zap };
      case "yearly":
        return { text: "Ultimate Booster", color: "bg-primary", icon: Sparkles };
      case "lifetime":
        return { text: "Lifetime Member", color: "bg-gradient-to-r from-amber-500 to-orange-500", icon: Crown };
      default:
        return { text: "Free", color: "bg-secondary", icon: null };
    }
  };

  const badge = getPlanBadge();
  const BadgeIcon = badge.icon;

  const formatDate = (date: Date | null) => {
    if (!date) return "N/A";
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(date);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/20 blur-[150px] rounded-full animate-pulse-glow" />

        <div className="max-w-6xl mx-auto px-4 relative z-10">
          {/* Welcome Card */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-card to-secondary/50 border border-border mb-12">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="flex items-center gap-4">
                {userProfile?.photo ? (
                  <img
                    src={userProfile.photo}
                    alt={userProfile.name || "User"}
                    className="w-16 h-16 rounded-full border-2 border-primary"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-2xl font-bold text-primary">
                    {userProfile?.name?.charAt(0) || userProfile?.email?.charAt(0) || "U"}
                  </div>
                )}
                <div>
                  <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground">
                    Welcome back, {userProfile?.name?.split(" ")[0] || "Student"}! 👋
                  </h1>
                  <p className="text-muted-foreground">{userProfile?.email}</p>
                </div>
              </div>

              <div className="flex flex-col items-start md:items-end gap-2">
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${badge.color} text-white text-sm font-bold`}>
                  {BadgeIcon && <BadgeIcon className="w-4 h-4" />}
                  {badge.text}
                </div>
                {userProfile?.plan && userProfile.plan !== "lifetime" && userProfile.planExpiry && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    Expires: {formatDate(userProfile.planExpiry)}
                  </div>
                )}
                {userProfile?.plan === "lifetime" && (
                  <p className="text-sm text-amber-400 font-medium">Forever Access ✨</p>
                )}
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div className="p-4 rounded-xl bg-card border border-border text-center">
              <p className="text-3xl font-bold text-primary">500+</p>
              <p className="text-sm text-muted-foreground">DSA Problems</p>
            </div>
            <div className="p-4 rounded-xl bg-card border border-border text-center">
              <p className="text-3xl font-bold text-green-400">100+</p>
              <p className="text-sm text-muted-foreground">Projects</p>
            </div>
            <div className="p-4 rounded-xl bg-card border border-border text-center">
              <p className="text-3xl font-bold text-purple-400">50+</p>
              <p className="text-sm text-muted-foreground">Courses</p>
            </div>
            <div className="p-4 rounded-xl bg-card border border-border text-center">
              <p className="text-3xl font-bold text-orange-400">20+</p>
              <p className="text-sm text-muted-foreground">Resume Templates</p>
            </div>
          </div>

          {/* Premium Resources Grid */}
          <div className="mb-8">
            <h2 className="text-2xl font-display font-bold text-foreground mb-6">
              Your Premium Resources
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {premiumResources.map((resource) => {
                const IconComponent = resource.icon;
                return (
                  <Link
                    key={resource.title}
                    to={resource.href}
                    className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
                  >
                    <div className={`w-12 h-12 ${resource.bgColor} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <IconComponent className={`w-6 h-6 ${resource.color}`} />
                    </div>
                    <h3 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {resource.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {resource.description}
                    </p>
                    <div className="mt-4 flex items-center gap-1 text-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      Access Now <ExternalLink className="w-4 h-4" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-primary/10 to-blue-600/10 border border-primary/30">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-foreground mb-1">
                  Need Help with Your Prep?
                </h3>
                <p className="text-muted-foreground">
                  Join our exclusive Telegram community for doubt solving and placement tips.
                </p>
              </div>
              <a
                href="https://t.me/your_telegram_link"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon whitespace-nowrap"
              >
                <MessageCircle className="w-5 h-5" />
                Join Telegram
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Dashboard;
