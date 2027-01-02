import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/content/services";
import { portfolio } from "@/content/portfolio";
import { templates } from "@/content/templates";

export default function sitemap(): MetadataRoute.Sitemap {
  const fixed: [string, number][] = [
    ["", 1],
    ["/services", 0.9],
    ["/templates", 0.9],
    ["/pricing", 0.9],
    ["/growth-audit", 0.9],
    ["/contact", 0.8],
    ["/work", 0.7],
    ["/about", 0.7],
    ["/privacy", 0.2],
    ["/terms", 0.2],
  ];
  return [
    ...fixed.map(([p, priority]) => ({ url: `${site.url}${p}`, priority })),
    ...services.map((s) => ({ url: `${site.url}/services/${s.slug}`, priority: 0.8 })),
    ...portfolio.map((p) => ({ url: `${site.url}/work/${p.slug}`, priority: 0.6 })),
    ...templates.map((t) => ({ url: `${site.url}/templates/${t.slug}`, priority: t.status === "build-queue" ? 0.7 : 0.8 })),
  ];
}
