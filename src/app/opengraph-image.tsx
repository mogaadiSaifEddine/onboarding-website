import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const dynamic = "force-static";
export const size = ogSize;
export const contentType = ogContentType;
export const alt = "User Onboarder: product tours, checklists and surveys, built on your own app";
export default function Image() {
  return ogImage({ eyebrow: "No-code user onboarding", title: "Product tours, checklists and surveys.", accent: "Built on your own app." });
}
