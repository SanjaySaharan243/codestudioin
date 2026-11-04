import { useEffect, useMemo, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Clock, Eye, Layers, ListTree, RotateCcw, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MarkdownContent } from "../LanguageCoursePage";

/* ---------- Lesson splitting: turns one long module into step cards ---------- */
export function splitSections(content: string) {
  const parts = content.split(/\n(?=### )/);
  const intro = parts[0].startsWith("### ") ? "" : parts.shift() ?? "";
  const sections = parts.map((p) => {
    const [first, ...rest] = p.split("\n");
    return { title: first.replace(/^###\s*/, "").replace(/^\d+(\.\d+)*\s*/, ""), body: rest.join("\n").trim() };
  });
  if (intro.trim()) sections.unshift({ title: "Overview", body: intro.trim() });
  return sections.filter((s) => s.body.length > 0);
}
const minutes = (text: string) => Math.max(1, Math.round(text.split(/\s+/).length / 200));

export function ReactLessonStepper({ content, moduleNumber }: { content: string; moduleNumber: number }) {
  const sections = useMemo(() => splitSections(content), [content]);
  const [step, setStep] = useState(0);
  const [readAll, setReadAll] = useState(false);
  useEffect(() => setStep(0), [moduleNumber]);
  const total = minutes(content);
  const s = sections[step];
  const Widget = WIDGETS[moduleNumber];
  if (!sections.length) return <MarkdownContent syntaxColors content={content} />;
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="inline-flex items-center gap-1 rounded-full border border-border bg-muted px-3 py-1 text-muted-foreground"><Clock className="h-3.5 w-3.5" />{total} min read</span>
        <span className="inline-flex items-center gap-1 rounded-full border border-border bg-muted px-3 py-1 text-muted-foreground"><Layers className="h-3.5 w-3.5" />{sections.length} steps</span>
        {Widget && <span className="inline-flex items-center gap-1 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-primary"><Sparkles className="h-3.5 w-3.5" />Interactive lab</span>}
        <Button size="sm" variant="ghost" className="ml-auto" onClick={() => setReadAll((v) => !v)}>
          <ListTree className="h-4 w-4" />{readAll ? "Step-by-step" : "Read all"}
        </Button>
      </div>

      {Widget && <Widget />}

      {readAll ? (
        <MarkdownContent syntaxColors content={content} />
      ) : (
        <div className="grid gap-5 lg:grid-cols-[1fr_200px]">
          <article className="min-w-0 rounded-2xl border border-border bg-card p-5 shadow-sm md:p-7">
            <div className="mb-4 flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-sm font-bold text-primary-foreground">{step + 1}</span>
              <h3 className="text-xl font-bold tracking-tight md:text-2xl">{s.title}</h3>
            </div>
            <div className="mb-5 h-1 overflow-hidden rounded-full bg-muted">
              <div className="h-full bg-primary transition-all duration-500" style={{ width: `${((step + 1) / sections.length) * 100}%` }} />
            </div>
            <div key={step} className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <MarkdownContent syntaxColors content={s.body} />
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
              <Button variant="ghost" disabled={step === 0} onClick={() => setStep(step - 1)}><ChevronLeft className="h-4 w-4" />Back</Button>
              <span className="text-xs text-muted-foreground">Step {step + 1} of {sections.length}</span>
              <Button disabled={step === sections.length - 1} onClick={() => setStep(step + 1)}>Continue<ChevronRight className="h-4 w-4" /></Button>
            </div>
          </article>
          <nav aria-label="On this page" className="hidden lg:block">
            <div className="sticky top-24 space-y-1">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">On this page</p>
              {sections.map((x, i) => (
                <button key={i} onClick={() => setStep(i)} className={`block w-full rounded-lg border-l-2 px-3 py-1.5 text-left text-sm transition-colors ${i === step ? "border-primary bg-primary/10 font-medium text-primary" : i < step ? "border-primary/40 text-foreground/80" : "border-border text-muted-foreground hover:text-foreground"}`}>
                  {x.title}
                </button>
              ))}
            </div>
          </nav>
        </div>
      )}

      {QUIZZES[moduleNumber] && <ModuleQuiz key={moduleNumber} items={QUIZZES[moduleNumber]!} />}
    </div>
  );
}

/* ---------- Checkpoint quizzes ---------- */
type Q = { q: string; options: string[]; answer: number; why: string };
const QUIZZES: Partial<Record<number, Q[]>> = {
  1: [
    { q: "What does 'declarative UI' mean in React?", options: ["You manually update DOM nodes", "You describe UI for a given state and React syncs the DOM", "You write HTML templates on the server"], answer: 1, why: "React computes the minimal DOM changes from your description of UI = f(state)." },
    { q: "Which tool is the modern recommended way to start a React app?", options: ["Create React App", "Vite", "Grunt"], answer: 1, why: "CRA is deprecated; Vite gives instant dev server and fast builds." },
  ],
  2: [
    { q: "JSX `<h1 className='t'>Hi</h1>` compiles to…", options: ["document.createElement('h1')", "a jsx()/React.createElement call returning an object", "an HTML string"], answer: 1, why: "JSX is syntax sugar for function calls that return plain element objects." },
    { q: "Why must a component return a single root?", options: ["A function can return only one value", "Browsers require it", "For CSS"], answer: 0, why: "Wrap siblings in a Fragment <>…</> to return one expression." },
  ],
  3: [
    { q: "Props in React are…", options: ["Mutable by the child", "Read-only inputs passed from parent", "Global variables"], answer: 1, why: "Data flows one way: parent → child. Children request changes via callbacks." },
    { q: "How does a child notify a parent?", options: ["Edit props directly", "Call a callback passed as a prop", "Use document events only"], answer: 1, why: "Lifting state up + callback props is the core data-flow pattern." },
  ],
  4: [
    { q: "After `setCount(count + 1)` twice in one handler, count increases by…", options: ["2", "1", "0"], answer: 1, why: "Both read the same stale snapshot. Use setCount(c => c + 1) for sequential updates." },
    { q: "Updating state with a mutated array (push) usually…", options: ["Re-renders correctly", "Fails to re-render because reference is unchanged", "Throws an error"], answer: 1, why: "React compares by reference — create a new array: [...items, x]." },
  ],
  5: [
    { q: "Why are `key`s needed in lists?", options: ["Styling", "To let React identify items across renders", "SEO"], answer: 1, why: "Stable keys let reconciliation match items; index keys break on reorder." },
    { q: "`{count && <Badge/>}` with count = 0 renders…", options: ["Nothing", "0", "false"], answer: 1, why: "0 is a renderable value. Use count > 0 && …" },
  ],
  6: [
    { q: "useEffect with an empty dependency array runs…", options: ["Every render", "After the first mount (and cleanup on unmount)", "Before render"], answer: 1, why: "[] means no reactive values — it syncs once after mount." },
    { q: "The cleanup function runs…", options: ["Only on unmount", "Before the next effect run and on unmount", "Never"], answer: 1, why: "Cleanup removes the previous subscription before re-subscribing." },
  ],
  7: [
    { q: "A race condition in data fetching happens when…", options: ["An older request resolves after a newer one", "Network is slow", "JSON is invalid"], answer: 0, why: "Use AbortController or an 'ignore' flag in cleanup." },
  ],
  8: [
    { q: "A controlled input is one where…", options: ["The DOM owns the value", "React state owns the value via value + onChange", "It has a ref"], answer: 1, why: "State is the single source of truth for the input." },
  ],
  9: [
    { q: "Main cost of putting fast-changing state in one Context?", options: ["Every consumer re-renders on change", "Context can't hold objects", "It breaks SSR"], answer: 0, why: "Split contexts or memoize values to limit re-renders." },
  ],
  10: [
    { q: "A reducer must be…", options: ["Async", "A pure function (state, action) → newState", "A class"], answer: 1, why: "No side effects, no mutation — return new state." },
  ],
  12: [
    { q: "Changing `ref.current`…", options: ["Triggers a re-render", "Does not trigger a re-render", "Resets state"], answer: 1, why: "Refs hold mutable values that survive renders without rendering." },
  ],
  13: [
    { q: "React.memo skips re-render when…", options: ["Props are shallowly equal", "State changes", "Always"], answer: 0, why: "New object/function props each render defeat memo — pair with useMemo/useCallback." },
  ],
  14: [
    { q: "React Router's <Link> differs from <a> because it…", options: ["Reloads the page", "Navigates client-side without a full reload", "Only works with hash URLs"], answer: 1, why: "It updates history and renders the matching route in place." },
  ],
  15: [
    { q: "Error boundaries catch errors in…", options: ["Event handlers", "Rendering of child components", "setTimeout callbacks"], answer: 1, why: "Handler/async errors need try/catch." },
  ],
};

function ModuleQuiz({ items }: { items: Q[] }) {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const done = Object.keys(picked).length;
  const score = items.filter((it, i) => picked[i] === it.answer).length;
  return (
    <section className="rounded-2xl border border-primary/30 bg-primary/5 p-5 md:p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Checkpoint</p>
          <h3 className="text-lg font-bold">Test what you just learned</h3>
        </div>
        {done === items.length && <span className="rounded-full bg-primary px-3 py-1 text-sm font-semibold text-primary-foreground">{score}/{items.length}</span>}
      </div>
      <div className="space-y-5">
        {items.map((it, i) => (
          <div key={i}>
            <p className="mb-2 font-medium">{i + 1}. {it.q}</p>
            <div className="grid gap-2">
              {it.options.map((o, j) => {
                const chosen = picked[i] !== undefined;
                const state = !chosen ? "" : j === it.answer ? "border-primary bg-primary/10" : picked[i] === j ? "border-destructive bg-destructive/10" : "opacity-60";
                return (
                  <button key={j} disabled={chosen} onClick={() => setPicked((p) => ({ ...p, [i]: j }))} className={`flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-left text-sm transition-all hover:border-primary/60 ${state}`}>
                    {chosen && j === it.answer && <Check className="h-4 w-4 text-primary" />}
                    {chosen && picked[i] === j && j !== it.answer && <X className="h-4 w-4 text-destructive" />}
                    {o}
                  </button>
                );
              })}
            </div>
            {picked[i] !== undefined && <p className="mt-2 text-sm text-muted-foreground animate-in fade-in">💡 {it.why}</p>}
          </div>
        ))}
      </div>
      {done > 0 && <Button variant="ghost" size="sm" className="mt-4" onClick={() => setPicked({})}><RotateCcw className="h-4 w-4" />Retry</Button>}
    </section>
  );
}

/* ---------- Interactive labs ---------- */
function Lab({ title, hint, children }: { title: string; hint: string; children: React.ReactNode }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <header className="flex items-center gap-2 border-b border-border bg-muted/50 px-5 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" /><span className="h-2.5 w-2.5 rounded-full bg-accent" /><span className="h-2.5 w-2.5 rounded-full bg-primary/70" />
        <span className="ml-2 text-sm font-semibold">{title}</span>
        <span className="ml-auto hidden text-xs text-muted-foreground sm:block">{hint}</span>
      </header>
      <div className="p-5">{children}</div>
    </section>
  );
}

/** Module 1: Virtual DOM diff — shows only changed nodes flash. */
export function VirtualDomLab() {
  const [items, setItems] = useState(["Arrays", "Graphs", "DP"]);
  const [changed, setChanged] = useState<number | null>(null);
  const [ops, setOps] = useState(0);
  const mutate = (fn: (a: string[]) => string[], idx: number) => { setItems(fn); setChanged(idx); setOps((o) => o + 1); setTimeout(() => setChanged(null), 700); };
  return (
    <Lab title="Virtual DOM Diff Lab" hint="Click actions — only changed nodes repaint">
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase text-muted-foreground">state</p>
          <pre className="rounded-xl bg-muted p-3 text-xs">{JSON.stringify({ topics: items }, null, 2)}</pre>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button size="sm" onClick={() => mutate((a) => [...a, `Topic ${a.length + 1}`], items.length)}>+ Add</Button>
            <Button size="sm" variant="outline" onClick={() => mutate((a) => a.map((x, i) => (i === 1 ? x.endsWith("✓") ? x.slice(0, -2) : `${x} ✓` : x)), 1)}>Toggle #2</Button>
            <Button size="sm" variant="ghost" disabled={items.length < 2} onClick={() => mutate((a) => a.slice(0, -1), -1)}>Remove last</Button>
          </div>
        </div>
        <div>
          <p className="mb-2 text-xs font-semibold uppercase text-muted-foreground">real DOM (&lt;ul&gt;)</p>
          <ul className="space-y-1.5 rounded-xl border border-dashed border-border p-3">
            {items.map((x, i) => (
              <li key={i} className={`rounded-lg px-3 py-1.5 text-sm transition-all duration-500 ${changed === i ? "scale-[1.03] bg-primary text-primary-foreground" : "bg-muted"}`}>&lt;li&gt; {x}</li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-muted-foreground">DOM patches applied: <b className="text-primary">{ops}</b> — React touched 1 node each time, not the whole list.</p>
        </div>
      </div>
    </Lab>
  );
}

/** Module 3: props flow down, events flow up. */
function PropsFlowLab() {
  const [likes, setLikes] = useState(0);
  const [pulse, setPulse] = useState<"down" | "up" | null>(null);
  const like = () => { setPulse("up"); setTimeout(() => { setLikes((l) => l + 1); setPulse("down"); setTimeout(() => setPulse(null), 500); }, 450); };
  const box = "rounded-xl border-2 px-4 py-3 text-center text-sm font-mono transition-all duration-300";
  return (
    <Lab title="Props Flow Visualizer" hint="Data flows down · events flow up">
      <div className="mx-auto flex max-w-md flex-col items-center gap-2">
        <div className={`${box} ${pulse === "up" ? "border-primary bg-primary/10" : "border-border"}`}>&lt;App&gt; state: likes = <b className="text-primary">{likes}</b></div>
        <div className="text-xs text-muted-foreground">{pulse === "up" ? "▲ onLike() called" : "▼ likes={" + likes + "}"}</div>
        <div className={`${box} ${pulse === "down" ? "border-primary bg-primary/10" : "border-border"}`}>&lt;PostCard likes={"{"}{likes}{"}"} /&gt;</div>
        <div className="text-xs text-muted-foreground">▼ props</div>
        <div className={`${box} border-border`}>&lt;LikeButton onLike={"{fn}"} /&gt; <Button size="sm" className="ml-2" onClick={like}>❤ Like</Button></div>
      </div>
    </Lab>
  );
}

/** Module 4: batching & stale state. */
function StateBatchLab() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const [renders, setRenders] = useState(0);
  return (
    <Lab title="State Batching Lab" hint="Same 3 calls, different results">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl bg-muted p-4">
          <pre className="text-xs">{`setCount(count + 1);\nsetCount(count + 1);\nsetCount(count + 1);`}</pre>
          <p className="my-3 text-3xl font-bold">{a}</p>
          <Button size="sm" variant="outline" onClick={() => { setA(a + 1); setA(a + 1); setA(a + 1); setRenders((r) => r + 1); }}>Run (stale snapshot)</Button>
        </div>
        <div className="rounded-xl bg-muted p-4">
          <pre className="text-xs">{`setCount(c => c + 1);\nsetCount(c => c + 1);\nsetCount(c => c + 1);`}</pre>
          <p className="my-3 text-3xl font-bold text-primary">{b}</p>
          <Button size="sm" onClick={() => { setB((c) => c + 1); setB((c) => c + 1); setB((c) => c + 1); setRenders((r) => r + 1); }}>Run (updater fn)</Button>
        </div>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">Re-renders triggered: <b>{renders}</b> — React batches all three updates into one render.</p>
    </Lab>
  );
}

/** Module 5: keys. */
function KeysLab() {
  const [list, setList] = useState([{ id: 1, n: "Amazon" }, { id: 2, n: "Google" }, { id: 3, n: "Microsoft" }]);
  const [useIndex, setUseIndex] = useState(true);
  return (
    <Lab title="Why Keys Matter" hint="Type in a box, then shuffle">
      <div className="mb-3 flex flex-wrap gap-2">
        <Button size="sm" variant={useIndex ? "default" : "outline"} onClick={() => setUseIndex(true)}>key = index</Button>
        <Button size="sm" variant={!useIndex ? "default" : "outline"} onClick={() => setUseIndex(false)}>key = item.id</Button>
        <Button size="sm" variant="ghost" onClick={() => setList((l) => [l[l.length - 1], ...l.slice(0, -1)])}>↻ Rotate list</Button>
      </div>
      <div className="space-y-2">
        {list.map((x, i) => (
          <div key={useIndex ? i : x.id} className="flex items-center gap-3">
            <span className="w-24 text-sm font-medium">{x.n}</span>
            <input placeholder={`Notes for ${x.n}`} className="flex-1 rounded-lg border border-input bg-background px-3 py-1.5 text-sm" />
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-muted-foreground">{useIndex ? "⚠ With index keys your typed notes stay in place while labels move — state gets attached to the wrong company." : "✓ With stable ids, inputs move with their item."}</p>
    </Lab>
  );
}

/** Module 6: effect lifecycle timeline. */
function EffectLab() {
  const [mounted, setMounted] = useState(true);
  const [dep, setDep] = useState(1);
  const [log, setLog] = useState<string[]>(["render #1", "effect run (userId=1)"]);
  const push = (...l: string[]) => setLog((x) => [...x, ...l].slice(-8));
  return (
    <Lab title="useEffect Lifecycle Timeline" hint="Watch the order of render → cleanup → effect">
      <pre className="mb-3 rounded-xl bg-muted p-3 text-xs">{`useEffect(() => {\n  subscribe(userId);\n  return () => unsubscribe(userId);\n}, [userId]);`}</pre>
      <div className="mb-3 flex flex-wrap gap-2">
        <Button size="sm" disabled={!mounted} onClick={() => { push("render", `cleanup (userId=${dep})`, `effect run (userId=${dep + 1})`); setDep(dep + 1); }}>Change userId</Button>
        <Button size="sm" variant="outline" disabled={!mounted} onClick={() => push("render", "effect skipped — deps unchanged")}>Unrelated re-render</Button>
        <Button size="sm" variant="ghost" onClick={() => { if (mounted) push(`cleanup (userId=${dep})`, "unmounted"); else push("render", `effect run (userId=${dep})`); setMounted(!mounted); }}>{mounted ? "Unmount" : "Mount"}</Button>
      </div>
      <ol className="space-y-1 border-l-2 border-primary/40 pl-4 text-sm">
        {log.map((l, i) => <li key={i + l} className={`animate-in fade-in slide-in-from-left-2 ${l.startsWith("cleanup") ? "text-destructive" : l.startsWith("effect run") ? "text-primary" : "text-muted-foreground"}`}>{l}</li>)}
      </ol>
    </Lab>
  );
}

/** Module 13: memo. */
function MemoLab() {
  const [count, setCount] = useState(0);
  const [memo, setMemo] = useState(false);
  const [childRenders, setChildRenders] = useState(1);
  return (
    <Lab title="React.memo Render Counter" hint="Parent updates — does the child re-render?">
      <div className="flex flex-wrap items-center gap-3">
        <Button size="sm" onClick={() => { setCount(count + 1); if (!memo) setChildRenders((r) => r + 1); }}>Parent count: {count}</Button>
        <Button size="sm" variant={memo ? "default" : "outline"} onClick={() => setMemo(!memo)}>{memo ? "✓ wrapped in React.memo" : "Wrap child in React.memo"}</Button>
      </div>
      <div className={`mt-4 rounded-xl border-2 p-4 transition-colors ${memo ? "border-primary/50" : "border-destructive/40"}`}>
        <p className="font-mono text-sm">&lt;ExpensiveChart data={"{stableData}"} /&gt;</p>
        <p className="mt-1 text-sm">Child renders: <b className={memo ? "text-primary" : "text-destructive"}>{childRenders}</b></p>
      </div>
    </Lab>
  );
}

const WIDGETS: Partial<Record<number, () => React.JSX.Element>> = { 1: VirtualDomLab, 3: PropsFlowLab, 4: StateBatchLab, 5: KeysLab, 6: EffectLab, 13: MemoLab };

/* ---------- Q&A flashcard mode ---------- */
export function ReactFlashcard({ question, answer, number }: { question: string; answer: string; number: number }) {
  const [shown, setShown] = useState(false);
  useEffect(() => setShown(false), [number]);
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-border bg-card p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">Interviewer asks</p>
        <p className="mt-1 text-lg font-semibold">{question}</p>
        <p className="mt-3 text-sm text-muted-foreground">Say your answer out loud in 60 seconds, then reveal the model answer.</p>
      </div>
      {shown ? (
        <div className="animate-in fade-in slide-in-from-bottom-2"><MarkdownContent syntaxColors content={answer} /></div>
      ) : (
        <Button size="lg" className="w-full" onClick={() => setShown(true)}><Eye className="h-4 w-4" />Reveal model answer</Button>
      )}
    </div>
  );
}

/* ---------- Locked-visitor free preview ---------- */
export function ReactFreePreview({ modules }: { modules: { number: number; title: string }[] }) {
  return (
    <section className="cs-container py-14">
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary"><Sparkles className="h-3.5 w-3.5" />Free sample lesson</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">Don't just read React. <span className="text-primary">Play with it.</span></h2>
          <p className="mx-auto mt-2 max-w-2xl text-muted-foreground">Every premium module comes with step-by-step lessons, live labs like this one, and checkpoint quizzes. Try one now — no payment needed.</p>
        </div>
        <VirtualDomLab />
        <ModuleQuiz items={QUIZZES[1]!} />
        <div>
          <h3 className="mb-4 text-xl font-bold">What you unlock — {modules.length} modules</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map((m) => (
              <div key={m.number} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-muted text-xs font-bold">{String(m.number).padStart(2, "0")}</span>
                <span className="text-sm">{m.title.replace(/^Module \d+\s*[:–—-]\s*/i, "")}{WIDGETS[m.number] && <span className="ml-1 text-xs text-primary">· Live lab</span>}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
