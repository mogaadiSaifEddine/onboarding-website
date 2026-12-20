const { chromium } = require("playwright");
const fs = require("fs");
const d = __dirname;
const page_ = fs.readFileSync(d + "/player.html", "utf8")
  .replace("/*RRWEB_CSS*/", () => fs.readFileSync(d + "/node_modules/rrweb/dist/style.min.css", "utf8"))
  .replace("/*RRWEB_JS*/", () => fs.readFileSync(d + "/rrweb-player.js", "utf8"))
  .replace("/*EVENTS*/", () => fs.readFileSync(d + "/events.json", "utf8"));
fs.writeFileSync(d + "/player.built.html", page_);
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1100, height: 700 }, recordVideo: { dir: d + "/vid", size: { width: 1100, height: 700 } } });
  const t0 = Date.now();
  const p = await ctx.newPage();
  p.on("pageerror", (e) => console.log("pageerror", e.message));
  await p.goto("file://" + d + "/player.built.html");
  await p.waitForTimeout(1200);
  await p.screenshot({ path: d + "/first.png" });
  const tPlay = Date.now();
  const total = await p.evaluate(() => (window.startReplay(), window.replayTotal));
  await p.waitForTimeout(6800); await p.screenshot({ path: d + "/mid.png" });
  await p.waitForTimeout(total - 6800 + 1500);
  await p.screenshot({ path: d + "/end.png" });
  await ctx.close();
  console.log(JSON.stringify({ offset: (tPlay - t0) / 1000, total: total / 1000, file: fs.readdirSync(d + "/vid") }));
  await b.close();
})();
