import { competitors } from "./competitors";
import { features } from "./features";

// Headline shown on each page's social share image, keyed by page path.
// Images are written to /og/<key>.png (a real .png file, so hosts serve it as an image
// without a trailing-slash redirect). seo.ts points og:image at it from the page path.
export type OgPage = { eyebrow: string; title: string; accent?: string };

export const ogPages: Record<string, OgPage> = {
  "/": { eyebrow: "No-code user onboarding", title: "Product tours, checklists and surveys.", accent: "Built on your own app." },
  "/features/": { eyebrow: "Features", title: "Every onboarding pattern.", accent: "One snippet." },
  "/self-hosted/": { eyebrow: "Self-hosted", title: "User onboarding", accent: "on your own servers." },
  "/pricing/": { eyebrow: "Pricing", title: "Free while you start.", accent: "Fair when you grow." },
  "/compare/": { eyebrow: "Alternatives", title: "One alternative", accent: "to the onboarding tools you know." },
  "/compare/userguiding-alternative/": { eyebrow: "UserGuiding alternative", title: "The UserGuiding alternative", accent: "you can move to in an afternoon." },
  ...Object.fromEntries(features.map((f) => [`/features/${f.slug}/`, { eyebrow: f.name, title: f.h1, accent: f.h1Accent }])),
  ...Object.fromEntries(
    competitors
      .filter((c) => c.id !== "userguiding")
      .map((c) => [`/compare/${c.slug}/`, { eyebrow: `${c.name} alternative`, title: `The ${c.name} alternative`, accent: "built on your own app." }]),
  ),
};

/** "/features/session-replay/" -> "features-session-replay", "/" -> "home" */
export const ogKey = (path: string) => path.replace(/^\/|\/$/g, "").replace(/\//g, "-") || "home";
export const ogImagePath = (path: string) => (ogPages[path] ? `/og/${ogKey(path)}.png` : "/og.png");
