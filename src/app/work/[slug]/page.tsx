import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ImageReveal } from "@/components/image-reveal";
import { SiteImage } from "@/components/site-image";
import { getNextProject, getProject, projects, type Project } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project" };
  return pageMetadata({
    title: `${project.title}, ${project.location}`,
    description: project.summary,
    path: `/work/${project.slug}`,
    image: { url: project.images[0].src, alt: project.images[0].alt },
  });
}

export default function ProjectPage({ params }: ProjectPageProps) {
  return (
    <Suspense fallback={<main className="frame min-h-[70vh] pt-16"><p className="eyebrow">Project</p></main>}>
      <ProjectBody params={params} />
    </Suspense>
  );
}

async function ProjectBody({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = getNextProject(project.slug);

  return (
    <main>
      <header className="frame pb-8 pt-10 md:pt-14">
        <p className="eyebrow">
          {project.typology} · {project.location}
        </p>
        <h1 className="mt-4 font-serif text-[clamp(3.2rem,7vw,6.8rem)] leading-[0.92] tracking-[-0.03em]">
          <span className="block overflow-hidden">
            <span className="block" data-reveal="line">
              {project.title}
            </span>
          </span>
        </h1>
      </header>

      <div data-reveal="hero" className="relative mx-[6vw] h-[72vh] min-h-[420px] overflow-hidden bg-ink lg:mx-[8vw]">
        <SiteImage src={project.images[0].src} alt={project.images[0].alt} sizes="90vw" priority />
      </div>
      <p className="frame pt-3 text-sm text-muted">{project.images[0].caption}</p>

      <section className="frame grid gap-10 py-16 md:grid-cols-12 md:py-24">
        <dl className="grid grid-cols-2 gap-8 border-t border-line pt-6 md:col-span-12 md:grid-cols-4">
          <Fact term="Location" value={project.location} />
          <Fact term="Year" value={project.year} />
          <Fact term="Typology" value={project.typology} />
          <Fact term="Completed" value={project.completed} />
        </dl>
        <div className="md:col-span-7 md:col-start-6">
          <p className="font-serif text-2xl leading-snug tracking-[-0.02em] md:text-3xl">{project.essay[0]}</p>
          <p className="mt-6 leading-relaxed text-muted">{project.essay[1]}</p>
        </div>
      </section>

      {project.images[1] ? (
        <figure className="frame">
          <ImageReveal className="aspect-[3/2]">
            <SiteImage src={project.images[1].src} alt={project.images[1].alt} sizes="(max-width: 1024px) 92vw, 84vw" />
          </ImageReveal>
          <figcaption className="pt-3 text-sm text-muted">{project.images[1].caption}</figcaption>
        </figure>
      ) : null}

      <section className="frame grid gap-10 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:sticky lg:top-[calc(var(--nav-h)+1.5rem)] lg:col-span-5 lg:self-start">
          <p className="eyebrow">Material and light</p>
          <p className="mt-4 font-serif text-3xl leading-snug tracking-[-0.03em] md:text-4xl">{project.materialNote}</p>
        </div>
        <div className="space-y-10 lg:col-span-6 lg:col-start-7">
          {project.images.slice(2).map((image) => (
            <figure key={image.src}>
              <ImageReveal className="aspect-[3/2]">
                <SiteImage src={image.src} alt={image.alt} sizes="(max-width: 1024px) 92vw, 40vw" />
              </ImageReveal>
              <figcaption className="pt-3 text-sm text-muted">{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <NextProject project={next} />
    </main>
  );
}

function Fact({ term, value }: { term: string; value: string }) {
  return (
    <div>
      <dt className="eyebrow">{term}</dt>
      <dd className="mt-3 text-lg">{value}</dd>
    </div>
  );
}

function NextProject({ project }: { project: Project }) {
  return (
    <Link href={`/work/${project.slug}`} data-view className="project-card relative block h-[78vh] min-h-[480px] bg-ink">
      <ImageReveal className="absolute inset-0 h-full">
        <SiteImage src={project.images[0].src} alt={project.images[0].alt} sizes="100vw" />
      </ImageReveal>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-ink/75 to-transparent frame pb-10 pt-28 text-paper md:pb-16">
        <p className="text-[11px] tracking-[0.22em] text-paper/80 uppercase">Next project</p>
        <p className="caption-shift mt-3 font-serif text-5xl tracking-[-0.03em] md:text-7xl">{project.title}</p>
        <p className="mt-3 text-sm text-paper/80">
          {project.location} · {project.year}
        </p>
      </div>
    </Link>
  );
}
