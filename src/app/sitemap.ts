import type { MetadataRoute } from "next";
import { competitors } from "@/lib/competitors";
import { features } from "@/lib/features";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({ url: `${SITE_URL}${path}`, lastModified, changeFrequency: "monthly", priority });
  return [
    page("/", 1),
    page("/features/", 0.9),
    ...features.map((f) => page(`/features/${f.slug}/`, 0.8)),
    page("/pricing/", 0.8),
    page("/compare/", 0.7),
    ...competitors.map((c) => page(`/compare/${c.slug}/`, 0.7)),
  ];
}
