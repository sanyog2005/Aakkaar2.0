"use client";

import { useEffect, useRef } from "react";

export function ViewLabel() {
  const label = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const allowed = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches;
    const node = label.current;
    if (!allowed || !node) return;

    const move = (event: PointerEvent) => {
      const target = event.target;
      const hit = target instanceof Element ? target.closest("[data-view]") : null;
      if (!hit) {
        node.style.opacity = "0";
        return;
      }
      node.style.opacity = "1";
      node.style.transform = `translate(${event.clientX + 18}px, ${event.clientY + 18}px)`;
    };

    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div
      ref={label}
      className="view-label pointer-events-none fixed top-0 left-0 z-50"
      aria-hidden="true"
    >
      <span className="bg-ink px-3 py-1.5 text-[11px] tracking-[0.18em] text-paper uppercase">View</span>
    </div>
  );
}
