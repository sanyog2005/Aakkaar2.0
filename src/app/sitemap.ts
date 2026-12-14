import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { siteOrigin } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteOrigin();
  const updated = new Date();
  const pages = [
    { path: "/", priority: 1 },
    { path: "/work", priority: 0.8 },
    { path: "/services", priority: 0.8 },
    { path: "/approach", priority: 0.7 },
    { path: "/about", priority: 0.7 },
    { path: "/contact", priority: 0.9 },
  ];

  return [
    ...pages.map((page) => ({
      url: `${origin}${page.path === "/" ? "" : page.path}`,
      lastModified: updated,
      changeFrequency: "monthly" as const,
      priority: page.priority,
    })),
    ...projects.map((project) => ({
      url: `${origin}/work/${project.slug}`,
      lastModified: updated,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
