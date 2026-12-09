"use client";

import { useRef, useState, type CSSProperties } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type Bay = {
  title: string;
  text: string;
};

export function MeasuredBays({ items }: { items: readonly Bay[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const columns = items.map((_, index) => (index === active ? "1.7fr" : "0.82fr")).join(" ");

  useGSAP(
    () => {
      const scope = root.current;
      if (!scope) return;
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const roof = scope.querySelector("[data-roof]");
        const piers = gsap.utils.toArray<HTMLElement>("[data-pier]", scope);
        const lines = gsap.utils.toArray<SVGGeometryElement>("[data-bay-line]", scope);
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: scope, start: "top 78%", once: true },
        });
        if (roof) timeline.fromTo(roof, { scaleX: 0 }, { scaleX: 1, duration: 1.05, ease: "power3.inOut" }, 0);
        timeline.fromTo(piers, { scaleY: 0 }, { scaleY: 1, duration: 0.85, stagger: 0.08, ease: "power3.out" }, 0.12);
        timeline.fromTo(lines, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.05, stagger: 0.045, ease: "power2.inOut" }, 0.2);
      });
      return () => media.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <div className="flex items-center justify-between text-[11px] tracking-[0.18em] text-stone uppercase">
        <span>Elevation A-04</span>
        <span>Not to scale</span>
      </div>
      <div data-roof className="bay-roof mt-3 h-px bg-ink" />
      <div
        className="grid grid-cols-1 border-x border-b border-line md:min-h-[28rem] md:[grid-template-columns:var(--bays)]"
        style={{ "--bays": columns } as CSSProperties}
      >
        {items.map((item, index) => {
          const open = index === active;
          return (
            <article
              key={item.title}
              data-bay
              onMouseEnter={() => setActive(index)}
              className={`relative flex flex-col border-t border-line px-5 py-6 transition-colors duration-500 md:border-t-0 md:border-l md:first:border-l-0 ${open ? "is-open bg-paper-deep/70" : ""}`}
            >
              <span data-pier className="bay-pier" aria-hidden="true" />
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-[11px] tracking-[0.18em] text-stone">0{index + 1}</p>
                <p className="text-[11px] tracking-[0.16em] text-stone uppercase">{open ? "Occupied" : "Bay"}</p>
              </div>
              <div className="flex flex-1 items-center py-6">
                <BayDrawing title={item.title} open={open} />
              </div>
              <h3 className="font-serif text-3xl tracking-[-0.03em] md:text-4xl">
                <button
                  type="button"
                  aria-pressed={open}
                  onClick={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  className="text-left"
                >
                  {item.title}
                </button>
              </h3>
              <p
                className={`max-w-sm overflow-hidden text-sm leading-relaxed text-muted transition-all duration-500 ${open ? "mt-4 max-h-40 opacity-100" : "max-h-0 opacity-0 max-md:mt-4 max-md:max-h-40 max-md:opacity-100"}`}
              >
                {item.text}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function BayDrawing({ title, open }: { title: string; open: boolean }) {
  return (
    <svg
      viewBox="0 0 160 96"
      aria-hidden="true"
      className={`h-32 text-ink transition-all duration-700 ${open ? "w-full max-w-[16rem]" : "w-full max-w-[8.5rem] md:opacity-80"}`}
    >
      {title === "Care" ? <Care /> : title === "Value" ? <Value /> : title === "Time" ? <Time /> : <Quality />}
    </svg>
  );
}

function lineProps() {
  return {
    "data-bay-line": true,
    className: "sheet-line",
    pathLength: 1,
  } as const;
}

function Quality() {
  const line = lineProps();
  return (
    <>
      <path {...line} d="M28 14 V82 M58 14 V82 M28 14 H58 M28 82 H58" />
      <path {...line} d="M34 24 L52 38 M34 38 L52 52 M34 52 L52 66" />
      <path {...line} d="M78 14 V82 M72 14 H84 M72 82 H84 M78 48 H96" />
    </>
  );
}

function Care() {
  const line = lineProps();
  return (
    <>
      <path {...line} d="M22 18 H138 V80 H22 Z" />
      <path {...line} d="M80 18 V46 M80 62 V80" />
      <path {...line} d="M80 46 A18 18 0 0 1 98 64" />
      <path {...line} d="M22 49 H68" />
    </>
  );
}

function Value() {
  const line = lineProps();
  return (
    <>
      <path {...line} d="M20 16 H140 V82 H20 Z" />
      <path {...line} d="M58 36 H112 V68 H58 Z" />
      <path {...line} d="M20 16 L32 8 H152 L140 16" />
    </>
  );
}

function Time() {
  const line = lineProps();
  return (
    <>
      <path {...line} d="M22 74 H138" />
      <path {...line} d="M22 58 H138" />
      <path {...line} d="M22 42 H112" />
      <path {...line} d="M22 26 H74" />
      <path {...line} d="M22 82 V18 M30 82 V18" />
    </>
  );
}
