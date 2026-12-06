import { useState } from "react";

export type MentorState = "idle" | "speaking" | "listening" | "thinking";
const PERSONAS = { aria: { name: "Aria", tone: "Warm & Encouraging" }, kabir: { name: "Kabir", tone: "Calm & Technical" } } as const;
type PersonaId = keyof typeof PERSONAS;

function wavePath(amp: number, phase: number) {
  let d = "M0 20";
  for (let x = 0; x <= 240; x += 6) d += ` L${x} ${(20 + Math.sin(x / 18 + phase) * amp * Math.sin((x / 240) * Math.PI)).toFixed(2)}`;
  return d;
}

export function MentorAvatar({ state, compact = false }: { state: MentorState; compact?: boolean }) {
  const [persona, setPersona] = useState<PersonaId>("aria");
  const p = PERSONAS[persona];
  const caption = state === "speaking" ? `${p.name} is speaking…` : state === "listening" ? "Listening… take your time, no rush." : state === "thinking" ? "Reviewing your answer…" : "Getting ready for you…";
  return <div className={`mentor-card is-${state}`}>
    <div className="mentor-header">
      <h2 className="min-w-0 truncate font-display text-xl font-bold">{p.name}{!compact && " · "}<span className="text-muted-foreground font-medium">Your AI Interview Mentor</span></h2>
      <div className="mentor-switch" role="radiogroup" aria-label="Choose your mentor">
        {(Object.keys(PERSONAS) as PersonaId[]).map(id => <button key={id} type="button" role="radio" aria-checked={persona === id} title={`${PERSONAS[id].name} (${PERSONAS[id].tone})`} onClick={() => setPersona(id)} className={persona === id ? "is-on" : ""}>{PERSONAS[id].name}</button>)}
      </div>
    </div>
    <p className="text-xs text-muted-foreground">{p.name} ({p.tone})</p>
    <div className="mentor-orb" aria-hidden="true">
      <span className="mentor-ring" /><span className="mentor-ripple" /><span className="mentor-ripple mentor-ripple-2" />
      <span className="mentor-blob mentor-blob-a" /><span className="mentor-blob mentor-blob-b" /><span className="mentor-blob mentor-blob-c" />
      <span className="mentor-core" />
    </div>
    <span role="status" className="mentor-badge">{caption}</span>
    <svg className="mentor-wave" viewBox="0 0 240 40" aria-hidden="true" preserveAspectRatio="none">
      <path className="mentor-wave-a" d={wavePath(state === "speaking" ? 12 : 0, 0)} />
      <path className="mentor-wave-b" d={wavePath(state === "speaking" ? 7 : 0, 2)} />
    </svg>
  </div>;
}
