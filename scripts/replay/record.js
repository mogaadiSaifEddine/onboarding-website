const { chromium } = require("playwright");
const fs = require("fs"), zlib = require("zlib");
const html = fs.readFileSync(__dirname + "/app.html", "utf8");
const recorder = fs.readFileSync(__dirname + "/recorder.js", "utf8");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch();
  const page = await b.newPage({ viewport: { width: 1024, height: 640 } });
  const chunks = [];
  await page.route("https://app.acme.io/**", async (route) => {
    const u = new URL(route.request().url());
    if (u.pathname === "/api/projects") { await sleep(180); return route.fulfill({ json: [{ id: 1 }, { id: 2 }, { id: 3 }] }); }
    if (u.pathname === "/api/reports/export") { await sleep(900); return route.fulfill({ status: 500, json: { error: "Renderer timeout" } }); }
    return route.fulfill({ contentType: "text/html", body: html });
  });
  await page.route("https://api.useronboarder.test/**", async (route) => {
    const req = route.request(); const u = new URL(req.url());
    let body = req.postDataBuffer();
    if (u.searchParams.get("z") === "1") body = zlib.gunzipSync(body);
    chunks.push(...JSON.parse(body.toString()));
    return route.fulfill({ status: 204 });
  });
  await page.goto("https://app.acme.io/projects");
  await sleep(400);
  await page.addScriptTag({ content: recorder });
  await page.evaluate(() => {
    const h = window.__uoReplay.start({ id: "demo", token: "demo", ageMs: 0, minMs: 0, maxMs: 600000, idleMs: 900000, masking: "medium",
      block: [], mask: [], unmask: [], include: [], exclude: [], network: true, networkQuery: false, networkInclude: [], networkExclude: [] },
      "https://api.useronboarder.test", { onActivity() {}, onEnd() {} });
    window.__onNav = () => h.page();
    window.__h = h;
  });
  const m = page.mouse;
  const glide = async (sel, dx = 0, dy = 0, steps = 28) => { const r = await page.locator(sel).boundingBox(); await m.move(r.x + r.width / 2 + dx, r.y + r.height / 2 + dy, { steps }); };
  await m.move(620, 420); await sleep(700);
  await m.move(560, 300, { steps: 20 }); await sleep(500);
  await glide("#nav-reports"); await sleep(250); await m.down(); await m.up(); await sleep(900);
  await glide("#name", -60); await sleep(200); await m.down(); await m.up(); await sleep(250);
  await page.keyboard.type("Q3 revenue by region", { delay: 55 }); await sleep(400);
  await glide("#email", -80, 0, 14); await m.down(); await m.up(); await sleep(200);
  await page.keyboard.type("anna@acme.io", { delay: 55 }); await sleep(500);
  await glide("#f-pdf", 0, 0, 16); await m.down(); await m.up(); await sleep(400);
  await glide("#export"); await sleep(300); await m.down(); await m.up();
  await sleep(2600);
  // Nothing happens: the visitor clicks again, faster and faster.
  await glide("#export", 4, 1, 6);
  for (let i = 0; i < 5; i++) { await m.down(); await m.up(); await sleep(i < 2 ? 160 : 110); }
  await sleep(900);
  await m.move(700, 330, { steps: 20 }); await sleep(500);
  await glide("#export", -6, 2, 14);
  for (let i = 0; i < 3; i++) { await m.down(); await m.up(); await sleep(140); }
  await sleep(1200);
  await m.move(520, 160, { steps: 30 }); await sleep(800);
  await page.evaluate(() => window.__h.stop());
  await sleep(800);
  fs.writeFileSync(__dirname + "/events.json", JSON.stringify(chunks));
  const tags = chunks.filter((e) => e.type === 5).map((e) => e.data.tag + " " + JSON.stringify(e.data.payload).slice(0, 110));
  console.log(chunks.length, "events,", (JSON.stringify(chunks).length / 1024).toFixed(0), "KB,", ((chunks.at(-1).timestamp - chunks[0].timestamp) / 1000).toFixed(1), "s");
  console.log(tags.join("\n"));
  const inputs = chunks.filter((e) => e.type === 3 && e.data.source === 5).map((e) => e.data.text);
  console.log("input values recorded:", [...new Set(inputs)].slice(-4));
  await b.close();
})();
