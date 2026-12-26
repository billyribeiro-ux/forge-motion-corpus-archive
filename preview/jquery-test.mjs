import { chromium } from "playwright-core";
import fs from "node:fs";
const base = "http://127.0.0.1:" + (process.env.PORT || 4760);
const catalog = await (await fetch(base + "/catalog")).json();
const jobs = catalog.flatMap((r) => {
  if (["echarts", "echarts-gl", "matter-js", "butterchurn", "FluidSimulation"].includes(r.name))
    return [{ r, path: r.main }];
  if (r.name === "audio-visualizer-wallpaper")
    return r.pages
      .filter((p) => /Media Parallax|Music Tunnel/.test(p))
      .map((path) => ({ r, path }));
  return [];
});
const browser = await chromium.launch({
  channel: "chrome",
  chromiumSandbox: true,
  args: ["--mute-audio", "--autoplay-policy=user-gesture-required"],
});
const report = { date: new Date(), browser: browser.version(), pages: {} };
async function worker() {
  while (jobs.length) {
    const { r, path } = jobs.shift(),
      key = r.name + "/" + path,
      record = (report.pages[key] = { listeners: [], violations: [], errors: [], extensions: [] });
    const page = await browser.newPage({
      viewport: { width: 1120, height: 780 },
      serviceWorkers: "block",
    });
    page.setDefaultTimeout(12000);
    record.scripts = [];
    page.on("response", (response) => {
      const u = new URL(response.url());
      if (u.origin === r.origin && response.request().resourceType() === "document")
        record.htmlCache = response.headers()["cache-control"];
      if (
        u.origin === r.origin &&
        /\/(?:main|jquery(?:-3\.1\.1)?\.min|matter-demo\.bundle)\.js$/.test(u.pathname)
      )
        record.scripts.push({
          url: response.url(),
          status: response.status(),
          cache: response.headers()["cache-control"],
        });
    });
    page.on("console", (m) => {
      const text = m.text();
      if (text.startsWith("lifecycle: ")) record.listeners.push(text.slice(11, 530));
      if (/unload is not allowed/i.test(text)) record.violations.push(text);
      if (/Loaded extension|Unsupported optional extension|textures max|Using WebGL/.test(text))
        record.extensions.push(text.slice(0, 134));
    });
    page.on("pageerror", (e) => record.errors.push(e.message.slice(0, 150)));
    await page.addInitScript(() => {
      const add = EventTarget.prototype.addEventListener;
      EventTarget.prototype.addEventListener = function (type, ...args) {
        if (type === "unload" || type === "pagehide")
          console.debug("lifecycle: " + type + " " + new Error().stack);
        return add.call(this, type, ...args);
      };
    });
    try {
      await page.goto(base + "/#" + r.id + (path === r.main ? "" : "/" + r.pages.indexOf(path)), {
        waitUntil: "domcontentloaded",
      });
      const frame = await (await page.locator(".stage iframe").elementHandle()).contentFrame();
      await frame.waitForURL(
        (url) => url.origin === r.origin && decodeURIComponent(url.pathname) === "/" + path,
        { waitUntil: "domcontentloaded" },
      );
      await page.waitForTimeout(1500);
      // Exercise selector cleanup when jQuery switches between same-origin documents.
      record.selectorCheck = await frame.evaluate(() => {
        const $ = window.jQuery;
        if (!$?.find?.setDocument) return "not exposed";
        const child = document.createElement("iframe");
        child.hidden = true;
        document.body.append(child);
        try {
          $.find.setDocument(child.contentDocument);
          const count = $.find("body", child.contentDocument).length;
          return count === 1 ? "ok" : "failed";
        } finally {
          $.find.setDocument(document);
          child.remove();
        }
      });
      Object.assign(
        record,
        await frame.evaluate(() => ({
          url: location.href,
          version: window.jQuery?.fn?.jquery,
          canvases: document.querySelectorAll("canvas").length,
          graphics: document.querySelectorAll("canvas,img,svg").length,
        })),
      );
    } catch (e) {
      record.errors.push(e.message.slice(0, 170));
    }
    await page.close();
    record.listeners = record.listeners.filter(
      (s) => s.includes(r.origin) || s.includes("jquery.com") || s.startsWith("unload"),
    );
    console.log(
      key,
      record.version,
      record.violations.length,
      record.errors[0] || "",
      record.listeners.map((l) => l.split("\n")[0]).join("/"),
    );
  }
}
try {
  await Promise.all([worker(), worker()]);
} finally {
  await browser.close();
}
fs.writeFileSync(process.argv[2] || "preview/jquery-results.json", JSON.stringify(report, null, 2));
if (
  Object.values(report.pages).some(
    (r) =>
      r.htmlCache !== "no-store" ||
      !r.scripts.length ||
      r.scripts.some(
        (s) =>
          s.cache !== "no-store" || s.status !== 200 || !new URL(s.url).searchParams.has("forge"),
      ) ||
      r.violations.length ||
      r.errors.length ||
      r.listeners.some((l) => l.startsWith("unload")) ||
      r.selectorCheck === "failed",
  )
)
  process.exitCode = 1;
