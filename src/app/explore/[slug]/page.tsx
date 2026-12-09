import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { HouseViewer } from "@/components/house-viewer";
import { getHome, homes } from "@/content/homes";

type ExploreModelProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return homes.map((home) => ({ slug: home.slug }));
}

export async function generateMetadata({ params }: ExploreModelProps): Promise<Metadata> {
  const { slug } = await params;
  const home = getHome(slug);
  if (!home) return { title: "Explore Home" };
  return {
    title: `${home.title} · Explore Home`,
    description: `${home.summary} Plot ${home.plot}. Indicative model, not for construction or permit.`,
  };
}

export default function ExploreModelPage({ params }: ExploreModelProps) {
  return (
    <Suspense fallback={<main className="frame min-h-[70vh] pt-16"><p className="eyebrow">Explore Home</p></main>}>
      <ModelBody params={params} />
    </Suspense>
  );
}

async function ModelBody({ params }: ExploreModelProps) {
  const { slug } = await params;
  const home = getHome(slug);
  if (!home) notFound();

  return (
    <main>
      <header className="frame pb-8 pt-10 md:pt-14">
        <p className="eyebrow">Explore Home</p>
        <h1 className="mt-5 font-serif text-[clamp(2.8rem,6vw,5.2rem)] leading-[0.92] tracking-[-0.03em]">
          {home.title}
          <span className="mt-2 block text-[0.42em] text-muted">{home.plot}</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{home.summary}</p>
        <Link href="/explore" className="link-quiet mt-6 inline-block text-sm">
          All plans
        </Link>
      </header>
      <div className="frame grid items-start gap-10 pb-24 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <HouseViewer plan={home} />
        </div>
        <aside className="lg:col-span-4">
          <p className="eyebrow">On the sheet</p>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {home.rooms.map((room) => (
              <li key={room.name} className="py-3">
                <p className="text-sm">{room.name}</p>
                <p className="mt-1 text-sm text-muted">{room.size}</p>
                <p className="mt-1 text-[12px] leading-relaxed text-stone">{room.note}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[11px] tracking-[0.16em] text-stone uppercase">Measured</p>
          <ul className="mt-3 space-y-3 text-sm leading-relaxed">
            {home.measured.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-8 text-[11px] tracking-[0.16em] text-stone uppercase">Assumed</p>
          <ul className="mt-3 space-y-3 text-sm leading-relaxed text-muted">
            {home.assumed.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-8 text-sm leading-relaxed">
            Indicative proposal — not for construction or permit. Zoning, structure, and the heights should be checked with the architect.
          </p>
        </aside>
      </div>
    </main>
  );
}
