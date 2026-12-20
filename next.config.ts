import type { NextConfig } from "next";

// The site's own address drives canonical URLs, the sitemap, robots.txt, llms.txt and
// social images. Set NEXT_PUBLIC_SITE_URL once a custom domain is live; until then
// Vercel's production domain is used, so canonicals always point at a real site.
const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (vercelProd ? `https://${vercelProd}` : "https://onboarding-website-three.vercel.app");

// Static export: every page is prerendered HTML, so search engines get the full
// text without running JavaScript. Deploy the `out/` folder to any static host.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_SITE_URL: siteUrl },
};

export default nextConfig;
