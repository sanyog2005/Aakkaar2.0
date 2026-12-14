import type { Metadata } from "next";
import Link from "next/link";
import { ImageReveal } from "@/components/image-reveal";
import { PageHeader } from "@/components/page-header";
import { PracticePlan } from "@/components/practice-plan";
import { SiteImage } from "@/components/site-image";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About the Delhi studio",
  description: site.about.lede,
  path: "/about",
});

function textFor(title: string) {
  return site.services.find((service) => service.title === title)?.text ?? "";
}

export default function AboutPage() {
  const plate = site.about.image;

  return (
    <main>
      <PageHeader eyebrow="The studio" lines={site.about.lines} lede={site.about.lede} />

      <section className="frame grid items-start gap-12 pb-20 md:grid-cols-12 md:pb-28">
        <figure className="md:col-span-6">
          <div className="relative">
            <ImageReveal className="aspect-square">
              <SiteImage src={plate.src} alt={plate.alt} sizes="(max-width: 768px) 92vw, 46vw" priority fit="contain" />
            </ImageReveal>
            <svg className="pointer-events-none absolute inset-0 text-ink/50" viewBox="0 0 100 100" aria-hidden="true">
              <path d="M3 14 V3 H14" fill="none" stroke="currentColor" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
              <path d="M86 3 H97 V14" fill="none" stroke="currentColor" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
              <path d="M97 86 V97 H86" fill="none" stroke="currentColor" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
              <path d="M14 97 H3 V86" fill="none" stroke="currentColor" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
          <figcaption className="mt-3 flex items-baseline justify-between text-[11px] tracking-[0.18em] text-stone uppercase">
            <span>Facade study</span>
            <span>A-01 · Full plate</span>
          </figcaption>
        </figure>
        <div className="md:col-span-5 md:col-start-8 md:pt-2">
          <p className="text-[11px] tracking-[0.18em] text-stone uppercase">Studio notes</p>
          <ol className="mt-4">
            {site.about.paragraphs.map((paragraph, index) => (
              <li key={paragraph} className="border-t border-line py-6">
                <p className="text-[11px] tracking-[0.18em] text-stone">0{index + 1}</p>
                <p className="mt-3 text-base leading-relaxed text-muted">{paragraph}</p>
              </li>
            ))}
          </ol>
          <Link href="/work" className="link-quiet mt-2 inline-block text-sm">
            The houses
          </Link>
        </div>
      </section>

      {/* People — hidden until the portraits are ready to return.
      <section className="border-t border-line py-20 md:py-28" aria-labelledby="people-heading">
        <div className="frame flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="eyebrow">People</p>
            <h2 id="people-heading" className="mt-4 max-w-xl font-serif text-4xl leading-tight tracking-[-0.03em] md:text-5xl">
              Three disciplines, one room.
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            Structure, architecture, and interiors sit in the same practice, so a room is considered as a whole.
          </p>
        </div>
        <ul className="frame mt-14 grid items-start gap-14 md:grid-cols-3 md:gap-8">
          {site.people.map((person, index) => (
            <li key={person.name}>
              <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
                <p className="text-[11px] tracking-[0.18em] text-stone">0{index + 1}</p>
                <p className="text-[11px] tracking-[0.16em] text-stone uppercase">{person.role}</p>
              </div>
              <h3 className="mt-4 font-serif text-4xl tracking-[-0.03em]">{person.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{person.note}</p>
              <ImageReveal className="mt-6 w-full" style={{ aspectRatio: `${person.image.width} / ${person.image.height}` }}>
                <SiteImage
                  src={person.image.src}
                  alt={person.image.alt}
                  sizes="(max-width: 768px) 92vw, 30vw"
                  fit="contain"
                />
              </ImageReveal>
            </li>
          ))}
        </ul>
      </section>
      */}

      <section className="border-t border-line py-20 md:py-28" aria-labelledby="practice-heading">
        <div className="frame flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="eyebrow">The practice</p>
            <h2 id="practice-heading" className="mt-4 max-w-xl font-serif text-4xl leading-tight tracking-[-0.03em] md:text-5xl">
              One plan, three rooms.
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            Structure, architecture, and interiors share a wall. Step into a room.
          </p>
        </div>
        <div className="frame">
          <PracticePlan
            rooms={[
              { title: "Structure", text: textFor("Structural engineering") },
              { title: "Architecture", text: textFor("3D modelling") },
              { title: "Interiors", text: textFor("Interior design") },
            ]}
          />
          <Link href="/services" className="link-quiet mt-8 inline-block text-sm">
            All five ways to begin
          </Link>
        </div>
      </section>
    </main>
  );
}
