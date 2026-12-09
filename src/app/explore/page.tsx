import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { homes } from "@/content/homes";

export const metadata: Metadata = {
  title: "Explore Home",
  description: "Walk through measured plans in three dimensions. A 1 BHK, a 2 BHK, a 3 BHK with car parking, and a hotel and restaurant.",
};

export default function ExplorePage() {
  return (
    <main>
      <PageHeader
        eyebrow="Models"
        lines={["Explore", "Home."]}
        lede="A measured plan, opened as a model. Choose a house. Further plans will sit beside these."
      />
      <div className="frame pb-24">
        <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {homes.map((home) => (
            <li key={home.slug}>
              <Link
                href={`/explore/${home.slug}`}
                className="group flex h-full flex-col border border-line bg-paper transition-colors hover:border-ink"
              >
                <span className="block border-b border-line bg-paper-deep p-6">
                  <PlanPlate slug={home.slug} />
                </span>
                <span className="flex flex-1 flex-col p-6">
                  <span className="text-[11px] tracking-[0.18em] text-stone uppercase">{home.index}</span>
                  <span className="mt-3 font-serif text-4xl tracking-[-0.03em]">{home.title}</span>
                  <span className="mt-2 text-sm text-muted">{home.plot}</span>
                  <span className="mt-4 max-w-sm text-sm leading-relaxed">{home.summary}</span>
                  <span className="mt-8 text-[11px] tracking-[0.18em] uppercase">
                    Open the model
                    <span aria-hidden="true" className="ml-2 inline-block transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-xl text-sm leading-relaxed text-muted">
          Indicative proposal — not for construction or permit. Where a sheet gives a size, it is kept. Heights are stated on each model, because these drawings have no section.
        </p>
      </div>
    </main>
  );
}

function PlanPlate({ slug }: { slug: string }) {
  if (slug === "hotel-restaurant") {
    return (
      <svg viewBox="0 0 280 420" className="mx-auto h-64 w-auto" role="img" aria-label="Plan of the hotel and restaurant: pool, dining hall, kitchen, bar, washrooms, couple and private rooms, spa, and reception">
        <rect x="70" y="8" width="130" height="48" rx="16" fill="#8fb4c4" />
        <rect x="36" y="68" width="200" height="250" fill="none" stroke="currentColor" strokeWidth="4" />
        <rect x="40" y="72" width="86" height="150" fill="#c4a574" />
        <rect x="126" y="72" width="28" height="242" fill="#cfc6b8" />
        <rect x="154" y="72" width="78" height="52" fill="#d9d2c6" />
        <rect x="154" y="128" width="78" height="70" fill="#e4d5c4" />
        <rect x="154" y="202" width="46" height="36" fill="#d9d2c6" />
        <rect x="200" y="202" width="32" height="56" fill="#d9d2c6" />
        <rect x="154" y="242" width="78" height="48" fill="#b7aea2" />
        <rect x="40" y="226" width="40" height="88" fill="#e4d5c4" />
        <rect x="80" y="226" width="46" height="44" fill="#c4a574" />
        <rect x="80" y="274" width="46" height="28" fill="#c4a574" />
        <rect x="40" y="318" width="86" height="24" fill="#d9d2c6" />
        <rect x="70" y="326" width="110" height="70" fill="#cfc6b8" stroke="currentColor" strokeWidth="3" />
        <text x="108" y="36" fill="#1e1a16" fontSize="13">Pool</text>
        <text x="52" y="150" fill="#1e1a16" fontSize="13">Dining</text>
        <text x="166" y="102" fill="#1e1a16" fontSize="12">Kitchen</text>
        <text x="172" y="168" fill="#1e1a16" fontSize="13">Bar</text>
        <text x="48" y="274" fill="#1e1a16" fontSize="11">Spa</text>
        <text x="86" y="252" fill="#1e1a16" fontSize="11">Rooms</text>
        <text x="92" y="366" fill="#1e1a16" fontSize="13">Reception</text>
      </svg>
    );
  }
  if (slug === "plot-40x50") {
    return (
      <svg viewBox="0 0 320 400" className="mx-auto h-64 w-auto" role="img" aria-label="Plan of the 3 BHK: three bedrooms, two toilets, living, drawing room, kitchen, store, porch, lawns, and parking">
        <rect x="2" y="2" width="316" height="396" fill="none" stroke="currentColor" strokeWidth="4" />
        <rect x="8" y="8" width="118" height="76" fill="#c4a574" />
        <rect x="134" y="38" width="58" height="46" fill="#d9d2c6" />
        <rect x="200" y="8" width="112" height="76" fill="#c4a574" />
        <rect x="42" y="92" width="62" height="50" fill="#d9d2c6" />
        <rect x="8" y="148" width="112" height="80" fill="#d9d2c6" />
        <rect x="128" y="92" width="104" height="136" fill="#e4d5c4" />
        <rect x="244" y="92" width="68" height="50" fill="#d9d2c6" />
        <rect x="216" y="150" width="96" height="102" fill="#c4a574" />
        <rect x="8" y="236" width="148" height="108" fill="#c4a574" />
        <rect x="164" y="236" width="48" height="108" fill="#b7aea2" />
        <rect x="220" y="260" width="92" height="132" fill="#cfc6b8" />
        <rect x="8" y="350" width="84" height="44" fill="#c5d0b8" />
        <rect x="96" y="350" width="64" height="44" fill="#e7dfd2" />
        <rect x="164" y="350" width="52" height="44" fill="#c5d0b8" />
        <text x="36" y="52" fill="#1e1a16" fontSize="15">Bed</text>
        <text x="142" y="66" fill="#1e1a16" fontSize="13">Toilet</text>
        <text x="232" y="52" fill="#1e1a16" fontSize="15">Bed</text>
        <text x="50" y="122" fill="#1e1a16" fontSize="13">Store</text>
        <text x="28" y="194" fill="#1e1a16" fontSize="14">Kitchen</text>
        <text x="152" y="164" fill="#1e1a16" fontSize="15">Living</text>
        <text x="254" y="122" fill="#1e1a16" fontSize="13">Toilet</text>
        <text x="240" y="206" fill="#1e1a16" fontSize="14">Bed</text>
        <text x="40" y="296" fill="#1e1a16" fontSize="15">Drawing</text>
        <text x="170" y="294" fill="#1e1a16" fontSize="13">Stair</text>
        <text x="236" y="328" fill="#1e1a16" fontSize="14">Parking</text>
        <text x="24" y="378" fill="#1e1a16" fontSize="13">Lawn</text>
        <text x="106" y="378" fill="#1e1a16" fontSize="13">Porch</text>
      </svg>
    );
  }
  if (slug === "furniture-2bhk") {
    return (
      <svg viewBox="0 0 360 360" className="mx-auto h-64 w-auto" role="img" aria-label="Plan of the 2 BHK: two bedrooms, a washroom, drawing room, stair, lobby, kitchen, store, and an open court">
        <rect x="2" y="2" width="356" height="356" fill="none" stroke="currentColor" strokeWidth="4" />
        <rect x="8" y="8" width="108" height="104" fill="#c4a574" />
        <rect x="124" y="8" width="92" height="68" fill="#d9d2c6" />
        <rect x="224" y="8" width="128" height="108" fill="#e4d5c4" />
        <rect x="124" y="84" width="92" height="32" fill="#cfc6b8" />
        <rect x="8" y="120" width="108" height="72" fill="#d9d2c6" />
        <rect x="124" y="120" width="92" height="108" fill="#cfc6b8" />
        <rect x="224" y="124" width="128" height="68" fill="#b7aea2" />
        <rect x="8" y="200" width="108" height="152" fill="#e7dfd2" />
        <rect x="124" y="236" width="92" height="96" fill="#d9d2c6" />
        <rect x="224" y="200" width="128" height="112" fill="#c4a574" />
        <rect x="224" y="320" width="128" height="32" fill="#e7dfd2" />
        <text x="28" y="64" fill="#1e1a16" fontSize="16">Bed</text>
        <text x="140" y="48" fill="#1e1a16" fontSize="14">Wash</text>
        <text x="248" y="68" fill="#1e1a16" fontSize="16">Drawing</text>
        <text x="22" y="162" fill="#1e1a16" fontSize="14">Kitchen</text>
        <text x="146" y="180" fill="#1e1a16" fontSize="16">Lobby</text>
        <text x="262" y="164" fill="#1e1a16" fontSize="16">Stair</text>
        <text x="28" y="280" fill="#1e1a16" fontSize="16">Open</text>
        <text x="146" y="292" fill="#1e1a16" fontSize="16">Store</text>
        <text x="252" y="262" fill="#1e1a16" fontSize="16">Bed</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 150 340" className="mx-auto h-64 w-auto" role="img" aria-label="Plan of the 1 BHK: bedroom and washroom at the back, kitchen and lobby, drawing room and balcony at the front">
      <rect x="1" y="1" width="148" height="338" fill="none" stroke="currentColor" strokeWidth="3" />
      <rect x="4" y="4" width="96" height="100" fill="#e4d5c4" />
      <rect x="100" y="4" width="46" height="100" fill="#d9d2c6" />
      <rect x="4" y="108" width="50" height="82" fill="#d9d2c6" />
      <rect x="58" y="108" width="88" height="86" fill="#cfc6b8" />
      <rect x="4" y="194" width="56" height="140" fill="#cfc6b8" />
      <rect x="64" y="202" width="82" height="94" fill="#c4a574" />
      <rect x="64" y="300" width="82" height="34" fill="#e7dfd2" stroke="currentColor" strokeWidth="1" />
      <text x="28" y="58" fill="#1e1a16" fontSize="11">
        Bed
      </text>
      <text x="104" y="58" fill="#1e1a16" fontSize="10">
        Wash
      </text>
      <text x="10" y="154" fill="#1e1a16" fontSize="10">
        Kitchen
      </text>
      <text x="78" y="156" fill="#1e1a16" fontSize="11">
        Lobby
      </text>
      <text x="72" y="254" fill="#1e1a16" fontSize="10">
        Drawing
      </text>
      <text x="78" y="322" fill="#1e1a16" fontSize="10">
        Balcony
      </text>
    </svg>
  );
}
