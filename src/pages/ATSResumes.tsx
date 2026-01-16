import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FileText, ExternalLink, Download, CheckCircle, Star, Lock, Eye, Mail, MessageSquare, Copy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const resumeTemplates = [
  {
    title: "Classic Professional",
    description: "Clean, traditional format perfect for corporate roles",
    features: ["ATS-Optimized", "Easy to Edit", "Word & PDF"],
    url: "https://topmate.io/codestudio/1736341",
  },
  {
    title: "Modern Developer",
    description: "Tech-focused layout with skills section emphasis",
    features: ["GitHub Integration", "Projects Section", "Skills Matrix"],
    url: "https://topmate.io/codestudio/1736341",
  },
  {
    title: "FAANG Format",
    description: "Format used by candidates at top tech companies",
    features: ["Amazon Format", "Google Style", "Microsoft Ready"],
    url: "https://topmate.io/codestudio/1736341",
  },
  {
    title: "Fresher Template",
    description: "Perfect for students and recent graduates",
    features: ["Academic Focus", "Internship Ready", "Project Highlight"],
    url: "https://topmate.io/codestudio/1736341",
  },
];

// Resume Template Gallery with previews
const templateGallery = [
  {
    id: 1,
    title: "Jake's Resume (LaTeX)",
    style: "Minimal",
    format: "LaTeX",
    preview: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=300&h=400&fit=crop",
    downloadUrl: "https://github.com/jakegut/resume/blob/master/resume.tex",
    description: "Popular single-column LaTeX template used by thousands",
    color: "blue",
  },
  {
    id: 2,
    title: "Deedy Resume",
    style: "Two Column",
    format: "LaTeX",
    preview: "https://images.unsplash.com/photo-1554774853-719586f82d77?w=300&h=400&fit=crop",
    downloadUrl: "https://github.com/deedy/Deedy-Resume",
    description: "Beautiful two-column design for experienced developers",
    color: "purple",
  },
  {
    id: 3,
    title: "Software Engineer CV",
    style: "Modern",
    format: "DOCX",
    preview: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop",
    downloadUrl: "https://www.overleaf.com/latex/templates/software-engineer-resume/gqxmqsvsbdjf",
    description: "Clean single-column format for SDE roles",
    color: "green",
  },
  {
    id: 4,
    title: "Harvard Resume",
    style: "Professional",
    format: "PDF/DOCX",
    preview: "https://images.unsplash.com/photo-1586281380117-5a60ae2050cc?w=300&h=400&fit=crop",
    downloadUrl: "https://careerservices.fas.harvard.edu/resources/resume-format-guidelines/",
    description: "Official Harvard career services template",
    color: "red",
  },
  {
    id: 5,
    title: "Awesome CV",
    style: "Colorful",
    format: "LaTeX",
    preview: "https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=300&h=400&fit=crop",
    downloadUrl: "https://github.com/posquit0/Awesome-CV",
    description: "Eye-catching design with color accents",
    color: "cyan",
  },
  {
    id: 6,
    title: "Simple Resume",
    style: "Minimal",
    format: "DOCX",
    preview: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=400&fit=crop",
    downloadUrl: "https://docs.google.com/document/d/1rF1W8wnBepCULXWfU8zB2hBk8l0MkJGD",
    description: "Google Docs template - easy to customize",
    color: "yellow",
  },
  {
    id: 7,
    title: "ModernCV",
    style: "Elegant",
    format: "LaTeX",
    preview: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=400&fit=crop",
    downloadUrl: "https://www.overleaf.com/latex/templates/moderncv-cv-and-cover-letter/sttkgjcysttn",
    description: "Classic elegant design with photo support",
    color: "indigo",
  },
  {
    id: 8,
    title: "AltaCV",
    style: "Creative",
    format: "LaTeX",
    preview: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=300&h=400&fit=crop",
    downloadUrl: "https://github.com/liantze/AltaCV",
    description: "Infographic-style resume with skill bars",
    color: "pink",
  },
  {
    id: 9,
    title: "Europass CV",
    style: "Standard",
    format: "DOCX/PDF",
    preview: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=300&h=400&fit=crop",
    downloadUrl: "https://europa.eu/europass/en/create-europass-cv",
    description: "EU standard format for international jobs",
    color: "blue",
  },
  {
    id: 10,
    title: "Data Science CV",
    style: "Technical",
    format: "LaTeX",
    preview: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=400&fit=crop",
    downloadUrl: "https://www.overleaf.com/latex/templates/data-science-resume-template/hnjfqtrgbkvn",
    description: "Tailored for ML/AI/Data roles",
    color: "green",
  },
  {
    id: 11,
    title: "Canva Tech Resume",
    style: "Modern",
    format: "PNG/PDF",
    preview: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=300&h=400&fit=crop",
    downloadUrl: "https://www.canva.com/resumes/templates/",
    description: "Drag-and-drop builder with modern designs",
    color: "purple",
  },
  {
    id: 12,
    title: "GitHub Resume",
    style: "Developer",
    format: "Markdown",
    preview: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=300&h=400&fit=crop",
    downloadUrl: "https://github.com/resume/resume.github.com",
    description: "Auto-generated from your GitHub profile",
    color: "gray",
  },
  {
    id: 13,
    title: "Novoresume",
    style: "Premium",
    format: "PDF/DOCX",
    preview: "https://images.unsplash.com/photo-1586281380614-bf7844cb9c5c?w=300&h=400&fit=crop",
    downloadUrl: "https://novoresume.com/resume-templates",
    description: "ATS-friendly with content suggestions",
    color: "orange",
  },
  {
    id: 14,
    title: "Resume.io",
    style: "Professional",
    format: "PDF",
    preview: "https://images.unsplash.com/photo-1557425955-df376b5903c8?w=300&h=400&fit=crop",
    downloadUrl: "https://resume.io/resume-templates",
    description: "AI-powered resume builder",
    color: "teal",
  },
  {
    id: 15,
    title: "Zety Resume",
    style: "Creative",
    format: "PDF/DOCX",
    preview: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=400&fit=crop",
    downloadUrl: "https://zety.com/resume-templates",
    description: "20+ professional templates",
    color: "rose",
  },
];

const emailTemplates = [
  {
    id: 1,
    type: "follow-up",
    title: "Cold Email the Founders (After Applying)",
    subtitle: "Full Email Template",
    subject: "Following up on [Position] application - [Your Name]",
    body: `Hi [Founder's Name],

I hope this email finds you well. I recently applied for the [Position Title] role at [Company Name] and wanted to reach out directly to share my enthusiasm for what you're building.

[Company Name]'s approach to [specific company focus/mission] really resonates with me, particularly [mention something specific about their product, recent news, or company values]. Having worked in [relevant experience/industry], I've seen firsthand how [relevant challenge they're solving].

I'd love the opportunity to contribute to [Company Name]'s growth. My background in [2-3 key relevant skills/experiences] has prepared me to [specific value you can add]. I'm particularly excited about the possibility of [mention specific aspect of the role or company that excites you].

Would you be open to a brief conversation about how I might contribute to your team? I'm happy to work around your schedule.

Best regards,
[Your Name]
[Your Phone Number]
[LinkedIn Profile]`,
  },
  {
    id: 2,
    type: "follow-up-short",
    title: "Shorter DM Version (Under 120 Words)",
    subtitle: "After Applying - Quick Follow-up",
    subject: "Following up on [Position] application - [Your Name]",
    body: `Hi [Founder's Name],

Just applied for the [Position Title] role and wanted to reach out directly. Really impressed by [Company Name]'s work on [specific product/mission].

My background in [2 key skills] aligns well with your goals, especially [specific relevant experience]. Would love to discuss how I can contribute to your team's growth.

Open to a brief call at your convenience?

Best,
[Your Name]
[Phone] | [LinkedIn]`,
  },
  {
    id: 3,
    type: "outreach",
    title: "Direct Founder Outreach (No Prior Application)",
    subtitle: "Full Email Template",
    subject: "Exploring opportunities at [Company Name] - [Your Name]",
    body: `Hi [Founder's Name],

I hope you're doing well. I've been following [Company Name] and am genuinely impressed by [specific recent achievement, product launch, or company milestone].

As someone with experience in [your relevant field/expertise], I'm drawn to how you're [mention specific aspect of their mission or approach]. Your recent [mention something specific - funding round, product update, interview, etc.] particularly caught my attention.

I'd love to explore if there might be ways for someone with my background in [2-3 key skills/areas] to contribute to [Company Name]'s journey. I'm not reaching out about a specific role, but rather to understand if my experience in [relevant area] could be valuable as you continue scaling.

Would you be open to a brief 15-minute conversation? I'm happy to share more about my background and learn about your current priorities.

Best regards,
[Your Name]
[Your Phone Number]
[LinkedIn Profile]`,
  },
  {
    id: 4,
    type: "outreach-short",
    title: "Shorter DM Version (Under 120 Words)",
    subtitle: "Direct Outreach - No Prior Application",
    subject: "Exploring opportunities at [Company Name] - [Your Name]",
    body: `Hi [Founder's Name],

Been following [Company Name] and really impressed by [specific achievement/product]. Your approach to [mention specific aspect] caught my attention.

With my background in [2 key areas], I'd love to explore how I might contribute to your journey. Not pitching for a specific role, just curious if my experience in [relevant area] could be valuable.

Open to a brief chat?

Best,
[Your Name]
[Phone] | [LinkedIn]`,
  },
];

const tips = [
  "Keep your resume to 1 page for freshers",
  "Use action verbs like 'Developed', 'Implemented', 'Designed'",
  "Quantify achievements with numbers and percentages",
  "Include relevant keywords from the job description",
  "Use a clean, readable font like Arial or Calibri",
  "Add links to GitHub, LinkedIn, and portfolio",
];

const formatColors: Record<string, string> = {
  LaTeX: "bg-blue-500/20 text-blue-400",
  DOCX: "bg-green-500/20 text-green-400",
  "PDF/DOCX": "bg-purple-500/20 text-purple-400",
  PDF: "bg-red-500/20 text-red-400",
  Markdown: "bg-gray-500/20 text-gray-400",
  "PNG/PDF": "bg-cyan-500/20 text-cyan-400",
  "DOCX/PDF": "bg-purple-500/20 text-purple-400",
};

const ATSResumes = () => {
  const [activeTab, setActiveTab] = useState<"resumes" | "emails">("resumes");

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute top-40 right-1/3 w-96 h-96 bg-orange-500/20 blur-[120px] rounded-full animate-pulse-glow" />

        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <div className="w-16 h-16 bg-orange-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <FileText className="w-8 h-8 text-orange-400" />
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
            ATS-Friendly <span className="gradient-text">Resumes, Cold Email Templates, Email Templates & DM</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Templates that clear ATS bots + portfolio guides + cold email templates used by top candidates.
          </p>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="py-4 border-b border-border sticky top-16 bg-background/80 backdrop-blur-lg z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setActiveTab("resumes")}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeTab === "resumes"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              <FileText className="w-4 h-4 inline mr-2" />
              Resume Templates
            </button>
            <button
              onClick={() => setActiveTab("emails")}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeTab === "emails"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              <Mail className="w-4 h-4 inline mr-2" />
              Cold Email & DM Templates
            </button>
          </div>
        </div>
      </section>

      {activeTab === "resumes" && (
        <>
          {/* Free Resume Download */}
          <section className="py-12">
            <div className="max-w-4xl mx-auto px-4">
              <div className="p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-blue-600/10 border border-primary/30 text-center">
                <h2 className="text-2xl font-display font-bold text-foreground mb-4">
                  Free Resume Templates
                </h2>
                <p className="text-muted-foreground mb-6">
                  Download the exact format that landed interviews at Amazon, Google & Flipkart.
                </p>
                <a
                  href="https://topmate.io/codestudio/1736341"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon"
                >
                  <Download className="w-5 h-5" />
                  Download Free Templates
                </a>
              </div>
            </div>
          </section>

          {/* Premium Templates Grid */}
          <section className="py-12">
            <div className="max-w-7xl mx-auto px-4">
              <div className="flex items-center gap-3 mb-8">
                <Star className="w-6 h-6 text-yellow-500" />
                <h2 className="text-2xl font-display font-bold text-foreground">Premium Resume Bundles</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {resumeTemplates.map((template, idx) => (
                  <a
                    key={idx}
                    href={template.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all card-hover"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center">
                        <FileText className="w-6 h-6 text-orange-400" />
                      </div>
                      <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>

                    <h3 className="font-display font-bold text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
                      {template.title}
                    </h3>

                    <p className="text-sm text-muted-foreground mb-4">
                      {template.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {template.features.map((feature, i) => (
                        <span key={i} className="px-2 py-1 text-xs rounded-full bg-secondary text-muted-foreground">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* Template Gallery */}
          <section className="py-12 bg-secondary/20">
            <div className="max-w-7xl mx-auto px-4">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <Eye className="w-6 h-6 text-cyan-500" />
                  <h2 className="text-2xl font-display font-bold text-foreground">Template Gallery</h2>
                  <span className="px-2 py-1 text-xs rounded-full bg-cyan-500/20 text-cyan-500 font-medium">{templateGallery.length} Templates</span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {templateGallery.map((template) => (
                  <a
                    key={template.id}
                    href={template.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-2xl bg-card border border-border hover:border-primary/50 transition-all overflow-hidden card-hover"
                  >
                    {/* Preview Image */}
                    <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
                      <img
                        src={template.preview}
                        alt={template.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
                      
                      {/* Format Badge */}
                      <div className={`absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-medium ${formatColors[template.format] || 'bg-secondary text-muted-foreground'}`}>
                        {template.format}
                      </div>
                      
                      {/* Download Icon on Hover */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-background/50">
                        <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                          <Download className="w-6 h-6 text-primary-foreground" />
                        </div>
                      </div>
                    </div>

                    {/* Info */}
                    <div className="p-4">
                      <h3 className="font-display font-bold text-sm text-foreground mb-1 group-hover:text-primary transition-colors line-clamp-1">
                        {template.title}
                      </h3>
                      <p className="text-xs text-muted-foreground line-clamp-2">{template.description}</p>
                      <div className="mt-2">
                        <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">
                          {template.style}
                        </span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* Tips */}
          <section className="py-16 bg-secondary/30 border-t border-border">
            <div className="max-w-4xl mx-auto px-4">
              <h2 className="text-2xl font-display font-bold text-foreground mb-8 text-center">
                Resume Tips from Top Candidates
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {tips.map((tip, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border">
                    <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground">{tip}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {activeTab === "emails" && (
        <>
          {/* Email Templates Section */}
          <section className="py-12">
            <div className="max-w-5xl mx-auto px-4">
              <div className="flex items-center gap-3 mb-8">
                <Mail className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-display font-bold text-foreground">Cold Email & DM Templates</h2>
              </div>
              
              <p className="text-muted-foreground mb-8">
                Use these templates to reach out to founders and hiring managers directly. Personalize each template with your specific details for best results.
              </p>

              <div className="space-y-8">
                {emailTemplates.map((template) => (
                  <div
                    key={template.id}
                    className="p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          {template.type.includes("short") ? (
                            <MessageSquare className="w-5 h-5 text-blue-400" />
                          ) : (
                            <Mail className="w-5 h-5 text-orange-400" />
                          )}
                          <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                            template.type.includes("short") 
                              ? "bg-blue-500/20 text-blue-400" 
                              : "bg-orange-500/20 text-orange-400"
                          }`}>
                            {template.type.includes("short") ? "Short DM" : "Full Email"}
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-xl text-foreground">{template.title}</h3>
                        <p className="text-sm text-muted-foreground">{template.subtitle}</p>
                      </div>
                      <button
                        onClick={() => copyToClipboard(`Subject: ${template.subject}\n\n${template.body}`)}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                      >
                        <Copy className="w-4 h-4" />
                        Copy
                      </button>
                    </div>

                    <div className="space-y-4">
                      <div className="p-3 rounded-lg bg-secondary/50 border border-border">
                        <p className="text-xs text-muted-foreground mb-1">Subject Line:</p>
                        <p className="text-sm text-foreground font-medium">{template.subject}</p>
                      </div>

                      <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                        <p className="text-xs text-muted-foreground mb-2">Email Body:</p>
                        <pre className="text-sm text-foreground whitespace-pre-wrap font-sans leading-relaxed">
                          {template.body}
                        </pre>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Tips for Cold Emailing */}
              <div className="mt-12 p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-blue-600/10 border border-primary/30">
                <h3 className="font-display font-bold text-xl text-foreground mb-4">
                  💡 Pro Tips for Cold Outreach
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Always personalize - mention something specific about the company or founder</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Keep DMs under 120 words for better response rates</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Follow up once after 3-5 days if no response</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Include your LinkedIn profile for credibility</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Send emails on Tuesday-Thursday mornings for best open rates</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </>
      )}

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-orange-500/10 to-primary/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Lock className="w-12 h-12 text-primary mx-auto mb-4" />
          <h2 className="text-2xl font-display font-bold text-foreground mb-4">
            Get Premium Resume Bundle
          </h2>
          <p className="text-muted-foreground mb-6">
            10+ editable templates in Word, LaTeX & Google Docs + Cover Letter templates
          </p>
          <a
            href="https://superprofile.bio/vp/68de5f1be1910c0013a6e6b2"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon"
          >
            Get Resume Bundle - ₹99
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ATSResumes;