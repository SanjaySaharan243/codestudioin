import { Link } from "react-router-dom";
import { AnimatedLogo } from "@/components/AnimatedLogo";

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
  { href: "https://twitter.com/codestudioin", label: "Twitter" },
  { href: "https://linkedin.com/company/codestudioin", label: "LinkedIn" },
  { href: "https://discord.gg/codestudio", label: "Discord" },
  { href: "mailto:hello@codestudio.in", label: "Email" },
];

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-10">
          {/* Logo & Tagline */}
          <div className="max-w-xs">
            <AnimatedLogo size="sm" animated={false} linkTo="/" />
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              Stay organized and boost your productivity with the all-in-one placement preparation hub.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-12 md:gap-16">
            {[
              { title: "Product", links: productLinks },
              { title: "Resources", links: resourceLinks },
              { title: "Company", links: companyLinks },
              { title: "Connect", links: socialLinks },
            ].map((section) => (
              <div key={section.title}>
                <h4 className="font-semibold text-foreground mb-4 text-sm">
                  {section.title}
                </h4>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      {link.href.startsWith("http") || link.href.startsWith("mailto") ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          to={link.href}
                          className="text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © 2026 CodeStudio. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-xs text-muted-foreground">
            <Link to="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="hover:text-primary transition-colors">Terms of Service</Link>
            <Link to="/refund-policy" className="hover:text-primary transition-colors">Refunds</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
