import { features, featureBySlug } from "@/lib/features";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const dynamicParams = false;
export const size = ogSize;
export const contentType = ogContentType;
export const alt = "User Onboarder feature";
export function generateStaticParams() {
  return features.map((f) => ({ slug: f.slug }));
}
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const f = featureBySlug((await params).slug)!;
  return ogImage({ eyebrow: f.name, title: f.h1, accent: f.h1Accent });
}
