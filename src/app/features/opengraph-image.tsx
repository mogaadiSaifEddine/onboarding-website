import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const dynamic = "force-static";
export const size = ogSize;
export const contentType = ogContentType;
export const alt = "User Onboarder features";
export default function Image() {
  return ogImage({ eyebrow: "Features", title: "Every onboarding pattern.", accent: "One snippet." });
}
