import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Clock3, FileText, Mic, ShieldCheck, Sparkles, X } from "lucide-react";
import { MentorAvatar, type MentorState } from "@/components/interview/MentorAvatar";

export type DemoKind = "interview" | "resume" | "kit";

type DemoTab = { label: string; title: string; body: ReactNode };

const DEMOS: Record<DemoKind, DemoTab[]> = {
  interview: [
    { label: "Technical", title: "Adaptive technical round", body: <><p className="tool-demo-q">“Your resume mentions C++. Why does a base class need a virtual destructor?”</p><p className="tool-demo-follow"><Sparkles /> Aria adapts the next follow-up to your answer.</p></> },
    { label: "Projects", title: "Resume-led project deep-dive", body: <><p className="tool-demo-q">“In your e-commerce project, how did you handle concurrent stock updates?”</p><p className="tool-demo-follow"><Sparkles /> Follow-up: “Would optimistic locking scale better here? Why?”</p></> },
    { label: "Behavioral", title: "Supportive behavioral practice", body: <><p className="tool-demo-q">“Tell me about a time your team disagreed on a technical decision.”</p><p className="tool-demo-follow"><Sparkles /> Feedback: “Good STAR structure — quantify the result next time.”</p></> },
    { label: "Scorecard", title: "Complete interview feedback", body: <Bars rows={[["Technical depth", 86], ["Communication", 78], ["Problem solving", 82], ["Project ownership", 90]]} /> },
  ],
  resume: [
    { label: "ATS score", title: "Your resume, scored section by section", body: <div className="tool-demo-score"><strong>88</strong><span>/100 · Strong match for SDE roles</span><Bars rows={[["Experience", 84], ["Projects", 92], ["Skills", 80], ["Formatting", 95]]} /></div> },
    { label: "Keywords", title: "See exactly what is missing", body: <div className="tool-demo-chips">{["React", "Node.js", "SQL", "REST APIs"].map(k => <span key={k} className="ok"><Check />{k}</span>)}{["Docker", "System design", "CI/CD"].map(k => <span key={k} className="miss"><X />{k}</span>)}</div> },
    { label: "Rewrite", title: "Turn responsibilities into impact", body: <><p className="tool-demo-before">Worked on a website for a college fest.</p><p className="tool-demo-after">Built a React + Node fest portal serving 4,000+ students, cutting registration time by 60%.</p></> },
  ],
  kit: [
    { label: "Projects", title: "Questions built from your own work", body: <Qs items={["How does your JWT refresh flow prevent token theft?", "Why MongoDB over PostgreSQL for this data?", "How would you paginate 1M orders efficiently?"]} /> },
    { label: "Technical", title: "Depth across your exact stack", body: <Qs items={["How did you handle class imbalance in your dataset?", "Why precision over accuracy for this problem?", "How would you deploy and monitor model drift?"]} /> },
    { label: "4-week plan", title: "A focused preparation roadmap", body: <Qs items={["Week 1 · Core CS refresh from your stack", "Week 2 · Project deep-dive talking points", "Week 3 · Coding sets for target role", "Week 4 · Mock rounds & HR answers"]} /> },
  ],
};

const TOOL_NAMES: Record<DemoKind, string> = {
  interview: "AI Mock Interview",
  resume: "AI Resume Review",
  kit: "Resume Interview Kit",
};

function Bars({ rows }: { rows: [string, number][] }) {
  return <div className="tool-demo-bars">{rows.map(([label, value], index) => <div key={label}><span>{label}<b>{value}</b></span><i><motion.em initial={{ width: 0 }} animate={{ width: `${value}%` }} transition={{ duration: 0.8, delay: index * 0.1 }} /></i></div>)}</div>;
}

function Qs({ items }: { items: string[] }) {
  return <ol className="tool-demo-list">{items.map((question, index) => <motion.li key={question} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.08 }}><span>{String(index + 1).padStart(2, "0")}</span>{question}</motion.li>)}</ol>;
}

function InterviewVisual({ active }: { active: number }) {
  const state: MentorState = active === 1 ? "listening" : active === 3 ? "idle" : "speaking";
  return <div className="tool-demo-interview-visual">
    <MentorAvatar state={state} compact />
    <div className="tool-demo-answer"><Mic /><div><strong>Your answer</strong><span>{state === "listening" ? "Speak naturally — there is no rush." : "Your microphone opens when Aria finishes."}</span></div><i /></div>
  </div>;
}

function ResumeVisual() {
  return <div className="tool-demo-resume-visual" aria-hidden="true">
    <div className="tool-resume-paper"><div><FileText /><span>RESUME.PDF</span></div><strong>Sanjay Saharan</strong><small>Software Engineer</small><section /><section /><section /><section /><footer><Check /> ATS-friendly structure</footer></div>
    <div className="tool-score-ring"><div><strong>88</strong><span>ATS score</span></div></div>
    <span className="tool-scan-label"><Sparkles /> Analysis complete</span>
  </div>;
}

function KitVisual() {
  return <div className="tool-demo-kit-visual" aria-hidden="true">
    <div className="tool-kit-source"><FileText /><div><strong>Your resume</strong><span>Projects · Skills · Experience</span></div><Check /></div>
    <div className="tool-kit-path"><i /><i /><i /></div>
    <div className="tool-kit-output"><Sparkles /><div><strong>Interview intelligence</strong><span>Questions · Practice · 4-week plan</span></div></div>
    <div className="tool-kit-tags"><span>Full-stack app</span><span>ML model</span><span>Target role</span></div>
  </div>;
}

export function ToolDemo({ kind }: { kind: DemoKind }) {
  const tabs = DEMOS[kind];
  const [active, setActive] = useState(0);
  const tab = tabs[active] ?? tabs[0]!;
  return (
    <div className={`tool-demo tool-demo-${kind}`}>
      <div className="tool-demo-bar">
        <span className="preview-dots"><i /><i /><i /></span>
        <span className="tool-demo-product">{TOOL_NAMES[kind]}</span>
        <span className="tool-demo-live"><i /> Interactive sample</span>
      </div>
      <div className="tool-demo-tabs" role="tablist" aria-label={`${TOOL_NAMES[kind]} preview samples`}>
        {tabs.map((item, index) => <button key={item.label} id={`${kind}-tab-${index}`} role="tab" aria-selected={index === active} aria-controls={`${kind}-panel`} onClick={() => setActive(index)}>{item.label}</button>)}
      </div>
      <div className="tool-demo-workspace">
        <div className="tool-demo-visual">
          {kind === "interview" ? <InterviewVisual active={active} /> : kind === "resume" ? <ResumeVisual /> : <KitVisual />}
        </div>
        <AnimatePresence mode="wait">
          <motion.div id={`${kind}-panel`} role="tabpanel" aria-labelledby={`${kind}-tab-${active}`} key={`${kind}-${active}`} className="tool-demo-panel" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
            <p className="tool-demo-title">{tab.title}</p>
            {tab.body}
            {kind === "interview" && <div className="tool-demo-session"><Clock3 /> 30-minute session <span>Resume-led</span></div>}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="tool-demo-footer"><ShieldCheck /> Sample output · No upload required</div>
    </div>
  );
}
