import { useState } from "react";
import { Copy, Check, FileText } from "lucide-react";
import { toast } from "sonner";

const SAMPLE_PROJECTS = `ARJUN MEHTA
arjun.mehta@gmail.com | +91-98765-43210 | Pune, MH
linkedin.com/in/arjunmehta | github.com/arjunmehta

OBJECTIVE
Final-year B.Tech CSE student (2026 passout) seeking SDE role. Built 3 full-stack
projects; proficient in Java, React, and SQL.

TECHNICAL SKILLS
Languages: Java, Python, C++, JavaScript
Frameworks: React, Node.js, Spring Boot
Databases: MySQL, MongoDB
Tools: Git, Docker, Postman, VS Code

PROJECTS
Library Management System | Java, Spring Boot, MySQL                Jan 2026
- Designed REST APIs for book inventory (CRUD) serving 300+ users
- Reduced query response time by 40% via indexed MySQL tables
- GitHub: github.com/arjunmehta/library-system

Expense Tracker | React, Firebase                                   Aug 2025
- Built real-time budget dashboard with Google OAuth login
- Deployed on Vercel; 200+ active users in beta

EDUCATION
B.Tech - Computer Science Engineering                                2022-2026
Pune Institute of Computer Technology - CGPA: 8.6

CERTIFICATIONS
Java SE 11 Developer | Oracle | 2025`;

const SAMPLE_INTERNSHIP = `PRIYA SHARMA
priya.sharma@gmail.com | +91-99887-65432 | Bengaluru, KA
linkedin.com/in/priyasharma | github.com/priyasharma

OBJECTIVE
B.Tech CSE student (2026 passout) with backend internship experience at a
Series-A startup. Seeking SDE-1 roles; strong in Python, Django, and system design basics.

TECHNICAL SKILLS
Languages: Python, JavaScript, SQL
Frameworks: Django, React, Express.js
Databases: PostgreSQL, Redis
Tools: Git, AWS (EC2, S3), Docker, Linux

EXPERIENCE
Backend Engineering Intern | FinTrack Technologies                  May-Jul 2025
- Built and shipped 3 REST API endpoints for a transaction categorization
  feature used by 5,000+ users
- Optimized a PostgreSQL query reducing average response time from 800ms to 210ms
- Wrote unit tests raising backend test coverage from 62% to 84%

PROJECTS
Real-Time Chat App | Node.js, Socket.io, React                      Feb 2025
- Built WebSocket-based chat supporting 100+ concurrent users
- Implemented JWT authentication and rate limiting

EDUCATION
B.Tech - Computer Science Engineering                                2022-2026
RV College of Engineering - CGPA: 8.9

CERTIFICATIONS
AWS Cloud Practitioner | Amazon | 2025`;

const samples = [
  {
    id: "projects",
    label: "Fresher with Projects",
    note: "No internship — projects carry the resume",
    body: SAMPLE_PROJECTS,
  },
  {
    id: "internship",
    label: "Fresher with Internship",
    note: "Summer internship leads, projects support",
    body: SAMPLE_INTERNSHIP,
  },
];

function SampleBlock({ label, note, body }: { label: string; note: string; body: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(body);
      setCopied(true);
      toast.success("Sample resume copied");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Copy failed — select the text manually");
    }
  };

  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden">
      <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-border bg-secondary/30">
        <div className="flex items-start gap-3">
          <FileText className="w-5 h-5 text-primary mt-0.5 shrink-0" />
          <div>
            <h3 className="font-display font-bold text-foreground">{label}</h3>
            <p className="text-xs text-muted-foreground">{note}</p>
          </div>
        </div>
        <button
          onClick={copy}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-colors shrink-0"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="p-5 overflow-x-auto text-[13px] leading-relaxed font-mono text-foreground bg-secondary/20 whitespace-pre">
        {body}
      </pre>
    </div>
  );
}

export function SampleResumes() {
  return (
    <section id="sample-resumes" className="py-16 bg-secondary/20 border-t border-border scroll-mt-28">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-3">
            Sample Resumes
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Two complete, single-column, ATS-safe examples. Copy the structure, swap in your own content.
          </p>
        </div>

        <div className="space-y-8">
          {samples.map((s) => (
            <SampleBlock key={s.id} label={s.label} note={s.note} body={s.body} />
          ))}
        </div>
      </div>
    </section>
  );
}
