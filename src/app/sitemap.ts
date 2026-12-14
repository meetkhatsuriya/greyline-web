import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/content/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const fixed: [string, number][] = [
    ["", 1],
    ["/services", 0.9],
    ["/pricing", 0.9],
    ["/growth-audit", 0.9],
    ["/contact", 0.8],
    ["/work", 0.7],
    ["/about", 0.7],
    ["/privacy", 0.2],
    ["/terms", 0.2],
  ];
  return [
    ...fixed.map(([p, priority]) => ({ url: `${site.url}${p}`, lastModified: now, priority })),
    ...services.map((s) => ({ url: `${site.url}/services/${s.slug}`, lastModified: now, priority: 0.8 })),
  ];
}
