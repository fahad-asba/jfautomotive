import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { servicePages } from "@/lib/pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths: [string, number][] = [
    ["/", 1],
    ["/services", 0.9],
    ["/fleet-maintenance", 0.9],
    ["/book", 0.8],
    ...servicePages.map((p): [string, number] => [`/services/${p.slug}`, 0.8]),
    ["/about-us", 0.6],
    ["/gallery", 0.5],
    ["/contact-us", 0.7],
    ["/privacy", 0.2],
  ];
  return paths.map(([path, priority]) => ({ url: `${SITE_URL}${path === "/" ? "" : path}`, changeFrequency: "monthly", priority }));
}
