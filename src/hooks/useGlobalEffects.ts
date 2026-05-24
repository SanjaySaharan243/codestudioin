import { useEffect } from "react";

/**
 * Mount once at App root. Sets up:
 *  - IntersectionObserver for .reveal-3d elements
 *  - mousemove tilt for .tilt-card elements
 *  - count-up animation for [data-countup] elements when scrolled into view
 */
export function useGlobalEffects() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Reveal observer
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const delay = Number((e.target as HTMLElement).dataset.delay || 0);
            setTimeout(() => e.target.classList.add("visible"), delay * 80);
            revealObserver.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    // Count-up observer
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          const target = Number(el.dataset.countup || 0);
          const suffix = el.dataset.suffix || "";
          const duration = 1800;
          let start: number | null = null;
          const step = (ts: number) => {
            if (!start) start = ts;
            const p = Math.min((ts - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent =
              Math.floor(eased * target).toLocaleString("en-IN") + suffix;
            if (p < 1) requestAnimationFrame(step);
          };
          if (reduce) {
            el.textContent = target.toLocaleString("en-IN") + suffix;
          } else {
            requestAnimationFrame(step);
          }
          countObserver.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );

    const scan = () => {
      document.querySelectorAll<HTMLElement>(".reveal-3d:not(.visible)").forEach((el, i) => {
        if (!el.dataset.delay) el.dataset.delay = String(i % 4);
        revealObserver.observe(el);
      });
      document.querySelectorAll<HTMLElement>("[data-countup]").forEach((el) => {
        if (el.dataset.counted) return;
        el.dataset.counted = "1";
        countObserver.observe(el);
      });
    };

    scan();
    const mo = new MutationObserver(() => scan());
    mo.observe(document.body, { childList: true, subtree: true });

    // Tilt handler delegation
    const onMove = (e: MouseEvent) => {
      if (reduce) return;
      const t = e.target;
      if (!(t instanceof Element)) return;
      const target = t.closest<HTMLElement>(".tilt-card");
      if (!target) return;
      const r = target.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      target.style.transform = `perspective(600px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale(1.02)`;
      target.style.transition = "transform 0.1s ease";
    };
    const onLeave = (e: MouseEvent) => {
      const t = e.target;
      if (!(t instanceof Element)) return;
      const target = t.closest<HTMLElement>(".tilt-card");
      if (!target) return;
      target.style.transform = "";
      target.style.transition = "transform 0.4s ease";
    };
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave, true);

    return () => {
      revealObserver.disconnect();
      countObserver.disconnect();
      mo.disconnect();
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave, true);
    };
  }, []);
}
