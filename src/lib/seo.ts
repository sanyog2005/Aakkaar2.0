import type { Metadata } from "next";
import { site } from "@/content/site";

export function siteOrigin() {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  if (host) return `https://${host}`;
  return "http://localhost:3000";
}

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  image?: { url: string; alt: string };
};

export function pageMetadata({ title, description, path, absoluteTitle, image }: PageMetaInput): Metadata {
  const picture = image ?? { url: site.hero.src, alt: site.hero.alt };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      locale: "en_IN",
      type: "website",
      siteName: site.fullName,
      images: [picture],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [picture.url],
    },
  };
}
