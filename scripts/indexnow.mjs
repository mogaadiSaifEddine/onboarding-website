// Tells IndexNow search engines (Bing — which also feeds ChatGPT search and Copilot —
// Yandex, Seznam, Naver…) that the site's pages changed, so they recrawl within minutes.
// Run after a production deploy: SITE_URL=https://your-domain node scripts/indexnow.mjs
// The GitHub workflow .github/workflows/indexnow.yml does this on every production deploy.
import { readFileSync } from "node:fs";

const site = (process.env.SITE_URL || "https://onboarding-website-three.vercel.app").replace(/\/$/, "");
const key = readFileSync(new URL("../src/lib/site.ts", import.meta.url), "utf8").match(/INDEXNOW_KEY = "([0-9a-f]+)"/)[1];

const keyRes = await fetch(`${site}/${key}.txt`);
if (!keyRes.ok || (await keyRes.text()).trim() !== key) throw new Error(`${site}/${key}.txt isn't live yet (status ${keyRes.status})`);

const sitemap = await (await fetch(`${site}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => u.startsWith(site));
if (!urlList.length) throw new Error("No URLs for this host in the sitemap: check NEXT_PUBLIC_SITE_URL / SITE_URL.");

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList }),
});
// 200 = accepted, 202 = accepted, key check pending. Anything else is an error.
console.log(`IndexNow: ${res.status} for ${urlList.length} URLs`);
if (res.status !== 200 && res.status !== 202) {
  console.error(await res.text());
  process.exit(1);
}
