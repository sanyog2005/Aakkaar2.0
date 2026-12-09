import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Not found",
  description: "This page is not part of the studio site.",
};

export default function NotFound() {
  return (
    <main className="frame flex min-h-[70vh] flex-col justify-center py-24">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 font-serif text-6xl tracking-[-0.03em] md:text-8xl">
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
      <Link href="/work" className="link-quiet mt-8 inline-block w-fit">
        Return to the work
      </Link>
    </main>
  );
}
