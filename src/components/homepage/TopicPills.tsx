import { Link } from "react-router-dom";

const topics = [
  { label: "Arrays", href: "/dsa-practice" },
  { label: "Linked Lists", href: "/dsa-practice" },
  { label: "Binary Trees", href: "/dsa-practice" },
  { label: "Dynamic Programming", href: "/dsa-practice" },
  { label: "Graphs", href: "/dsa-practice" },
  { label: "System Design", href: "/system-design" },
  { label: "SQL", href: "/core-cs" },
  { label: "OS", href: "/core-cs" },
  { label: "DBMS", href: "/core-cs" },
  { label: "React.js", href: "/projects" },
  { label: "Node.js", href: "/projects" },
  { label: "Resume Tips", href: "/ats-resumes" },
];

export const TopicPills = () => {
  return (
    <div className="py-4 overflow-x-auto scrollbar-hide">
      <div className="flex items-center gap-2 min-w-max px-4">
        <span className="text-xs text-muted-foreground font-medium whitespace-nowrap mr-1">Most students also look at</span>
        {topics.map(t => (
          <Link
            key={t.label}
            to={t.href}
            className="px-3 py-1.5 rounded-full bg-card border border-border text-xs font-medium text-foreground hover:border-primary/40 hover:text-primary transition-all whitespace-nowrap"
          >
            {t.label}
          </Link>
        ))}
      </div>
    </div>
  );
};
