"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const COURSES = 5;

type HeroAssemblyProps = {
  src: string;
  alt: string;
};

export function HeroAssembly({ src, alt }: HeroAssemblyProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const sheet = root.current;
      if (!sheet) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const storeys = gsap.utils.toArray<HTMLElement>("[data-storey]", sheet).slice().reverse();
      const marks = gsap.utils.toArray<SVGPathElement>("[data-mark]", sheet);
      const plinth = sheet.querySelector<HTMLElement>("[data-plinth]");

      const play = () => {
        const grid = gsap.utils.toArray<SVGGeometryElement>("[data-grid]", sheet);
        const timeline = gsap.timeline({ delay: 0.45 });
        if (plinth) {
          timeline.fromTo(plinth, { scaleX: 0 }, { scaleX: 1, duration: 0.55, ease: "power2.inOut" }, 0);
        }
        timeline.fromTo(
          storeys,
          {
            y: (index) => (index === 0 ? 64 : 22),
            x: (index) => (index === 0 ? 0 : index % 2 === 0 ? -84 : 84),
            opacity: 0,
            boxShadow: "0 18px 26px rgba(30,26,22,0.28)",
          },
          {
            y: 0,
            x: 0,
            opacity: 1,
            boxShadow: "0 0 0 rgba(30,26,22,0)",
            duration: 1.05,
            stagger: 0.13,
            ease: "power3.out",
          },
          0.12,
        );
        if (marks.length) {
          timeline.fromTo(
            marks,
            { strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 0.7, stagger: 0.08, ease: "power2.out" },
            0.55,
          );
        }
        if (grid.length) {
          timeline.fromTo(
            grid,
            { strokeDashoffset: 1, opacity: 0 },
            { strokeDashoffset: 0, opacity: 0.42, duration: 1.15, stagger: 0.04, ease: "power2.out" },
            0.35,
          );
        }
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
    <figure ref={root} className="hero-sheet">
      <div className="hero-frame">
        <div className="hero-build">
          {Array.from({ length: COURSES }, (_, index) => (
            <div
              key={index}
              data-storey
              className="hero-storey"
              style={{
                top: `${(index * 100) / COURSES}%`,
                height: `${100 / COURSES}%`,
                zIndex: index + 1,
              }}
            >
              <div className="hero-storey-plate" style={{ top: `${-index * 100}%`, height: `${COURSES * 100}%` }}>
                <Image
                  src={src}
                  alt={index === 0 ? alt : ""}
                  fill
                  priority
                  sizes="(max-width: 1024px) 88vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
        <svg className="hero-marks" viewBox="0 0 100 100" aria-hidden="true">
          <path data-mark d="M3 16 V3 H16" pathLength="1" />
          <path data-mark d="M84 3 H97 V16" pathLength="1" />
          <path data-mark d="M97 84 V97 H84" pathLength="1" />
          <path data-mark d="M16 97 H3 V84" pathLength="1" />
        </svg>
        <svg className="hero-grid" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path data-grid className="sheet-line" d="M0 20 H100" pathLength="1" />
          <path data-grid className="sheet-line" d="M0 40 H100" pathLength="1" />
          <path data-grid className="sheet-line" d="M0 60 H100" pathLength="1" />
          <path data-grid className="sheet-line" d="M0 80 H100" pathLength="1" />
          <path data-grid className="sheet-line" d="M33 0 V100" pathLength="1" />
          <path data-grid className="sheet-line" d="M67 0 V100" pathLength="1" />
        </svg>
      </div>
      <div data-plinth className="hero-plinth" aria-hidden="true" />
      <figcaption className="mt-3 flex items-baseline justify-between text-[11px] tracking-[0.18em] text-stone uppercase">
        <span>Facade study</span>
        <span>A-01</span>
      </figcaption>
    </figure>
  );
}
