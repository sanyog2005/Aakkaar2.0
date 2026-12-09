import type { Metadata } from "next";
import Link from "next/link";
import { DrawingBoard } from "@/components/drawing-board";
import { HomeBuilder } from "@/components/home-builder";
import { FloorPlan } from "@/components/floor-plan";
import { HeroAssembly } from "@/components/hero-assembly";
import { ImageReveal } from "@/components/image-reveal";
import { MeasuredBays } from "@/components/measured-bays";
import { SelectedWork } from "@/components/selected-work";
import { SiteImage } from "@/components/site-image";
import { getFeaturedProjects } from "@/content/projects";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: "Aakaar — We design, we create" },
  description: site.description,
  openGraph: {
    title: "Aakaar — We design, we create",
    description: site.description,
    images: [{ url: site.hero.src, alt: site.hero.alt }],
  },
};

export default function HomePage() {
  const featured = getFeaturedProjects();

  return (
    <main>
      <section className="frame grid items-center gap-10 overflow-x-clip py-10 md:py-14 lg:min-h-[calc(100svh-var(--nav-h))] lg:grid-cols-12 lg:gap-8 lg:py-8">
        <div className="lg:col-span-5">
          <p className="eyebrow">{site.location}</p>
          <h1 className="mt-4 font-serif text-[clamp(2.8rem,4.8vw,5.4rem)] leading-[0.92] tracking-[-0.03em]">
            {site.statement.map((line) => (
              <span key={line} className="block overflow-hidden">
                <span className="block" data-reveal="line">
                  {line}
                </span>
              </span>
            ))}
          </h1>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">{site.disciplines}</p>
          <FloorPlan />
        </div>
        <div className="lg:col-span-7">
          <HeroAssembly src={site.hero.src} alt={site.hero.alt} />
        </div>
      </section>

      <div className="frame flex items-center justify-between py-5 text-stone">
        <a href="#selected" className="eyebrow">
          Scroll
        </a>
        <span className="scroll-line" aria-hidden="true" />
      </div>

      <SelectedWork projects={featured} />

      <section className="border-t border-line py-20 md:py-28" aria-labelledby="draw-heading">
        <div className="frame">
          <h2 id="draw-heading" className="eyebrow">
            How we draw
          </h2>
          <p className="mt-4 max-w-xl font-serif text-4xl leading-tight tracking-[-0.03em] md:text-5xl">
            A room begins as a line.
          </p>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted">
            The sheet is already open on a courtyard. Draw a wall, a room, or a column on top of it. Ortho keeps a line straight. Snap lands it on the grid. This is the first move of a plan.
          </p>
          <Link href="/approach" className="link-quiet mt-5 inline-block text-sm">
            The rest of the method
          </Link>
        </div>
        <div className="frame mt-10">
          <DrawingBoard />
        </div>
      </section>

      <section className="border-t border-line py-20 md:py-28" aria-labelledby="home-heading">
        <div className="frame">
          <h2 id="home-heading" className="eyebrow">
            Your home
          </h2>
          <p className="mt-4 max-w-xl font-serif text-4xl leading-tight tracking-[-0.03em] md:text-5xl">
            Think about your new home.
          </p>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted">
            A cement base, brick or plaster, a door, the windows, then another floor. The elevation starts as a small house. Change it until it feels like yours.
          </p>
        </div>
        <div className="frame mt-10">
          <HomeBuilder />
        </div>
      </section>

      <section className="border-t border-line py-20 md:py-28" aria-labelledby="principles-heading">
        <div className="frame flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="eyebrow">Why Aakaar</p>
            <h2 id="principles-heading" className="mt-4 max-w-xl font-serif text-4xl leading-tight tracking-[-0.03em] md:text-5xl">
              Held in four bays.
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            Quality, care, value, and time. Step into a bay to see how the studio holds a house.
          </p>
        </div>
        <div className="frame mt-10">
          <MeasuredBays items={site.principles} />
        </div>
      </section>

      <section className="frame grid items-end gap-10 pb-24 md:grid-cols-12 md:pb-32">
        <ImageReveal className="aspect-[16/10] md:col-span-7">
          <SiteImage
            src={site.studioNote.image.src}
            alt={site.studioNote.image.alt}
            sizes="(max-width: 768px) 92vw, 58vw"
          />
        </ImageReveal>
        <div className="md:col-span-4 md:col-start-9">
          <p className="eyebrow">The studio</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight tracking-[-0.03em] md:text-5xl">
            {site.studioNote.title}
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-muted">{site.studioNote.text}</p>
          <Link href="/about" className="link-quiet mt-6 inline-block text-sm">
            About the practice
          </Link>
        </div>
      </section>
    </main>
  );
}
