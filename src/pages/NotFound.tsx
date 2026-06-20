import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Home, BookOpen, FileText, Crown, Search } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
    document.title = "Page not found · CodeStudio";
  }, [location.pathname]);

  const quickLinks = [
    { to: "/", label: "Home", icon: Home },
    { to: "/dsa-practice", label: "DSA Practice", icon: BookOpen },
    { to: "/roadmaps", label: "Roadmaps", icon: Search },
    { to: "/blog", label: "Blog", icon: FileText },
    { to: "/premium-vault", label: "Premium Vault", icon: Crown },
  ];

  return (
    <main className="flex min-h-[80dvh] items-center justify-center px-4 py-16">
      <div className="max-w-2xl w-full text-center">
        <p className="text-sm font-semibold text-primary mb-4 tracking-wide uppercase">Error 404</p>
        <h1 className="text-5xl md:text-6xl font-display font-bold text-foreground mb-4">
          We couldn’t find that page
        </h1>
        <p className="text-lg text-muted-foreground mb-2">
          The page <code className="px-2 py-0.5 rounded bg-secondary text-foreground text-sm">{location.pathname}</code> doesn’t exist or has moved.
        </p>
        <p className="text-base text-muted-foreground mb-8">
          Try one of the popular sections below or head back home.
        </p>

        <div className="flex flex-wrap gap-3 justify-center mb-10">
          {quickLinks.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-border bg-card hover:border-primary hover:text-primary transition-colors text-sm font-medium"
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
              <span>{label}</span>
            </Link>
          ))}
        </div>

        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl btn-gradient text-white font-semibold"
        >
          <Home className="w-4 h-4" aria-hidden="true" />
          Return to Home
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
