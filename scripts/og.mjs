// Renders public/og.png (1200x630 social share image). Run: node scripts/og.mjs
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
import { readFileSync } from "node:fs";

const logo = readFileSync(new URL("../public/logo.svg", import.meta.url), "utf8");
const html = `<!doctype html><html><head><style>
body{margin:0;width:1200px;height:630px;font-family:Manrope,system-ui,sans-serif;background:#0f1222;color:#fff;overflow:hidden;position:relative}
.glow{position:absolute;width:900px;height:500px;left:150px;top:-260px;background:#6847f5;filter:blur(120px);opacity:.55;border-radius:50%}
.wrap{position:relative;padding:80px 90px}
.brand{display:flex;align-items:center;gap:16px;font-size:34px;font-weight:800}
.brand svg{width:56px;height:56px}
h1{font-size:70px;line-height:1.05;letter-spacing:-.03em;margin:56px 0 0;font-weight:800;max-width:1000px}
h1 i{font-weight:500;color:#bba7ff}
p{font-size:28px;color:#a3a5bf;margin-top:28px}
</style></head><body><div class="glow"></div><div class="wrap">
<div class="brand">${logo}User Onboarder</div>
<h1>Product tours, checklists and surveys. <i>Built on your own app.</i></h1>
<p>No code · No browser extension · Start free</p></div></body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.screenshot({ path: new URL("../public/og.png", import.meta.url).pathname });
await browser.close();
