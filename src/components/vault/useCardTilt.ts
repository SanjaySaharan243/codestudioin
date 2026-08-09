import { useEffect, useRef, useState } from "react";

/**
 * Perspective tilt driven by pointer position.
 * - Listener attaches only while the card is in the viewport.
 * - Disabled on touch/coarse pointers and when prefers-reduced-motion is set.
 */
export function useCardTilt(max = 7) {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    let attached = false;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--tilt-x", `${(-py * max).toFixed(2)}deg`);
      el.style.setProperty("--tilt-y", `${(px * max).toFixed(2)}deg`);
    };
    const reset = () => {
      el.style.setProperty("--tilt-x", "0deg");
      el.style.setProperty("--tilt-y", "0deg");
    };

    const attach = () => {
      if (attached) return;
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", reset);
      attached = true;
      setEnabled(true);
    };
    const detach = () => {
      if (!attached) return;
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", reset);
      reset();
      attached = false;
      setEnabled(false);
    };

    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? attach() : detach()), {
      rootMargin: "120px",
    });
    io.observe(el);
    return () => {
      io.disconnect();
      detach();
    };
  }, [max]);

  return { ref, enabled };
}
