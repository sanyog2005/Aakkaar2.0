import type { Metadata } from "next";
import Link from "next/link";
import { nav } from "@/content/site";

export const metadata: Metadata = {
  title: "Not found",
  description: "This page is not part of the studio site.",
};

export default function NotFound() {
  return (
    <main className="frame grid content-start gap-16 py-16 lg:min-h-[calc(100svh-var(--nav-h))] lg:grid-cols-12 lg:py-20">
      <div className="lg:col-span-7">
        <p className="eyebrow">Sheet 404</p>
        <h1 className="mt-4 font-serif text-[clamp(3rem,5.4vw,5.6rem)] leading-[0.92] tracking-[-0.04em]">
          <span className="block overflow-hidden">
            <span className="block" data-reveal="line">
              This room
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="block" data-reveal="line">
              is not here.
            </span>
          </span>
        </h1>
        <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">
          The address does not match a page on the site. The rooms that are drawn are listed beside.
        </p>
        <svg className="mt-12 h-28 w-44 text-ink/70" viewBox="0 0 176 112" fill="none" aria-hidden="true">
          <rect x="1" y="1" width="174" height="110" stroke="currentColor" strokeWidth="1" />
          <path d="M1 28h174M48 1v110M128 28v83" stroke="currentColor" strokeWidth="1" />
          <rect x="62" y="46" width="18" height="28" stroke="currentColor" strokeWidth="1" />
          <path d="M14 78h20M14 86h14" stroke="currentColor" strokeWidth="1" />
          <text x="148" y="20" fill="currentColor" fontSize="9" letterSpacing="1.4">
            404
          </text>
        </svg>
      </div>
      <nav className="lg:col-span-4 lg:col-start-9" aria-label="Site index">
        <p className="eyebrow">Index</p>
        <ul className="mt-6 border-t border-line">
          {nav.map((item, index) => (
            <li key={item.href} className="border-b border-line">
              <Link href={item.href} className="link-quiet flex items-baseline justify-between py-4">
                <span className="font-serif text-3xl tracking-[-0.03em]">{item.label}</span>
                <span className="text-xs tracking-[0.18em] text-muted">0{index + 1}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
