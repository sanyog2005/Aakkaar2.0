import type { Metadata } from "next";
import { InquiryForm } from "@/components/inquiry-form";
import { PageHeader } from "@/components/page-header";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: site.contact.lede,
};

export default function ContactPage() {
  return (
    <main>
      <PageHeader eyebrow="Contact" lines={site.contact.lines} lede={site.contact.lede} />
      <div className="frame grid items-start gap-14 pb-24 lg:grid-cols-12 lg:gap-10">
        <aside className="border border-line lg:col-span-4">
          <div className="flex items-center justify-between border-b border-line px-5 py-3 text-[11px] tracking-[0.18em] text-stone uppercase">
            <span>Sheet C-01</span>
            <span>Correspondence</span>
          </div>
          <div className="px-5 py-6">
            <svg viewBox="0 0 160 110" className="w-full text-ink" aria-hidden="true">
              <path d="M18 18 H142 V92 H18 Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <path d="M58 40 H102 V78 H58 Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <path d="M18 55 H46" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="48" cy="32" r="3" fill="currentColor" />
              <circle cx="112" cy="32" r="3" fill="currentColor" />
              <circle cx="48" cy="86" r="3" fill="currentColor" />
              <circle cx="112" cy="86" r="3" fill="currentColor" />
            </svg>
            <p className="mt-6 text-[11px] tracking-[0.18em] text-stone uppercase">The studio</p>
            <p className="mt-3 font-serif text-4xl tracking-[-0.03em]">New Delhi</p>
            <address className="mt-3 text-sm leading-relaxed not-italic text-muted">
              {site.address
                .filter((line) => line !== "New Delhi")
                .map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
            </address>
            <a href={`mailto:${site.email}`} className="link-quiet mt-6 inline-block text-sm">
              {site.email}
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{site.visit}</p>
          </div>
        </aside>
        <div className="lg:col-span-7 lg:col-start-6">
          <p className="text-[11px] tracking-[0.18em] text-stone uppercase">The note</p>
          <div className="mt-4">
            <InquiryForm />
          </div>
        </div>
      </div>
    </main>
  );
}
