import type { MetadataRoute } from "next";
import { SITE_NAME, SITE_DESCRIPTION } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return { name: SITE_NAME, short_name: SITE_NAME, description: SITE_DESCRIPTION, start_url: "/", display: "browser", background_color: "#fbfbfd", theme_color: "#7c5cff", icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }] };
}
