"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

function playReveal(scope: HTMLElement) {
  const lines = gsap.utils.toArray<HTMLElement>('[data-reveal="line"]', scope);
  const hero = scope.querySelector<HTMLElement>('[data-reveal="hero"]');
  const timeline = gsap.timeline({ delay: 0.42 });

  if (lines.length) {
    timeline.fromTo(
      lines,
      { y: 0, yPercent: 110 },
      { y: 0, yPercent: 0, duration: 0.9, stagger: 0.08, ease: "power3.out" },
      0,
    );
  }

  if (hero) {
    timeline.fromTo(
      hero,
      { clipPath: "inset(12% 8% 12% 8%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 1.15, ease: "power3.out" },
      0,
    );
  }
}

export function PageTransition({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const scope = root.current;
      if (!scope) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      if (document.documentElement.dataset.intro === "pending") {
        const onDone = () => playReveal(scope);
        window.addEventListener("aakar-intro-done", onDone, { once: true });
        return () => window.removeEventListener("aakar-intro-done", onDone);
      }

      playReveal(scope);
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <div className="page-wipe pointer-events-none fixed inset-0 z-[60] bg-paper" aria-hidden="true" />
      <div id="content" tabIndex={-1} className="pt-[var(--nav-h)] outline-none">
        {children}
      </div>
    </div>
  );
}
