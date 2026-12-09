"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const levels = ["01", "02", "03", "04"];

export function SectionElevation() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const cut = root.current;
        if (!cut) return;
        const marker = cut.querySelector<HTMLElement>("[data-marker]");
        const track = cut.querySelector<HTMLElement>("[data-track]");
        const plates = gsap.utils.toArray<HTMLElement>("[data-level]", cut);
        if (!marker || !track || !plates.length) return;

        let frame = 0;
        const tween = gsap.fromTo(
          marker,
          { y: 0 },
          {
            y: () => Math.max(0, track.offsetHeight - marker.offsetHeight),
            ease: "none",
            scrollTrigger: {
              trigger: document.documentElement,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.45,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const index = Math.min(plates.length - 1, Math.floor(self.progress * plates.length));
                cancelAnimationFrame(frame);
                frame = requestAnimationFrame(() => {
                  plates.forEach((plate, plateIndex) => {
                    plate.classList.toggle("is-active", plateIndex === index);
                  });
                });
              },
            },
          },
        );

        return () => {
          cancelAnimationFrame(frame);
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });

      return () => media.revert();
    },
    { scope: root },
  );

  return (
    <aside ref={root} className="section-cut" aria-hidden="true">
      <p className="section-cut-kicker">Section</p>
      <div className="mt-3 flex items-stretch gap-3">
        <div data-track className="section-cut-track">
          <span data-marker className="section-cut-marker" />
          {levels.map((level) => (
            <span key={level} className="section-cut-tick" />
          ))}
        </div>
        <ol className="flex h-36 flex-col justify-between">
          {levels.map((level) => (
            <li key={level} data-level className="section-cut-level">
              {level}
            </li>
          ))}
        </ol>
      </div>
    </aside>
  );
}
