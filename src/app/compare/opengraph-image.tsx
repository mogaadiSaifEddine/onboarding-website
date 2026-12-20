import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const dynamic = "force-static";
export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Alternatives to UserGuiding, Userpilot, Appcues and more";
export default function Image() {
  return ogImage({ eyebrow: "Alternatives", title: "One alternative", accent: "to the onboarding tools you know." });
}
