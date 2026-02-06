import { Link } from "react-router-dom";
import { Twitter, Linkedin, Mail } from "lucide-react";

const productLinks = [
  { href: "/dsa-practice", label: "DSA Practice" },
  { href: "/roadmaps", label: "Roadmaps" },
  { href: "/dsa-sheets", label: "Company Lists" },
  { href: "/ai-tools", label: "Mock Tests" },
];

const resourceLinks = [
  { href: "/blog", label: "Blog" },
  { href: "/ats-resumes", label: "Resume Templates" },
  { href: "/interview-kits", label: "Interview Tips" },
  { href: "/premium-vault", label: "Pricing" },
];

const companyLinks = [
  { href: "/about-us", label: "About Us" },
  { href: "/contact-us", label: "Contact" },
  { href: "/terms-and-conditions", label: "Terms" },
  { href: "/privacy-policy", label: "Privacy" },
];

const socialLinks = [
  {
    href: "https://twitter.com/codestudioin",
    icon: Twitter,
    label: "Twitter",
  },
  {
    href: "https://linkedin.com/company/codestudioin",
    icon: Linkedin,
    label: "LinkedIn",
  },
  {
    href: "mailto:hello@codestudio.in",
    icon: Mail,
    label: "Email",
  },
];

export function Footer() {
  return (
    <footer className="py-12 bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Product Column */}
          <div>
            <h4 className="font-display font-bold text-foreground mb-4 uppercase tracking-wide text-sm">
              Product
            </h4>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h4 className="font-display font-bold text-foreground mb-4 uppercase tracking-wide text-sm">
              Resources
            </h4>
            <ul className="space-y-3">
              {resourceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="font-display font-bold text-foreground mb-4 uppercase tracking-wide text-sm">
              Company
            </h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div>
            <h4 className="font-display font-bold text-foreground mb-4 uppercase tracking-wide text-sm">
              Connect
            </h4>
            <ul className="space-y-3">
              {socialLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group"
                  >
                    <link.icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="https://discord.gg/codestudio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group"
                >
                  <svg
                    className="w-4 h-4 group-hover:scale-110 transition-transform"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                  </svg>
                  Discord
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-10 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            {/* Logo & Copyright */}
            <div className="flex items-center gap-3">
              <Link to="/" className="flex items-center gap-2 group">
                <div className="w-8 h-8 rounded bg-gradient-to-tr from-primary to-accent-purple flex items-center justify-center text-primary-foreground font-bold font-display text-xl group-hover:rotate-12 transition-transform">
                  C
                </div>
                <span className="font-display font-bold text-lg tracking-tight text-foreground">
                  Code<span className="text-primary">Studio</span>
                </span>
              </Link>
            </div>

            <p className="text-sm text-muted-foreground text-center">
              © 2026 CodeStudio. Built with ❤️ for Tier 2/3 students.
            </p>

            {/* Quick Legal Links */}
            <div className="flex flex-wrap justify-center gap-4 text-xs text-muted-foreground">
              <Link to="/about-us" className="hover:text-primary transition-colors">
                About
              </Link>
              <Link to="/contact-us" className="hover:text-primary transition-colors">
                Contact
              </Link>
              <Link to="/terms-and-conditions" className="hover:text-primary transition-colors">
                Terms
              </Link>
              <Link to="/privacy-policy" className="hover:text-primary transition-colors">
                Privacy
              </Link>
              <Link to="/refund-policy" className="hover:text-primary transition-colors">
                Refunds
              </Link>
              <Link to="/disclaimer" className="hover:text-primary transition-colors">
                Disclaimer
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
