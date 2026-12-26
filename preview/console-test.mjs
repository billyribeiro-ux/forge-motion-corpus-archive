import { chromium } from "playwright-core";
import fs from "node:fs";
import assert from "node:assert/strict";
const base = "http://127.0.0.1:4760";
const rows = await (await fetch(base + "/catalog")).json();
const browser = await chromium.launch({
  channel: "chrome",
  chromiumSandbox: true,
  args: ["--mute-audio"],
});
const report = { date: new Date(), browser: browser.version(), pages: {} };
const jobs = [];
for (const r of rows) {
  if (
    !["videoTransitions", "DistortedPixels", "folio-2019", "codrops-sketches", "echarts"].includes(
      r.name,
    )
  )
    continue;
  const pages = r.name === "echarts" ? [r.main] : r.pages;
  pages.forEach((path, i) => {
    if (!process.argv[2] || new RegExp(process.argv[2]).test(r.name + "/" + path))
      jobs.push({ r, path, i });
  });
}
async function check({ r, path, i }) {
  const page = await browser.newPage({
    viewport: { width: 1080, height: 800 },
    acceptDownloads: false,
  });
  const key = r.name + "/" + path;
  const errors = new Set(),
    requests = new Set(),
    result = {};
  report.pages[key] = result;
  page.setDefaultTimeout(15000);
  page.on("pageerror", (e) => errors.add(e.message.slice(0, 205)));
  page.on("console", (m) => {
    if (
      m.type() === "error" ||
      /invalid property|missing plugin|unload is not allowed|invalid_operation|shader error|program not valid/i.test(
        m.text(),
      )
    )
      errors.add(m.text().slice(0, 190));
  });
  page.on("request", (q) => {
    if (/tympanus\.net\/(matomo|codrops\/(adpacks|wp-admin))/.test(q.url()))
      requests.add(q.url().split("?")[0]);
  });
  page.on("response", (res) => {
    if (res.status() >= 400) errors.add(res.status() + " " + res.url().split("?")[0].slice(0, 135));
  });
  page.on("requestfailed", (q) => {
    if (q.failure()?.errorText !== "net::ERR_ABORTED")
      errors.add(q.failure()?.errorText + " " + q.url().split("?")[0].slice(0, 135));
  });
  try {
    const expected = r.origin + "/" + path;
    const response = page
      .waitForResponse((res) => res.url() === expected, { timeout: 12000 })
      .catch(() => null);
    await page.goto(base + "/#" + r.id + (path === r.main ? "" : "/" + i), {
      waitUntil: "domcontentloaded",
    });
    result.status = (await response)?.status();
    assert.equal(result.status, 200);
    const el = page.locator(".stage iframe");
    const frame = await (await el.elementHandle()).contentFrame();
    await frame.waitForLoadState("domcontentloaded");
    assert.equal(frame.url(), expected);
    if (r.name === "videoTransitions") {
      await frame.locator("body.curtains-ready #intro").click();
      await frame.waitForFunction(() => document.querySelector("video").currentTime > 0);
      await frame.locator('[data-nav="1"]').click();
      await frame.waitForFunction(() => {
        const [a, b] = document.querySelectorAll("video");
        return a.paused && !b.paused && b.currentTime > 0;
      });
      result.playing = await frame.evaluate(() =>
        Array.from(document.querySelectorAll("video"), (v) => !v.paused),
      );
      assert.deepEqual(result.playing, [false, true, false]);
    } else if (r.name === "folio-2019") {
      await frame.locator("canvas").first().waitFor();
      await page.waitForTimeout(3800);
      await frame.locator("canvas").first().hover();
      await frame.locator("canvas.has-cursor-pointer").waitFor();
      await frame.locator("canvas").first().click();
      await page.waitForTimeout(4800);
      await page.keyboard.down("ArrowUp");
      await page.waitForTimeout(750);
      await page.keyboard.up("ArrowUp");
      await page.screenshot({ path: "preview/folio-check.jpg" });
    } else {
      await page.waitForTimeout(1100);
      await page.mouse.move(230, 380);
      await page.mouse.move(670, 450, { steps: 5 });
      await page.mouse.wheel(0, 390);
      await page.waitForTimeout(450);
    }
    result.content = await frame.evaluate(() => ({
      text: document.body.innerText.length,
      canvas: document.querySelectorAll("canvas").length,
      images: document.images.length,
    }));
    if (["folio-2019", "videoTransitions", "DistortedPixels", "echarts"].includes(r.name))
      assert.ok(result.content.canvas > 0, "Missing canvas");
  } catch (e) {
    errors.add(e.message.slice(0, 210));
  } finally {
    await page.close();
  }
  result.errors = [...errors];
  result.tracking = [...requests];
  console.log(key, result.status, errors.size, requests.size, result.errors[0] || "");
}
async function worker() {
  while (jobs.length) await check(jobs.shift());
}
try {
  await Promise.all([worker(), worker(), worker()]);
} finally {
  await browser.close();
}
const failed = Object.values(report.pages).filter((x) => x.errors.length || x.tracking.length);
console.log(Object.keys(report.pages).length, "pages,", failed.length, "flagged");
fs.writeFileSync(
  process.argv[2] ? "/tmp/forge-focused.json" : "preview/console-results.json",
  JSON.stringify(report, null, 2),
);
if (failed.length) process.exitCode = 1;
