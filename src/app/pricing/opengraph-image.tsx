import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const dynamic = "force-static";
export const size = ogSize;
export const contentType = ogContentType;
export const alt = "User Onboarder pricing";
export default function Image() {
  return ogImage({ eyebrow: "Pricing", title: "Free while you start.", accent: "Fair when you grow." });
}
