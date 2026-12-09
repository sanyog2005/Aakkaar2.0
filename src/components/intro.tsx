"use client";

import { gsap, useGSAP } from "@/lib/gsap";

export function Intro() {
  useGSAP(() => {
    if (document.documentElement.dataset.intro !== "pending") return;
    const overlay = document.getElementById("aakar-intro");
    const lockup = document.getElementById("aakar-intro-lockup");
    const site = document.getElementById("site");
    if (!overlay || !lockup) return;

    overlay.style.animation = "none";
    site?.setAttribute("inert", "");

    const timeline = gsap.timeline({
      onComplete: () => {
        sessionStorage.setItem("aakar-intro-seen", "1");
        delete document.documentElement.dataset.intro;
        site?.removeAttribute("inert");
      },
    });

    const plan = overlay.querySelectorAll<SVGGeometryElement>("[data-intro-line]");
    if (plan.length) {
      timeline.fromTo(
        plan,
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 0.85, stagger: 0.14, ease: "power2.inOut" },
        0,
      );
    }
    timeline.fromTo(lockup, { y: 18 }, { y: 0, duration: 0.55, ease: "power3.out" }, 0.12);
    timeline.add(() => {
      overlay.style.pointerEvents = "none";
      window.dispatchEvent(new Event("aakar-intro-done"));
    }, "+=0.12");
    timeline.to(
      overlay,
      { scaleY: 0, duration: 0.6, ease: "power3.inOut", transformOrigin: "top center" },
      "<",
    );

    return () => {
      site?.removeAttribute("inert");
    };
  });

  return null;
}
