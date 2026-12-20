import type { Metadata } from "next";
import { ogImagePath } from "./og-pages";
import { CONTENT_UPDATED, SITE_NAME, SITE_URL } from "./site";

// Builds per-page metadata: unique title + description, a canonical URL and
// matching Open Graph / Twitter cards. Next replaces (not merges) a parent's
// openGraph object, so every page goes through here.
export function pageMeta({ title, description, path, absoluteTitle = false }: { title: string; description: string; path: string; absoluteTitle?: boolean }): Metadata {
  // Google shows ~60 characters: keep the brand suffix only when it fits.
  const withBrand = `${title} | ${SITE_NAME}`;
  const fullTitle = absoluteTitle || withBrand.length > 60 ? title : withBrand;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description,
      images: [{ url: ogImagePath(path), width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [ogImagePath(path)] },
  };
}

export const organizationLd = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#org`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.svg`,
};

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${SITE_URL}${it.path}` })),
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

// Clip lengths in seconds (public/media/*.webm), for VideoObject.duration.
const clipSeconds: Record<string, number> = { tour: 14, checklist: 13, hints: 10, survey: 11, help: 11, replay: 17 };

/** schema.org VideoObject for a demo clip, so it can show in video results. */
export function videoLd({ src, name, description }: { src: string; name: string; description: string }) {
  const id = src.replace(/^.*\/|\.webm$/g, "");
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name,
    description,
    thumbnailUrl: `${SITE_URL}${src.replace(/\.webm$/, ".webp")}`,
    contentUrl: `${SITE_URL}${src}`,
    uploadDate: CONTENT_UPDATED,
    duration: `PT${clipSeconds[id] ?? 12}S`,
  };
}
