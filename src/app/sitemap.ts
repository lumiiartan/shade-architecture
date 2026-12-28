import type { MetadataRoute } from "next";
import { coverImage, projects } from "@/content/projects";
import { services, studio } from "@/content/studio";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${studio.url}${p}`;
  return [
    { url: u("/"), priority: 1 },
    ...["/projects", "/services", "/studio", "/contact"].map((p) => ({ url: u(p), priority: 0.8 })),
    ...services.map((s) => ({ url: u(`/services/${s.slug}`), priority: 0.7 })),
    ...projects.map((p) => ({ url: u(`/projects/${p.slug}`), priority: 0.6, images: [u(coverImage(p.cover).src)] })),
  ];
}
