"use client";

import Link from "next/link";
import { useRef } from "react";
import { ProjectCard } from "@/components/project-card";
import { SiteImage } from "@/components/site-image";
import type { Project } from "@/content/projects";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

export function SelectedWork({ projects }: { projects: Project[] }) {
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const root = section.current;
        if (!root) return;
        const panels = gsap.utils.toArray<HTMLElement>("[data-panel]", root);
        const titles = gsap.utils.toArray<HTMLElement>("[data-title]", root);
        if (!panels.length || getComputedStyle(root).display === "none") return;

        let current = 0;
        let frame = 0;

        const apply = (index: number) => {
          if (index === current) return;
          current = index;
          panels.forEach((panel, panelIndex) => {
            const active = panelIndex === index;
            panel.classList.toggle("is-current", active);
            panel.style.zIndex = active ? "2" : "1";
          });
          titles.forEach((title, titleIndex) => {
            title.classList.toggle("is-active", titleIndex === index);
          });
        };

        const navPx = Math.round(document.querySelector("header")?.getBoundingClientRect().height ?? 80);
        const trigger = ScrollTrigger.create({
          trigger: root,
          start: `top ${navPx}px`,
          end: "bottom bottom",
          onUpdate: (self) => {
            const index = Math.min(panels.length - 1, Math.floor(self.progress * panels.length));
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => apply(index));
          },
        });

        return () => {
          cancelAnimationFrame(frame);
          trigger.kill();
        };
      });

      return () => media.revert();
    },
    { scope: section },
  );

  return (
    <div id="selected">
      <section
        ref={section}
        className="selected-motion"
        style={{ height: `calc(${projects.length} * (100svh - var(--nav-h)))` }}
        aria-label="Selected work"
      >
        <div className="sticky top-[var(--nav-h)] grid h-[calc(100svh-var(--nav-h))] grid-cols-12">
          <div className="col-span-5 flex flex-col justify-center pl-[8vw] pr-8">
            <p className="eyebrow">Selected work</p>
            <ol className="mt-8">
              {projects.map((project, index) => (
                <li key={project.slug}>
                  <Link
                    href={`/work/${project.slug}`}
                    data-title
                    data-view
                    className={`block py-3 font-serif text-3xl tracking-[-0.03em] xl:text-[2.6rem] xl:leading-none ${index === 0 ? "is-active" : ""}`}
                  >
                    <span className="mr-3 font-sans text-[11px] tracking-[0.18em] text-stone">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {project.title}
                    <span className="mt-1 block pl-8 font-sans text-sm tracking-normal text-muted">
                      {project.location} · {project.year}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative col-span-7">
            {projects.map((project, index) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                data-panel
                data-view
                tabIndex={-1}
                aria-hidden="true"
                className={`absolute inset-y-6 right-[4vw] left-0 overflow-hidden bg-paper-deep ${index === 0 ? "is-current" : ""}`}
              >
                <SiteImage src={project.images[0].src} alt="" sizes="55vw" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="selected-stack frame space-y-20 py-16">
        <p className="eyebrow">Selected work</p>
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} layout="feature" />
        ))}
      </div>
    </div>
  );
}
