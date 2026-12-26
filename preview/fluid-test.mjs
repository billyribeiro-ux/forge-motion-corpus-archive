import { chromium } from "playwright-core";
import { PNG } from "pngjs";
import fs from "node:fs";
import assert from "node:assert/strict";
const base = "http://127.0.0.1:" + (process.env.PORT || 4760);
const project = (await (await fetch(base + "/catalog")).json()).find(
  (r) => r.name === "FluidSimulation",
);
const browser = await chromium.launch({
  channel: "chrome",
  chromiumSandbox: true,
  args: ["--mute-audio"],
});
const report = {
  at: new Date(),
  browser: browser.version(),
  address: project.url + "?forge=check",
  visits: [],
};
try {
  const page = await browser.newPage({ viewport: { width: 1100, height: 720 } });
  let result;
  page.on("pageerror", (error) => result.errors.push(error.message.slice(0, 160)));
  page.on("console", (m) => {
    if (m.type() === "error" || /unload is not allowed/i.test(m.text()))
      result.errors.push(m.text().slice(0, 180));
    else if (/webgl|extension|textures max/i.test(m.text()))
      result.log.push(m.text().slice(0, 160));
  });
  page.on("response", (response) => {
    if (response.status() >= 400) result.errors.push(response.status() + " " + response.url());
    if (response.request().resourceType() === "script") result.scripts.push(response.url());
  });
  for (let i = 0; i < 2; i++) {
    result = { log: [], errors: [], scripts: [] };
    report.visits.push(result);
    if (i) await page.reload();
    else await page.goto(report.address);
    await page.waitForTimeout(850);
    const a = PNG.sync.read(await page.screenshot());
    await page.mouse.move(110, 230);
    await page.mouse.move(750, 350, { steps: 8 });
    await page.waitForTimeout(450);
    const b = PNG.sync.read(await page.screenshot());
    let changed = 0;
    for (let j = 0; j < a.data.length; j += 4) {
      const difference = [0, 1, 2].reduce(
        (sum, k) => sum + Math.abs(a.data[j + k] - b.data[j + k]),
        0,
      );
      if (difference > 36) changed++;
    }
    result.changed = changed;
    result.frames = page.frames().length;
    result.jquery = await page.evaluate(() => typeof window.jQuery !== "undefined");
  }
} finally {
  await browser.close();
}
console.log(JSON.stringify(report, null, 2));
for (const visit of report.visits) {
  assert.deepEqual(visit.errors, []);
  assert.equal(visit.frames, 1);
  assert.equal(visit.jquery, false);
  assert.ok(visit.changed > 100);
  assert.ok(visit.scripts.some((s) => s.includes("main.js?forge=")));
}
fs.writeFileSync("preview/fluid-results.json", JSON.stringify(report, null, 2));
