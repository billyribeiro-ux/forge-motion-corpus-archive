import { chromium } from "playwright-core";
import fs from "node:fs";
const base = "http://127.0.0.1:" + (process.env.PORT || 4760);
const rows = await (await fetch(base + "/catalog")).json();
const jobs = rows.filter((r) =>
  process.argv[2] ? new RegExp(process.argv[2]).test(r.name) : r.id <= 57,
);
const browser = await chromium.launch({
  channel: "chrome",
  chromiumSandbox: true,
  args: ["--mute-audio", "--autoplay-policy=user-gesture-required"],
});
const records = {};
const issues =
  /unload is not allowed|AudioContext was not allowed|THREE\.Clock|SVGLoader: createShapes|frame-ancestors|refused to (?:display|frame)/i;
async function worker() {
  while (jobs.length) {
    const r = jobs.shift(),
      page = await browser.newPage({
        viewport: { width: 1100, height: 800 },
        serviceWorkers: "block",
        acceptDownloads: false,
      });
    page.setDefaultTimeout(10000);
    const row = (records[r.name] = {
      url: r.url,
      at: new Date(),
      errors: [],
      warnings: [],
      links: [],
    });
    page.on("pageerror", (e) => row.errors.push(e.message.slice(0, 150)));
    page.on("console", (m) => {
      const message = m.text().slice(0, 190);
      if (m.type() === "error" || m.type() === "warning" || issues.test(message)) {
        const l = m.location();
        row.warnings.push({
          message,
          location: l.url.split("?")[0] + ":" + (l.lineNumber + 1),
          reported: issues.test(message),
        });
      }
    });
    try {
      await page.goto(base + "/#" + r.id, { waitUntil: "domcontentloaded" });
      const el = await page.locator(".stage iframe").elementHandle({ timeout: 9000 });
      const f = await el.contentFrame();
      await f.waitForLoadState("domcontentloaded", { timeout: 9000 });
      await page.waitForTimeout(r.name === "poseidon" ? 5000 : 1900);
      row.document = f.url().split("?")[0];
      if (r.name === "DistortedPixels") {
        const link = f.locator('a[href^="https://github.com/"]').first();
        if ((await link.getAttribute("target")) === "_blank") {
          const [tab] = await Promise.all([page.waitForEvent("popup"), link.click()]);
          await tab.waitForURL("https://github.com/**", { waitUntil: "commit", timeout: 10000 });
          row.newTab = tab.url();
          await tab.close();
          if (f.url() !== r.url || !row.newTab.startsWith("https://github.com/"))
            row.errors.push("Source link failed");
        } else row.errors.push("GitHub link lacks target");
      }
      row.links = await f.evaluate(() =>
        Array.from(document.links)
          .filter((x) => /^https?:\/\/(www\.)?github\.com\//i.test(x.href))
          .map((x) => ({ url: x.href.split("?")[0], target: x.target })),
      );
    } catch (e) {
      row.errors.push(e.message.slice(0, 150));
    }
    await page.close();
    console.log(
      r.id,
      r.name,
      row.errors.length,
      row.links.length,
      row.warnings
        .map((v) => v.message.slice(0, 42))
        .join(", ")
        .slice(0, 180),
    );
  }
}
try {
  await Promise.all([worker(), worker(), worker()]);
} finally {
  await browser.close();
}
fs.writeFileSync(
  "preview/gallery-warnings.json",
  JSON.stringify(
    {
      ...(process.argv[2] && fs.existsSync("preview/gallery-warnings.json")
        ? JSON.parse(fs.readFileSync("preview/gallery-warnings.json"))
        : {}),
      ...records,
    },
    null,
    2,
  ),
);

if (Object.values(records).some((r) => r.errors.length || r.warnings.some((w) => w.reported)))
  process.exitCode = 1;
