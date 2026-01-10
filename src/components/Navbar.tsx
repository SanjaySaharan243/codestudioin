import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { UserMenu } from "@/components/UserMenu";

const navLinks = [
  { href: "/dsa-practice", label: "DSA Practice" },
  { href: "/dsa-sheets", label: "DSA Sheets" },
  { href: "/roadmaps", label: "Roadmaps" },
  { href: "/resources", label: "Resources" },
  { href: "/system-design", label: "System Design" },
  { href: "/blog", label: "Blog" },
  { href: "/premium-resources", label: "Premium Resources" },
];

export function Navbar() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 glass-panel border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded bg-gradient-to-tr from-primary to-blue-600 flex items-center justify-center text-primary-foreground font-bold font-display text-xl group-hover:rotate-12 transition-transform">
              C
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-foreground">
              Code<span className="text-primary">Studio</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "text-sm font-medium transition-colors",
                  location.pathname === link.href
                    ? "text-primary"
                    : "text-muted-foreground hover:text-primary"
                )}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://cosmofeed.com/vig/686f9aa61f8ef80013f08e66"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-primary text-primary-foreground font-bold text-sm hover:bg-foreground transition-all btn-neon"
            >
              Premium Vault
            </a>
            <UserMenu />
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center gap-3">
            <UserMenu />
            <button
              className="text-muted-foreground hover:text-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass-panel border-t border-border/50">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "block text-sm font-medium py-2 transition-colors",
                  location.pathname === link.href
                    ? "text-primary"
                    : "text-muted-foreground hover:text-primary"
                )}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://cosmofeed.com/vig/686f9aa61f8ef80013f08e66"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center px-5 py-2 rounded-full bg-primary text-primary-foreground font-bold text-sm mt-4"
            >
              Premium Vault
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
