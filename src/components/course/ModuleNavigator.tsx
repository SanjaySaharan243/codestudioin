import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2, Minimize2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ModuleNavigator({ modules, selected, onSelect }: { modules: { id: string; title: string; number: number }[]; selected: number; onSelect: (index: number) => void }) {
  const [focus, setFocus] = useState(false);
  useEffect(() => {
    const room = document.getElementById("modules");
    room?.classList.toggle("td-course-focus", focus);
    if (!focus) return;
    const old = document.body.style.overflow; document.body.style.overflow = "hidden";
    const exit = (event: KeyboardEvent) => { if (event.key === "Escape") setFocus(false); };
    document.addEventListener("keydown", exit);
    return () => { room?.classList.remove("td-course-focus"); document.body.style.overflow = old; document.removeEventListener("keydown", exit); };
  }, [focus]);
  return <div className="vault-module-navigator"><div className="td-room-top"><div><span className="cs-eyebrow">YOUR LEARNING WORKSPACE</span><h2>One concept. Real understanding.</h2></div><Button variant="outline" size="sm" onClick={() => setFocus(value => !value)}>{focus ? <Minimize2 /> : <Maximize2 />}{focus ? "Exit focus" : "Focus mode"}</Button></div><label className="sr-only" htmlFor="vault-module-select">Select module</label><div className="vault-module-controls"><Button variant="ghost" size="icon" aria-label="Previous module" disabled={selected === 0} onClick={() => onSelect(selected - 1)}><ArrowLeft /></Button><select id="vault-module-select" className="depth-select" value={selected} onChange={event => onSelect(Number(event.target.value))}>{modules.map((module, index) => <option value={index} key={module.id}>{module.number}. {module.title}</option>)}</select><Button variant="ghost" size="icon" aria-label="Next module" disabled={selected === modules.length - 1} onClick={() => onSelect(selected + 1)}><ArrowRight /></Button></div></div>;
}