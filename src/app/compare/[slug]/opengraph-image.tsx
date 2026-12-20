import { competitors } from "@/lib/competitors";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const dynamicParams = false;
export const size = ogSize;
export const contentType = ogContentType;
export const alt = "User Onboarder as an alternative";
export function generateStaticParams() {
  return competitors.filter((c) => c.id !== "userguiding").map((c) => ({ slug: c.slug }));
}
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = competitors.find((x) => x.slug === slug)!;
  return ogImage({ eyebrow: `${c.name} alternative`, title: `The ${c.name} alternative`, accent: "built on your own app." });
}
