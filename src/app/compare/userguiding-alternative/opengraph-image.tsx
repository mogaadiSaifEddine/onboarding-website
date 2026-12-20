import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const dynamic = "force-static";
export const size = ogSize;
export const contentType = ogContentType;
export const alt = "The UserGuiding alternative";
export default function Image() {
  return ogImage({ eyebrow: "UserGuiding alternative", title: "The UserGuiding alternative", accent: "you can move to in an afternoon." });
}
