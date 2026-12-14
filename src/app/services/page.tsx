import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Architecture, interiors, and structural engineering",
  description: `${site.servicesPage.lede} Homes in New Delhi, including Rohini.`,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <main>
      <PageHeader eyebrow="Services" lines={site.servicesPage.lines} lede={site.servicesPage.lede} />
      <ol className="frame border-t border-line">
        {site.services.map((service, index) => (
          <li key={service.title} className="grid gap-4 border-b border-line py-12 md:grid-cols-12 md:py-16">
            <p className="eyebrow md:col-span-2">0{index + 1}</p>
            <h2 className="font-serif text-4xl tracking-[-0.03em] md:col-span-4 md:text-5xl">{service.title}</h2>
            <p className="max-w-md text-sm leading-relaxed text-muted md:col-span-5 md:col-start-8">{service.text}</p>
          </li>
        ))}
      </ol>
    </main>
  );
}
