import { site } from "@/content/site";
import { siteOrigin } from "@/lib/seo";

export function SiteJsonLd() {
  const origin = siteOrigin();
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ArchitectureFirm",
        "@id": `${origin}/#studio`,
        name: site.fullName,
        url: origin,
        email: site.email,
        description: site.description,
        image: `${origin}${site.hero.src}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "New Delhi",
          addressRegion: "Delhi",
          addressCountry: "IN",
        },
        areaServed: [
          { "@type": "City", name: "New Delhi" },
          { "@type": "AdministrativeArea", name: "Rohini, Delhi" },
          { "@type": "Place", name: "Pitampura, New Delhi" },
          { "@type": "Place", name: "Moti Nagar, New Delhi" },
          { "@type": "Place", name: "Sainik Vihar, New Delhi" },
        ],
        knowsAbout: [
          "Residential architecture",
          "Interior design",
          "Structural engineering",
          "Home construction",
        ],
        employee: site.people.map((person) => ({
          "@type": "Person",
          name: person.name,
          jobTitle: person.role,
        })),
      },
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        url: origin,
        name: site.fullName,
        description: site.description,
        inLanguage: "en-IN",
        publisher: { "@id": `${origin}/#studio` },
      },
      {
        "@type": "FAQPage",
        "@id": `${origin}/contact#questions`,
        url: `${origin}/contact`,
        mainEntity: site.faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
  );
}
