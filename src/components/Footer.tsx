import { Link } from "react-router-dom";
import { Twitter, Linkedin, Mail, Instagram } from "lucide-react";
import { AnimatedLogo } from "@/components/AnimatedLogo";
import { INSTAGRAM_URL } from "@/config/community";

const productLinks = [
  { href: "/dsa-practice", label: "DSA Practice" },
  { href: "/roadmaps", label: "Roadmaps" },
  { href: "/dsa-sheets", label: "Company Lists" },
  { href: "/projects", label: "Projects" },
];

const resourceLinks = [
  { href: "/assessment", label: "Assessment" },
  { href: "/ats-resumes", label: "Resume Templates" },
  { href: "/interview-kits", label: "Interview Tips" },
  { href: "/blog", label: "Blog" },
  { href: "/success-stories", label: "Success Stories" },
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
    href: "https://www.linkedin.com/in/code-studio/",
    icon: Linkedin,
    label: "LinkedIn",
  },
  {
    href: "mailto:codestudio124@gmail.com",
    icon: Mail,
    label: "Email",
  },
];

export function Footer() {
  return (
    <footer className="py-12 bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12">
          {/* Logo / About Column */}
          <div className="col-span-2 md:col-span-1">
            <AnimatedLogo size="sm" animated={false} linkTo="/" />
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              Your all-in-one placement preparation hub for B.Tech CSE students.
            </p>
          </div>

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
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-pink-500 transition-colors group"
                >
                  <Instagram className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-10 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground text-center">
              © 2026 CodeStudio. Built with love for Tier 2/3 students.
            </p>

            <div className="flex flex-wrap justify-center gap-4 text-xs text-muted-foreground">
              <Link to="/about-us" className="hover:text-primary transition-colors">About</Link>
              <Link to="/contact-us" className="hover:text-primary transition-colors">Contact</Link>
              <Link to="/terms-and-conditions" className="hover:text-primary transition-colors">Terms</Link>
              <Link to="/privacy-policy" className="hover:text-primary transition-colors">Privacy</Link>
              <Link to="/refund-policy" className="hover:text-primary transition-colors">Refunds</Link>
              <Link to="/disclaimer" className="hover:text-primary transition-colors">Disclaimer</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
