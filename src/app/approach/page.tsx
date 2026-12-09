import type { Metadata } from "next";
import { ImageReveal } from "@/components/image-reveal";
import { PageHeader } from "@/components/page-header";
import { SiteImage } from "@/components/site-image";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Approach",
  description: site.approach.lede,
};

export default function ApproachPage() {
  return (
    <main>
      <PageHeader eyebrow="Method" lines={site.approach.lines} lede={site.approach.lede} />
      {site.approach.chapters.map((chapter, index) => (
        <div key={chapter.title}>
          <section className="frame grid gap-8 border-t border-line py-16 md:grid-cols-12 md:py-24">
            <div className="md:col-span-4">
              <p className="eyebrow">0{index + 1}</p>
              <h2 className="mt-4 font-serif text-5xl tracking-[-0.03em]">{chapter.title}</h2>
            </div>
            <div className="space-y-5 leading-relaxed text-muted md:col-span-6 md:col-start-6">
              {chapter.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
          {site.approach.images[index] ? (
            <figure className="frame pb-8">
              <ImageReveal className="aspect-[16/8]">
                <SiteImage
                  src={site.approach.images[index].src}
                  alt={site.approach.images[index].alt}
                  sizes="(max-width: 1024px) 92vw, 84vw"
                />
              </ImageReveal>
              <figcaption className="pt-3 text-sm text-muted">{site.approach.images[index].caption}</figcaption>
            </figure>
          ) : null}
        </div>
      ))}
    </main>
  );
}
