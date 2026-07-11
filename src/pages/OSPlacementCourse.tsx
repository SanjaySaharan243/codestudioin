import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { RecommendedNext } from "@/components/RecommendedNext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Cpu,
  BookOpen,
  ListChecks,
  Timer,
  Award,
  GraduationCap,
  Trophy,
  Play,
  ArrowLeft,
  Lightbulb,
  AlertTriangle,
  Info,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import rawContent from "@/data/osPlacementRaw.txt?raw";

/* -------------------------------------------------------------------------- */
/*  Parser                                                                    */
/* -------------------------------------------------------------------------- */

type Block =
  | { kind: "h3"; text: string }
  | { kind: "h4"; text: string }
  | { kind: "label"; label: string; text: string }
  | { kind: "bullet"; text: string }
  | { kind: "p"; text: string };

interface ParsedTopic {
  id: string;
  title: string;
  blocks: Block[];
}
interface ParsedModule {
  id: string;
  number: number;
  title: string;
  intro: Block[];
  topics: ParsedTopic[];
  extras: { title: string; blocks: Block[] }[]; // Examples / Revision / Interview Qs
}

const MODULE_RE = /^Module\s+(\d+):\s+(.+)$/;
const TOPIC_RE = /^(\d+)\)\s+(.+)$/;
// section headings inside a module (before appearing outside 6 real modules)
const EXTRA_RE =
  /^(Module\s+\d+\s+Examples?|Quick Revision Sheet|Interview Questions|Fast Study Flow|Best Use|Placement Interview Blueprint|30-Second Explainers|Common Tricky Questions|High-Frequency One-Line Answers|Final Revision Strategy)\s*$/i;
// A label line: short "Label:" possibly followed by inline value
const LABEL_LINE_RE = /^([A-Z][A-Za-z0-9 /'\-–&]{1,55}):\s*(.*)$/;

const CITATION_RE =
  /(?:\s*(?:utexas|courses\.cs\.vt|cornell|scribd|geeksforgeeks|cse\.iitb\.ac|ocw\.uc3m|medium|datacamp|youtube|sql-practice|cs\.stackexchange|wikipedia|tutorialspoint|javatpoint)(?:\+\d+)?)+\.?\s*$/i;

function clean(s: string): string {
  return s.replace(CITATION_RE, "").replace(/\s+$/, "").trim();
}

// Whether a line "Label: rest" should be treated as a labeled block.
// Heuristic: label part is short and does NOT contain punctuation typical of prose.
function isLabelLine(line: string): { label: string; rest: string } | null {
  const m = line.match(LABEL_LINE_RE);
  if (!m) return null;
  const label = m[1].trim();
  if (label.length > 45) return null;
  if (/[.!?]/.test(label)) return null;
  // must have at least one uppercase near start (already enforced) and end in ':' not '::'
  return { label, rest: (m[2] || "").trim() };
}

function pushBlocks(target: Block[], lines: string[], startIdx: number, endIdx: number) {
  let i = startIdx;
  while (i < endIdx) {
    const raw = lines[i];
    const line = clean(raw);
    if (!line) {
      i++;
      continue;
    }
    const lbl = isLabelLine(line);
    if (lbl) {
      let text = lbl.rest;
      i++;
      // gather subsequent non-label, non-blank lines as continuation bullets
      const cont: string[] = [];
      while (i < endIdx) {
        const nxt = clean(lines[i]);
        if (!nxt) break;
        if (isLabelLine(nxt)) break;
        if (TOPIC_RE.test(nxt) || MODULE_RE.test(nxt) || EXTRA_RE.test(nxt)) break;
        cont.push(nxt);
        i++;
      }
      if (cont.length) {
        text = (text ? text + "\n" : "") + cont.join("\n");
      }
      target.push({ kind: "label", label: lbl.label, text });
      continue;
    }
    // bullet vs paragraph
    if (line.length < 240 && /[.:)]$/.test(line)) {
      target.push({ kind: "bullet", text: line });
    } else {
      target.push({ kind: "p", text: line });
    }
    i++;
  }
}

function parseCourse(): ParsedModule[] {
  const lines = rawContent.split(/\r?\n/);

  // Locate all module heading indices — but the raw file also contains a
  // "Notes Pack" appendix that repeats module titles. Stop at first appendix
  // marker.
  let coreEnd = lines.length;
  for (let i = 0; i < lines.length; i++) {
    if (/^Operating Systems Notes Pack\s*$/i.test(lines[i].trim())) {
      coreEnd = i;
      break;
    }
  }

  const moduleStarts: { idx: number; num: number; title: string }[] = [];
  for (let i = 0; i < coreEnd; i++) {
    const m = lines[i].match(MODULE_RE);
    if (m) moduleStarts.push({ idx: i, num: parseInt(m[1], 10), title: clean(m[2]) });
  }

  const modules: ParsedModule[] = [];
  for (let mi = 0; mi < moduleStarts.length; mi++) {
    const start = moduleStarts[mi].idx;
    const end = mi + 1 < moduleStarts.length ? moduleStarts[mi + 1].idx : coreEnd;

    // Identify topic start indices and extras within [start+1, end)
    type Seg = { type: "intro" | "topic" | "extra"; title: string; from: number; to: number };
    const segs: Seg[] = [];
    let cursor = start + 1;
    let currentType: Seg["type"] = "intro";
    let currentTitle = "Introduction";
    let currentFrom = cursor;

    const flush = (to: number) => {
      if (to > currentFrom)
        segs.push({ type: currentType, title: currentTitle, from: currentFrom, to });
    };

    for (let i = start + 1; i < end; i++) {
      const t = clean(lines[i]);
      const tm = t.match(TOPIC_RE);
      const em = t.match(EXTRA_RE);
      if (tm) {
        flush(i);
        currentType = "topic";
        currentTitle = `${tm[1]}. ${tm[2]}`;
        currentFrom = i + 1;
      } else if (em) {
        flush(i);
        currentType = "extra";
        currentTitle = em[1].replace(/^Module\s+\d+\s+/, "");
        currentFrom = i + 1;
      }
    }
    flush(end);

    const introBlocks: Block[] = [];
    const topics: ParsedTopic[] = [];
    const extras: { title: string; blocks: Block[] }[] = [];

    for (const s of segs) {
      if (s.type === "intro") {
        pushBlocks(introBlocks, lines, s.from, s.to);
      } else if (s.type === "topic") {
        const blocks: Block[] = [];
        pushBlocks(blocks, lines, s.from, s.to);
        topics.push({
          id: `m${moduleStarts[mi].num}-t${topics.length + 1}`,
          title: s.title,
          blocks,
        });
      } else {
        const blocks: Block[] = [];
        pushBlocks(blocks, lines, s.from, s.to);
        extras.push({ title: s.title, blocks });
      }
    }

    modules.push({
      id: `module-${moduleStarts[mi].num}`,
      number: moduleStarts[mi].num,
      title: moduleStarts[mi].title,
      intro: introBlocks,
      topics,
      extras,
    });
  }
  return modules;
}

/* -------------------------------------------------------------------------- */
/*  Presentation                                                              */
/* -------------------------------------------------------------------------- */

const LABEL_STYLES: Record<
  string,
  { icon: any; className: string; title: string }
> = {
  Note: { icon: Info, className: "border-blue-500/30 bg-blue-500/5", title: "Note" },
  Notes: { icon: Info, className: "border-blue-500/30 bg-blue-500/5", title: "Notes" },
  "Interview point": {
    icon: Sparkles,
    className: "border-purple-500/30 bg-purple-500/5",
    title: "Interview Point",
  },
  "Interview answer style": {
    icon: Sparkles,
    className: "border-purple-500/30 bg-purple-500/5",
    title: "Interview Answer Style",
  },
  "Interview tip": {
    icon: Sparkles,
    className: "border-purple-500/30 bg-purple-500/5",
    title: "Interview Tip",
  },
  "Placement note": {
    icon: Trophy,
    className: "border-emerald-500/30 bg-emerald-500/5",
    title: "Placement Note",
  },
  "Placement Interview Blueprint": {
    icon: Trophy,
    className: "border-emerald-500/30 bg-emerald-500/5",
    title: "Placement Blueprint",
  },
  Example: { icon: Lightbulb, className: "border-amber-500/30 bg-amber-500/5", title: "Example" },
  "Strong answer": {
    icon: Lightbulb,
    className: "border-amber-500/30 bg-amber-500/5",
    title: "Strong Answer",
  },
  Cost: { icon: AlertTriangle, className: "border-red-500/30 bg-red-500/5", title: "Cost" },
  "Why it exists": { icon: Info, className: "border-blue-500/30 bg-blue-500/5", title: "Why it exists" },
};

function LabeledBlock({ label, text }: { label: string; text: string }) {
  const style = LABEL_STYLES[label];
  const bodyLines = text.split("\n").filter(Boolean);
  if (style) {
    const Icon = style.icon;
    return (
      <div className={`my-4 rounded-lg border p-4 ${style.className}`}>
        <div className="flex items-center gap-2 mb-2 font-semibold text-sm">
          <Icon className="w-4 h-4" /> {style.title}
        </div>
        <div className="text-sm text-foreground/90 space-y-1.5">
          {bodyLines.map((l, i) => <p key={i}>{l}</p>)}
        </div>
      </div>
    );
  }
  return (
    <div className="my-3">
      <div className="text-xs font-semibold uppercase tracking-wide text-primary mb-1">
        {label}
      </div>
      <div className="text-sm text-foreground/90 space-y-1.5">
        {bodyLines.map((l, i) => <p key={i}>{l}</p>)}
      </div>
    </div>
  );
}

function RenderBlocks({ blocks }: { blocks: Block[] }) {
  const grouped: (Block | { kind: "bulletGroup"; items: string[] })[] = [];
  for (const b of blocks) {
    if (b.kind === "bullet") {
      const last = grouped[grouped.length - 1] as any;
      if (last && last.kind === "bulletGroup") last.items.push(b.text);
      else grouped.push({ kind: "bulletGroup", items: [b.text] });
    } else grouped.push(b);
  }
  return (
    <div className="prose prose-sm dark:prose-invert max-w-none">
      {grouped.map((b, idx) => {
        if ((b as any).kind === "bulletGroup") {
          return (
            <ul key={idx} className="list-disc pl-5 space-y-1.5 my-3 text-sm">
              {(b as any).items.map((t: string, i: number) => (
                <li key={i} className="text-foreground/90">{t}</li>
              ))}
            </ul>
          );
        }
        switch (b.kind) {
          case "h3":
            return <h3 key={idx} className="text-lg md:text-xl font-display font-semibold mt-6 mb-2 text-foreground">{b.text}</h3>;
          case "h4":
            return <h4 key={idx} className="text-base font-semibold mt-4 mb-1.5 text-foreground/90">{b.text}</h4>;
          case "label":
            return <LabeledBlock key={idx} label={b.label} text={b.text} />;
          case "p":
            return <p key={idx} className="text-sm text-foreground/90 my-2 leading-relaxed">{b.text}</p>;
          default:
            return null;
        }
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Static data                                                               */
/* -------------------------------------------------------------------------- */

const MODULE_META: Record<
  number,
  { desc: string; time: string; difficulty: string; emoji: string }
> = {
  1: { desc: "OS fundamentals, processes, PCB, scheduling & context switching.", time: "60 min", difficulty: "Beginner", emoji: "🖥️" },
  2: { desc: "Threads, race conditions, mutex, semaphores & classical problems.", time: "60 min", difficulty: "Intermediate", emoji: "🧵" },
  3: { desc: "Deadlock handling, memory hierarchy, paging & segmentation.", time: "70 min", difficulty: "Intermediate", emoji: "🔒" },
  4: { desc: "Virtual memory, page replacement, thrashing, disks & RAID.", time: "70 min", difficulty: "Advanced", emoji: "💾" },
  5: { desc: "File systems, allocation, I/O, device drivers & Linux commands.", time: "55 min", difficulty: "Intermediate", emoji: "📁" },
  6: { desc: "Interview masterclass: comparisons, patterns, 30-sec explainers.", time: "50 min", difficulty: "Advanced", emoji: "🏆" },
};

const QUIZZES: Record<number, { q: string; opts: string[]; a: number; exp: string }[]> = {
  1: [
    { q: "Which structure stores the state of a process for the OS?", opts: ["Stack", "PCB", "TLB", "PageTable"], a: 1, exp: "The Process Control Block stores process state, PC, registers, etc." },
    { q: "Which scheduling algorithm can cause the convoy effect?", opts: ["Round Robin", "SJF", "FCFS", "Priority"], a: 2, exp: "FCFS can be blocked by a long job at the front — the convoy effect." },
    { q: "Which is a program in execution?", opts: ["Thread", "Process", "Function", "Module"], a: 1, exp: "A process is an active instance of a program with its own state." },
  ],
  2: [
    { q: "Which is a lock owned by one thread at a time?", opts: ["Semaphore", "Mutex", "Monitor counter", "TLB"], a: 1, exp: "A mutex is a mutual-exclusion lock." },
    { q: "Race condition happens because operations are not…", opts: ["Concurrent", "Atomic", "Sequential", "Blocking"], a: 1, exp: "Non-atomic read-modify-write on shared data causes races." },
    { q: "Which is NOT a Coffman deadlock condition?", opts: ["Mutual exclusion", "Circular wait", "Preemption", "Hold and wait"], a: 2, exp: "Deadlock needs 'no preemption', not preemption itself." },
  ],
  3: [
    { q: "The Banker's algorithm is used for deadlock…", opts: ["Prevention", "Avoidance", "Detection", "Recovery"], a: 1, exp: "Banker's grants requests only if the system stays in a safe state." },
    { q: "Paging suffers from which fragmentation?", opts: ["External", "Internal", "Both equally", "None"], a: 1, exp: "Paging causes internal fragmentation inside the last frame." },
    { q: "TLB is a cache for…", opts: ["Disk blocks", "Page-table entries", "Registers", "Instructions"], a: 1, exp: "TLB speeds up virtual-to-physical address translation." },
  ],
  4: [
    { q: "Which page replacement always gives the fewest faults (theoretical)?", opts: ["FIFO", "LRU", "Optimal", "MRU"], a: 2, exp: "Optimal replaces the page used farthest in the future." },
    { q: "Thrashing occurs when the system spends most time…", opts: ["Computing", "Paging in/out", "Doing I/O", "Sleeping"], a: 1, exp: "Excessive paging leaves little time for real work." },
    { q: "Which disk-scheduling algorithm moves the head one direction then reverses?", opts: ["FCFS", "SSTF", "SCAN", "C-SCAN"], a: 2, exp: "SCAN is the classic elevator algorithm." },
  ],
  5: [
    { q: "Contiguous allocation suffers primarily from…", opts: ["Internal frag", "External frag", "Thrashing", "Aging"], a: 1, exp: "Free space breaks into small gaps as files come and go." },
    { q: "Spooling is best described as…", opts: ["Buffer for CPU", "Queueing device jobs", "Virtual memory", "Kernel lock"], a: 1, exp: "Spooling queues jobs like print requests for slow devices." },
    { q: "Which Linux command lists running processes?", opts: ["ls", "ps", "grep", "chmod"], a: 1, exp: "`ps` reports current processes." },
  ],
  6: [
    { q: "Best one-liner for 'process vs thread'?", opts: ["Both share memory", "Process = separate memory; thread shares memory", "Thread is heavier", "Same thing"], a: 1, exp: "Processes are isolated, threads within a process share the address space." },
    { q: "Why is SJF theoretically optimal?", opts: ["Simplest", "Lowest average waiting time", "Best throughput", "Prevents starvation"], a: 1, exp: "SJF minimises average waiting time when burst times are known." },
    { q: "Why is Optimal page replacement impractical?", opts: ["Too slow", "Needs future references", "Uses too much memory", "Not standard"], a: 1, exp: "It requires knowing the future page reference string." },
  ],
};

const CHECKLIST_ITEMS: { module: string; items: string[] }[] = [
  {
    module: "Module 1 – OS Fundamentals & Processes",
    items: [
      "Define OS, kernel and system calls",
      "Types of OS: batch, time-sharing, real-time, distributed",
      "Process vs program, PCB fields",
      "Process states & transitions",
      "Long-term, short-term, medium-term schedulers",
      "FCFS, SJF, Round Robin, Priority — Gantt & averages",
      "Context switching cost and triggers",
    ],
  },
  {
    module: "Module 2 – Threads & Synchronization",
    items: [
      "Thread vs process, user vs kernel threads",
      "Race conditions and critical section requirements",
      "Mutex vs semaphore (binary/counting)",
      "Producer–consumer, readers–writers, dining philosophers",
      "Four Coffman deadlock conditions",
    ],
  },
  {
    module: "Module 3 – Deadlock & Memory Management",
    items: [
      "Deadlock prevention vs avoidance vs detection vs recovery",
      "Banker's algorithm & safe state",
      "Contiguous, paged, segmented memory",
      "Internal vs external fragmentation",
      "Page table, TLB and address translation",
    ],
  },
  {
    module: "Module 4 – Virtual Memory & Storage",
    items: [
      "Virtual memory & demand paging",
      "FIFO, LRU, Optimal page replacement",
      "Thrashing & working set",
      "Disk scheduling: FCFS, SSTF, SCAN, C-SCAN",
      "RAID levels and HDD vs SSD",
    ],
  },
  {
    module: "Module 5 – File Systems & I/O",
    items: [
      "File attributes and operations",
      "Contiguous / linked / indexed allocation",
      "Free-space management techniques",
      "Buffering, caching and spooling",
      "Core Linux commands (ls, ps, grep, chmod)",
    ],
  },
  {
    module: "Module 6 – Interview Masterclass",
    items: [
      "Process vs thread — 30-sec answer",
      "Paging vs segmentation comparison",
      "Mutex vs semaphore comparison",
      "Solve a CPU scheduling problem end-to-end",
      "Explain deadlock in under 30 seconds",
    ],
  },
];

const INTERVIEW_BANKS = [
  {
    title: "Module 1 – OS Fundamentals & Processes",
    difficulty: "Basic",
    questions: [
      "What is the difference between a program and a process?",
      "What is PCB and why is it needed?",
      "Explain the process states with a diagram.",
      "What is context switching and what causes it?",
      "Compare FCFS, SJF, Round Robin, and Priority scheduling.",
      "What is the role of the kernel?",
      "Why are system calls needed?",
    ],
  },
  {
    title: "Module 2 – Threads & Synchronization",
    difficulty: "Intermediate",
    questions: [
      "What is the difference between a process and a thread?",
      "Why are threads called lightweight?",
      "What is a race condition?",
      "Define critical section and its requirements.",
      "What is the difference between mutex and semaphore?",
      "Explain producer-consumer with synchronization.",
      "What are the four conditions for deadlock?",
      "Compare user-level and kernel-level threads.",
    ],
  },
  {
    title: "Module 3 – Deadlock & Memory Management",
    difficulty: "Intermediate",
    questions: [
      "Explain deadlock and its four necessary conditions.",
      "Prevention vs avoidance vs detection vs recovery.",
      "What is the Banker's algorithm?",
      "Internal vs external fragmentation.",
      "Paging vs segmentation.",
      "What is a TLB and why is it used?",
    ],
  },
  {
    title: "Module 4 – Virtual Memory & Storage",
    difficulty: "Advanced",
    questions: [
      "What is virtual memory?",
      "Explain demand paging and page faults.",
      "Compare FIFO, LRU and Optimal page replacement.",
      "What is thrashing? How is it controlled?",
      "Compare HDD and SSD.",
      "Compare SCAN and C-SCAN disk scheduling.",
    ],
  },
  {
    title: "Module 5 – File Systems & I/O",
    difficulty: "Intermediate",
    questions: [
      "What is a file system?",
      "Compare contiguous, linked and indexed allocation.",
      "What is buffering and spooling?",
      "What does a device driver do?",
      "Explain chmod, ps, grep.",
    ],
  },
  {
    title: "Module 6 – Interview Masterclass",
    difficulty: "Advanced",
    questions: [
      "Process vs thread — one-line answer.",
      "Paging vs segmentation.",
      "Mutex vs semaphore.",
      "What is thrashing?",
      "Explain deadlock in 30 seconds.",
      "Why is context switching considered overhead?",
      "Why is SJF called optimal?",
      "Why is Optimal page replacement not used in practice?",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export default function OSPlacementCourse() {
  const modules = useMemo(() => parseCourse(), []);

  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try {
      return JSON.parse(localStorage.getItem("os-course-progress") || "{}");
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem("os-course-progress", JSON.stringify(checked));
  }, [checked]);

  useEffect(() => {
    const prev = document.title;
    document.title = "Operating Systems Placement Course – 6 Modules · CodeStudio Premium";
    const setMeta = (name: string, content: string, attr: "name" | "property" = "name") => {
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    const desc =
      "Master Operating Systems for placements — 6 modules covering processes, threads, synchronization, deadlocks, memory, virtual memory, file systems & interview masterclass.";
    setMeta("description", desc);
    setMeta("og:title", "OS Placement Course · CodeStudio Premium", "property");
    setMeta("og:description", desc, "property");
    setMeta("og:type", "website", "property");
    setMeta("twitter:card", "summary_large_image");
    return () => { document.title = prev; };
  }, []);

  const totalChecklist = CHECKLIST_ITEMS.reduce((s, m) => s + m.items.length, 0);
  const doneChecklist = Object.values(checked).filter(Boolean).length;
  const progressPct = totalChecklist ? Math.round((doneChecklist / totalChecklist) * 100) : 0;

  const navSections = [
    { id: "hero", label: "Introduction" },
    ...modules.map((m) => ({ id: m.id, label: `Module ${m.number}` })),
    { id: "interview", label: "Interview Questions" },
    { id: "checklist", label: "Revision Checklist" },
    { id: "final-quiz", label: "Final CTA" },
  ];

  const [activeSection, setActiveSection] = useState<string>("hero");
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActiveSection(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    navSections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modules.length]);

  const totalTopics = modules.reduce((s, m) => s + m.topics.length, 0);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 pt-20">
        {/* Hero */}
        <section
          id="hero"
          className="relative overflow-hidden border-b border-border bg-gradient-to-br from-blue-500/10 via-primary/5 to-transparent"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--primary)/0.12),transparent_60%)]" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
            <Link
              to="/premium-vault"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Premium Vault
            </Link>
            <div className="grid md:grid-cols-[1fr_auto] gap-8 items-center">
              <div>
                <Badge className="mb-4" variant="secondary">
                  <Sparkles className="w-3 h-3 mr-1" /> Premium OS Course
                </Badge>
                <h1 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4 leading-tight">
                  Operating Systems for Placements
                  <span className="block text-primary">Complete Condensed Syllabus</span>
                </h1>
                <p className="text-base md:text-lg text-muted-foreground max-w-2xl mb-6">
                  A focused 6-module playbook covering everything you need for
                  campus placements and product-based SDE rounds — from processes and
                  scheduling to synchronization, virtual memory, file systems and
                  interview masterclass.
                </p>
                <div className="flex flex-wrap gap-3 mb-6 text-sm">
                  <Badge variant="outline" className="gap-1">
                    <Timer className="w-3.5 h-3.5" /> ~6 hrs self-paced
                  </Badge>
                  <Badge variant="outline" className="gap-1">
                    <GraduationCap className="w-3.5 h-3.5" /> Beginner → Advanced
                  </Badge>
                  <Badge variant="outline" className="gap-1">
                    <Award className="w-3.5 h-3.5" /> Interview Ready
                  </Badge>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button size="lg" onClick={() => document.getElementById(modules[0]?.id)?.scrollIntoView({ behavior: "smooth" })}>
                    <Play className="w-4 h-4" /> Start Learning
                  </Button>
                  <Button size="lg" variant="outline" onClick={() => document.getElementById("modules")?.scrollIntoView({ behavior: "smooth" })}>
                    View Modules
                  </Button>
                </div>
              </div>
              <div className="hidden md:flex justify-center">
                <div className="w-48 h-48 rounded-3xl bg-gradient-to-br from-primary/20 to-blue-500/20 border border-primary/20 flex items-center justify-center backdrop-blur-sm">
                  <Cpu className="w-24 h-24 text-primary" strokeWidth={1.5} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {[
              { icon: BookOpen, label: "Modules", value: String(modules.length || 6) },
              { icon: ListChecks, label: "Topics", value: String(totalTopics) },
              { icon: Award, label: "Quizzes", value: "6" },
              { icon: Trophy, label: "Interview Ready", value: "✓" },
              { icon: Timer, label: "Self-paced", value: "6h" },
            ].map((s) => (
              <Card key={s.label} className="text-center hover:shadow-md transition-all hover:-translate-y-0.5 animate-fade-in">
                <CardContent className="p-4">
                  <s.icon className="w-5 h-5 mx-auto mb-2 text-primary" />
                  <div className="text-xl font-bold text-foreground">{s.value}</div>
                  <div className="text-xs text-muted-foreground">{s.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Progress */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <ListChecks className="w-4 h-4 text-primary" /> Your Learning Progress
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Progress value={progressPct} />
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                <div>
                  <div className="text-muted-foreground">Completed items</div>
                  <div className="font-semibold text-foreground">{doneChecklist} / {totalChecklist}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Modules</div>
                  <div className="font-semibold text-foreground">{modules.length}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Topics remaining</div>
                  <div className="font-semibold text-foreground">{totalChecklist - doneChecklist}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Completion</div>
                  <div className="font-semibold text-primary">{progressPct}%</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Body */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="grid lg:grid-cols-[220px_1fr] gap-8">
            <aside className="hidden lg:block">
              <nav className="sticky top-24 space-y-1">
                <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2 px-3">
                  On this page
                </div>
                {navSections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors ${
                      activeSection === s.id
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    }`}
                  >
                    <ChevronRight className="w-3.5 h-3.5" /> {s.label}
                  </a>
                ))}
              </nav>
            </aside>

            <div id="modules" className="min-w-0 space-y-6">
              {modules.map((m) => {
                const meta = MODULE_META[m.number];
                return (
                  <Card key={m.id} id={m.id} className="scroll-mt-24 overflow-hidden">
                    <Accordion type="single" collapsible defaultValue={m.number === 1 ? m.id : undefined}>
                      <AccordionItem value={m.id} className="border-0">
                        <AccordionTrigger className="px-6 hover:no-underline">
                          <div className="flex-1 flex items-start gap-4 text-left">
                            <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-xl shrink-0">
                              {meta?.emoji || "📘"}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1 flex-wrap">
                                <Badge variant="secondary" className="text-[10px]">Module {m.number}</Badge>
                                <Badge variant="outline" className="text-[10px]">{m.topics.length} topics</Badge>
                                {meta && (
                                  <>
                                    <Badge variant="outline" className="text-[10px]"><Timer className="w-3 h-3 mr-1" />{meta.time}</Badge>
                                    <Badge variant="outline" className="text-[10px]">{meta.difficulty}</Badge>
                                  </>
                                )}
                              </div>
                              <div className="text-base md:text-lg font-display font-semibold text-foreground">{m.title}</div>
                              {meta && <div className="text-xs text-muted-foreground mt-1">{meta.desc}</div>}
                            </div>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-6">
                          {m.intro.length > 0 && <RenderBlocks blocks={m.intro} />}

                          {m.topics.map((t) => (
                            <div key={t.id} className="mt-6 pt-4 border-t border-border/60">
                              <h3 className="text-lg md:text-xl font-display font-semibold text-foreground mb-2">
                                {t.title}
                              </h3>
                              <RenderBlocks blocks={t.blocks} />
                            </div>
                          ))}

                          {m.extras.map((ex, i) => (
                            <div key={i} className="mt-6 pt-4 border-t border-border/60">
                              <h3 className="text-lg md:text-xl font-display font-semibold text-foreground mb-2">
                                {ex.title}
                              </h3>
                              <RenderBlocks blocks={ex.blocks} />
                            </div>
                          ))}

                          {QUIZZES[m.number] && (
                            <ModuleQuiz moduleNum={m.number} questions={QUIZZES[m.number]} />
                          )}
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </Card>
                );
              })}

              {/* Interview Questions */}
              <section id="interview" className="scroll-mt-24 pt-6">
                <div className="flex items-center gap-2 mb-4">
                  <Trophy className="w-5 h-5 text-primary" />
                  <h2 className="text-2xl font-display font-bold text-foreground">
                    Interview Challenge Bank
                  </h2>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Every interview question from the syllabus, organised by module
                  and difficulty. Practise these out loud.
                </p>
                <Accordion type="multiple" className="space-y-3">
                  {INTERVIEW_BANKS.map((bank, i) => (
                    <Card key={i}>
                      <AccordionItem value={`bank-${i}`} className="border-0">
                        <AccordionTrigger className="px-5 hover:no-underline">
                          <div className="flex items-center gap-3 flex-1 text-left">
                            <Badge variant="secondary" className="text-[10px]">{bank.difficulty}</Badge>
                            <span className="font-semibold text-foreground">{bank.title}</span>
                            <span className="text-xs text-muted-foreground ml-auto pr-2">
                              {bank.questions.length} Qs
                            </span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-5 pb-5">
                          <ol className="list-decimal pl-5 space-y-2 text-sm text-foreground/90">
                            {bank.questions.map((q, qi) => <li key={qi}>{q}</li>)}
                          </ol>
                        </AccordionContent>
                      </AccordionItem>
                    </Card>
                  ))}
                </Accordion>
              </section>

              {/* Checklist */}
              <section id="checklist" className="scroll-mt-24 pt-6">
                <div className="flex items-center gap-2 mb-4">
                  <ListChecks className="w-5 h-5 text-primary" />
                  <h2 className="text-2xl font-display font-bold text-foreground">
                    Final Revision Checklist
                  </h2>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Tick items as you master them — progress saves automatically.
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  {CHECKLIST_ITEMS.map((mod, mi) => (
                    <Card key={mi}>
                      <CardHeader className="pb-2"><CardTitle className="text-sm">{mod.module}</CardTitle></CardHeader>
                      <CardContent className="space-y-2">
                        {mod.items.map((item, ii) => {
                          const key = `${mi}-${ii}`;
                          return (
                            <label key={key} className="flex items-start gap-2 text-sm cursor-pointer group">
                              <Checkbox
                                checked={!!checked[key]}
                                onCheckedChange={(v) => setChecked((prev) => ({ ...prev, [key]: !!v }))}
                                className="mt-0.5"
                              />
                              <span className={`transition-colors ${checked[key] ? "line-through text-muted-foreground" : "text-foreground/90 group-hover:text-foreground"}`}>
                                {item}
                              </span>
                            </label>
                          );
                        })}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>

              {/* CTA */}
              <section id="final-quiz" className="scroll-mt-24 pt-6">
                <Card className="bg-gradient-to-br from-primary/10 via-blue-500/5 to-transparent border-primary/20 overflow-hidden">
                  <CardContent className="p-8 md:p-12 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-primary/15 border border-primary/20 flex items-center justify-center mx-auto mb-4">
                      <Trophy className="w-8 h-8 text-primary" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-display font-bold mb-2 text-foreground">
                      Congratulations!
                    </h2>
                    <p className="text-muted-foreground max-w-xl mx-auto mb-6">
                      You've completed the CodeStudio OS Placement Course. Revise,
                      take a quiz, and lock in your placement round confidence.
                    </p>
                    <div className="flex flex-wrap gap-3 justify-center">
                      <Button size="lg" onClick={() => document.getElementById("modules")?.scrollIntoView({ behavior: "smooth" })}>
                        <BookOpen className="w-4 h-4" /> Review Course
                      </Button>
                      <Button size="lg" variant="outline" asChild>
                        <Link to="/premium-vault"><ArrowLeft className="w-4 h-4" /> Back to Courses</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </section>
            </div>
          </div>
        </section>
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <RecommendedNext currentId="os" />
      </section>
            </main>

      <Footer />
    </div>
  );
}

function ModuleQuiz({
  moduleNum,
  questions,
}: {
  moduleNum: number;
  questions: { q: string; opts: string[]; a: number; exp: string }[];
}) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const score = Object.entries(answers).filter(
    ([i, a]) => questions[Number(i)]?.a === a,
  ).length;

  return (
    <div className="mt-6 rounded-lg border border-primary/20 bg-primary/5 p-5">
      <div className="flex items-center gap-2 mb-4">
        <Award className="w-4 h-4 text-primary" />
        <h4 className="font-semibold text-foreground">Module {moduleNum} Quiz</h4>
      </div>
      <div className="space-y-5">
        {questions.map((q, i) => (
          <div key={i}>
            <div className="text-sm font-medium mb-2 text-foreground">
              {i + 1}. {q.q}
            </div>
            <div className="grid sm:grid-cols-2 gap-2">
              {q.opts.map((opt, oi) => {
                const picked = answers[i] === oi;
                const correct = submitted && q.a === oi;
                const wrong = submitted && picked && q.a !== oi;
                return (
                  <button
                    key={oi}
                    onClick={() => !submitted && setAnswers({ ...answers, [i]: oi })}
                    className={`text-left text-sm px-3 py-2 rounded-md border transition-colors ${
                      correct
                        ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                        : wrong
                          ? "border-red-500/40 bg-red-500/10 text-red-700 dark:text-red-300"
                          : picked
                            ? "border-primary bg-primary/10 text-foreground"
                            : "border-border hover:border-primary/50 text-foreground/80"
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {submitted && (
              <div className="mt-2 text-xs text-muted-foreground">
                <span className="font-medium text-primary">Explanation:</span> {q.exp}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-3 items-center">
        {!submitted ? (
          <Button
            size="sm"
            onClick={() => setSubmitted(true)}
            disabled={Object.keys(answers).length !== questions.length}
          >
            Submit Quiz
          </Button>
        ) : (
          <>
            <Badge variant="secondary">Score: {score} / {questions.length}</Badge>
            <Button size="sm" variant="outline" onClick={() => { setAnswers({}); setSubmitted(false); }}>
              Retry
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
