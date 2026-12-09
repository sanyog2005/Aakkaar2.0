"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type ImageRevealProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

export function ImageReveal({ children, className, style }: ImageRevealProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const element = root.current;
      if (!element || element.offsetParent === null) return;

      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const scale = element.querySelector(".reveal-scale");
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: element,
            start: "top 86%",
            once: true,
          },
        });
        timeline.fromTo(
          element,
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.15, ease: "power3.out" },
          0,
        );
        if (scale) {
          timeline.fromTo(
            scale,
            { scale: 1.06 },
            { scale: 1, duration: 1.35, ease: "power3.out" },
            0,
          );
        }
      });
      return () => media.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} style={style} className={`will-reveal relative overflow-hidden bg-paper-deep ${className ?? ""}`}>
      <div className="media-zoom relative h-full w-full">
        <div className="reveal-scale relative h-full w-full">{children}</div>
      </div>
    </div>
  );
}
