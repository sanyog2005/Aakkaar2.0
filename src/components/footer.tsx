import Link from "next/link";
import { nav, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="frame grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <p className="font-serif text-5xl tracking-[-0.03em]">{site.name}</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            {site.fullName}. {site.disciplines}.
          </p>
        </div>
        <div className="md:col-span-3">
          <p className="eyebrow">Visit</p>
          <address className="mt-4 text-sm leading-relaxed not-italic">
            {site.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <p className="mt-4 text-sm text-muted">{site.visit}</p>
        </div>
        <div className="md:col-span-2">
          <p className="eyebrow">Index</p>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-quiet">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <p className="eyebrow">Write</p>
          <a href={`mailto:${site.email}`} className="link-quiet mt-4 inline-block text-sm">
            {site.email}
          </a>
        </div>
      </div>
      <div className="frame flex flex-col gap-2 border-t border-line py-5 text-[11px] tracking-[0.16em] text-stone uppercase sm:flex-row sm:justify-between">
        <p>© {site.year} {site.name}</p>
        <p>{site.location}</p>
      </div>
    </footer>
  );
}
