"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export function FloorPlan() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const sheet = root.current;
      if (!sheet) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const play = () => {
        const lines = gsap.utils.toArray<SVGGeometryElement>("[data-draw]", sheet);
        const columns = gsap.utils.toArray<SVGCircleElement>("[data-column]", sheet);
        const timeline = gsap.timeline({ delay: 0.08 });
        timeline.fromTo(
          lines,
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 1.2, stagger: 0.07, ease: "power2.inOut" },
          0,
        );
        timeline.fromTo(
          columns,
          { scale: 0, opacity: 0, transformOrigin: "50% 50%", transformBox: "fill-box" },
          { scale: 1, opacity: 1, duration: 0.45, stagger: 0.05, ease: "power3.out" },
          0.55,
        );
      };

      if (document.documentElement.dataset.intro === "pending") {
        const onDone = () => play();
        window.addEventListener("aakar-intro-done", onDone, { once: true });
        return () => window.removeEventListener("aakar-intro-done", onDone);
      }

      play();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="plan-sheet mt-8 max-w-[17rem] text-ink">
      <svg viewBox="0 0 300 168" className="h-auto w-full overflow-visible" aria-hidden="true">
        <path data-draw className="sheet-line" d="M18 16 H210 V128 H132" pathLength="1" />
        <path data-draw className="sheet-line" d="M108 128 H18 V16" pathLength="1" />
        <path data-draw className="sheet-line" d="M64 48 H164 V100 H64 Z" pathLength="1" />
        <path data-draw className="sheet-line" d="M18 148 H210" pathLength="1" />
        <path data-draw className="sheet-line" d="M18 142 V154 M210 142 V154" pathLength="1" />
        <path data-draw className="sheet-line" d="M258 34 V78" pathLength="1" />
        <path data-draw className="sheet-line" d="M252 40 L258 26 L264 40" pathLength="1" />
        <path data-draw className="sheet-line" d="M274 108 H292" pathLength="1" />
        <circle data-column className="sheet-column" cx="64" cy="48" r="3.2" />
        <circle data-column className="sheet-column" cx="164" cy="48" r="3.2" />
        <circle data-column className="sheet-column" cx="64" cy="100" r="3.2" />
        <circle data-column className="sheet-column" cx="164" cy="100" r="3.2" />
        <circle data-draw className="sheet-line" cx="258" cy="108" r="7" pathLength="1" />
      </svg>
      <p className="mt-2 flex items-baseline justify-between text-[11px] tracking-[0.18em] text-stone uppercase">
        <span>Courtyard plan</span>
        <span>Not to scale</span>
      </p>
    </div>
  );
}
