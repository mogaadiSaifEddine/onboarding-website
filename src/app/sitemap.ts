import type { MetadataRoute } from "next";
import { competitors } from "@/lib/competitors";
import { features } from "@/lib/features";
import { CONTENT_UPDATED, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // A real content date, not the build time (which would mark every page as changed on every deploy).
  // Google ignores changefreq and priority, so they're left out.
  const page = (path: string, _priority?: number): MetadataRoute.Sitemap[number] => ({ url: `${SITE_URL}${path}`, lastModified: CONTENT_UPDATED });
  return [
    page("/", 1),
    page("/features/", 0.9),
    ...features.map((f) => page(`/features/${f.slug}/`, 0.8)),
    page("/pricing/", 0.8),
    page("/self-hosted/", 0.7),
    page("/compare/", 0.7),
    ...competitors.map((c) => page(`/compare/${c.slug}/`, 0.7)),
  ];
}
