import type { NextConfig } from "next";

// Static export: every page is prerendered HTML, so search engines get the full
// text without running JavaScript. Deploy the `out/` folder to any static host.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
