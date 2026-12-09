"use client";

import Link from "next/link";
import type { Project } from "@/content/projects";
import { ImageReveal } from "@/components/image-reveal";
import { SiteImage } from "@/components/site-image";

function indexLabel(index: number) {
  return String(index + 1).padStart(2, "0");
}

export function ProjectCard({
  project,
  index,
  layout,
}: {
  project: Project;
  index: number;
  layout: "feature" | "compact";
}) {
  const image = project.images[0];

  if (layout === "compact") {
    return (
      <Link href={`/work/${project.slug}`} data-view className="project-card block">
        <ImageReveal className="aspect-[4/5]">
          <SiteImage src={image.src} alt={image.alt} sizes="(max-width: 1024px) 92vw, 40vw" />
        </ImageReveal>
        <div className="caption-shift pt-4">
          <p className="eyebrow">
            {indexLabel(index)} · {project.typology}
          </p>
          <h2 className="mt-2 font-serif text-3xl tracking-[-0.03em]">{project.title}</h2>
          <p className="mt-2 text-sm text-muted">
            {project.location} · {project.year}
          </p>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/work/${project.slug}`} data-view className="project-card grid items-end gap-6 lg:grid-cols-12">
      <ImageReveal className="aspect-[16/10] lg:col-span-8">
        <SiteImage src={image.src} alt={image.alt} sizes="(max-width: 1024px) 92vw, 62vw" />
      </ImageReveal>
      <div className="caption-shift lg:col-span-4 lg:pb-2">
        <p className="eyebrow">
          {indexLabel(index)} · {project.typology}
        </p>
        <h2 className="mt-3 font-serif text-4xl tracking-[-0.03em] md:text-5xl">{project.title}</h2>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">{project.summary}</p>
        <p className="mt-4 text-sm">
          {project.location} · {project.year}
        </p>
      </div>
    </Link>
  );
}
