import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, Sparkles } from "lucide-react";
import { ToolAnimation } from "@/components/homepage/ProductPreviews";

export type DemoKind = "interview" | "resume" | "kit";

const DEMOS: Record<DemoKind, { label: string; title: string; body: React.ReactNode }[]> = {
  interview: [
    { label: "Technical", title: "AI · Technical round", body: <><p className="tool-demo-q">“Your resume mentions C++. Why does a base class need a virtual destructor?”</p><p className="tool-demo-follow"><Sparkles /> Follow-up: “What happens if you delete a derived object through a base pointer without it?”</p></> },
    { label: "Projects", title: "AI · Project deep-dive", body: <><p className="tool-demo-q">“In your e-commerce project, how did you handle concurrent stock updates?”</p><p className="tool-demo-follow"><Sparkles /> Follow-up: “Would optimistic locking scale better here? Why?”</p></> },
    { label: "Behavioral", title: "AI · Behavioral round", body: <><p className="tool-demo-q">“Tell me about a time your team disagreed on a technical decision.”</p><p className="tool-demo-follow"><Sparkles /> Feedback: “Good STAR structure — quantify the result next time.”</p></> },
    { label: "Scorecard", title: "Sample feedback report", body: <Bars rows={[["Technical depth", 86], ["Communication", 78], ["Problem solving", 82], ["Project ownership", 90]]} /> },
  ],
  resume: [
    { label: "ATS score", title: "ATS compatibility", body: <div className="tool-demo-score"><strong>88</strong><span>/100 · Strong match for SDE roles</span><Bars rows={[["Experience", 84], ["Projects", 92], ["Skills", 80], ["Formatting", 95]]} /></div> },
    { label: "Keywords", title: "Keyword gaps", body: <div className="tool-demo-chips">{["React", "Node.js", "SQL", "REST APIs"].map(k => <span key={k} className="ok"><Check />{k}</span>)}{["Docker", "System design", "CI/CD"].map(k => <span key={k} className="miss"><X />{k}</span>)}</div> },
    { label: "Rewrite", title: "Line-by-line rewrite", body: <><p className="tool-demo-before">Worked on a website for a college fest.</p><p className="tool-demo-after">Built a React + Node fest portal serving 4,000+ students, cutting registration time by 60%.</p></> },
  ],
  kit: [
    { label: "Full-stack app", title: "From your MERN project", body: <Qs items={["How does your JWT refresh flow prevent token theft?", "Why MongoDB over PostgreSQL for this data?", "How would you paginate 1M orders efficiently?"]} /> },
    { label: "ML model", title: "From your ML project", body: <Qs items={["How did you handle class imbalance in your dataset?", "Why precision over accuracy for this problem?", "How would you deploy and monitor model drift?"]} /> },
    { label: "4-week plan", title: "Personalised study plan", body: <Qs items={["Week 1 · Core CS refresh from your stack", "Week 2 · Project deep-dive talking points", "Week 3 · Coding sets for target role", "Week 4 · Mock rounds & HR answers"]} /> },
  ],
};

function Bars({ rows }: { rows: [string, number][] }) {
  return <div className="tool-demo-bars">{rows.map(([l, v], i) => <div key={l}><span>{l}<b>{v}</b></span><i><motion.em initial={{ width: 0 }} animate={{ width: `${v}%` }} transition={{ duration: 0.8, delay: i * 0.1 }} /></i></div>)}</div>;
}
function Qs({ items }: { items: string[] }) {
  return <ol className="tool-demo-list">{items.map((q, i) => <motion.li key={q} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}><span>{String(i + 1).padStart(2, "0")}</span>{q}</motion.li>)}</ol>;
}

export function ToolDemo({ kind }: { kind: DemoKind }) {
  const tabs = DEMOS[kind];
  const [active, setActive] = useState(0);
  const tab = tabs[active];
  return (
    <div className="tool-demo">
      <div className="tool-demo-bar"><span className="preview-dots"><i /><i /><i /></span><span>Live preview · sample output</span><span className="tool-demo-live"><i /> LIVE</span></div>
      <div className="tool-demo-scene"><ToolAnimation kind={kind === "kit" ? "questions" : kind} /></div>
      <div className="tool-demo-tabs" role="tablist" aria-label="Preview samples">
        {tabs.map((t, i) => <button key={t.label} role="tab" aria-selected={i === active} onClick={() => setActive(i)}>{t.label}</button>)}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={active} className="tool-demo-panel" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
          <p className="tool-demo-title">{tab.title}</p>
          {tab.body}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
