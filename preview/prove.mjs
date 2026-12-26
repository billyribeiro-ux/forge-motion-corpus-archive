import { chromium } from "playwright-core";
import { PNG } from "pngjs";
import fs from "node:fs";
const base = "http://127.0.0.1:" + (process.env.PORT || 4760);
const rows = await (await fetch(base + "/catalog")).json();
const old = JSON.parse(fs.readFileSync("preview/results.json"));
const records = fs.existsSync("preview/proof.json")
  ? JSON.parse(fs.readFileSync("preview/proof.json"))
  : {};
const browser = await chromium.launch({
  channel: "chrome",
  chromiumSandbox: true,
  args: ["--mute-audio", "--autoplay-policy=user-gesture-required"],
});
const jobs = rows
  .filter((r) => !process.argv[2] || new RegExp(process.argv[2]).test(r.name))
  .sort((a, b) => Number(!!old[a.name]) - Number(!!old[b.name]));
const actions = {
  videoTransitions: '[data-nav="1"]',
  SlideshowAnimations: ".slides-nav__item--next",
  "Chart.js": "button",
  "react-spring": "#root > div",
  svelte: "button",
  "transition.css": "main",
  taxi: "a",
  swup: "a",
  barba: "a",
  "Tone.js": "button",
  reactronica: "button:nth-child(25)",
  "view-transitions-demos": ".add-btn",
  "react-three-fiber": "canvas",
};
const scroll = /hamo|scroll|lenis|sda-utilities|locomotive/i;
async function run(r) {
  const p = await browser.newPage({
    viewport: { width: 900, height: 600 },
    serviceWorkers: "block",
    acceptDownloads: false,
  });
  const rec = {
    commit: r.commit,
    source: r.main || r.site,
    date: new Date().toISOString(),
    browser: browser.version(),
    kind: r.kind,
    blocked: 0,
    network: [],
    errors: [],
    missing: [],
    warnings: [],
  };
  const blocked = new WeakSet();
  p.on("requestfailed", (req) => {
    if (
      blocked.has(req) ||
      req.failure()?.errorText === "net::ERR_ABORTED" ||
      rec.network.length >= 5
    )
      return;
    rec.network.push(
      (req.failure()?.errorText || "Network error") +
        " " +
        req.url().split(/[?#]/)[0].slice(0, 135),
    );
  });
  p.on("pageerror", (e) => {
    if (rec.errors.length < 3) rec.errors.push(e.message.slice(0, 140));
  });
  p.on("console", (m) => {
    if (
      (m.type() === "error" ||
        /invalid property|missing plugin|shader error|invalid_operation|unload is not allowed|AudioContext was not allowed|THREE\.Clock|SVGLoader: createShapes|frame-ancestors/i.test(
          m.text(),
        )) &&
      rec.warnings.length < 3
    )
      rec.warnings.push(m.text().split("?")[0].slice(0, 145));
  });
  p.on("response", (res) => {
    if (res.status() >= 400 && rec.missing.length < 4 && !/vite.svg|favicon/.test(res.url()))
      rec.missing.push(res.url().split("?")[0].replace(r.origin, "").slice(0, 130));
  });
  await p.route("**/*", (route) => {
    const req = route.request(),
      u = new URL(req.url());
    if (
      (u.origin !== base &&
        u.origin !== r.origin &&
        (u.protocol !== "https:" || /localhost|^127\.|^192\.168\.|^10\./.test(u.hostname))) ||
      /analytics|umami|adpacks|googletagmanager|soundcloud\.com/.test(u.href) ||
      (/\.(mp3|ogg|wav|aac|m4a|opus)(\?|$)/i.test(u.href) &&
        !(r.name === "threejs-conference" && u.origin === r.origin) &&
        !(
          r.name === "folio-2019" &&
          u.origin === r.origin &&
          u.pathname.startsWith("/src/sounds/")
        )) ||
      (r.kind === "Publisher" && req.resourceType() === "media")
    ) {
      blocked.add(req);
      rec.blocked++;
      return route.abort();
    }
    return route.continue();
  });
  const timeout = setTimeout(
    () =>
      p
        .context()
        .close()
        .catch(() => {}),
    85000,
  );
  try {
    await p.goto(base + "/favicon.ico?test", { timeout: 3000 }).catch(() => {});
    await p.goto(base + "/versions.json");
    await p.setContent(
      '<body style="margin:0"><iframe title="test" allow="fullscreen" style="width:100vw;height:100vh;border:none;display:block;background:white"></iframe></body>',
    );
    const f = p.frames()[1];
    const response = await f.goto(r.url, { waitUntil: "commit", timeout: 13000 });
    rec.status = response?.status();
    await f
      .waitForLoadState("domcontentloaded", { timeout: 10000 })
      .catch(() => rec.warnings.push("DOMContentLoaded timeout"));
    await p.waitForTimeout(
      {
        "threejs-nanites": 16000,
        "threejs-conference": 7500,
        lamina: 4500,
        "three-gpu-pathtracer": 8500,
      }[r.name] || (r.kind === "Publisher" ? 4200 : 1750),
    );
    if (r.name === "videoTransitions") {
      await f.locator("body.curtains-ready #intro").click({ timeout: 10000 });
      await f.waitForFunction(() => document.querySelector("video").currentTime > 0, null, {
        timeout: 10000,
      });
      await p.waitForTimeout(1100);
    }
    const snap = async () => await p.screenshot({ timeout: 28000 });
    const a = PNG.sync.read(await snap());
    rec.action = "Wait + pointer";
    await p.mouse.move(140, 180);
    await p.mouse.move(550, 355, { steps: 4 });
    if (r.name === "folio-2019") {
      await p.mouse.move(450, 300);
      await f.locator("canvas.has-cursor-pointer").waitFor({ timeout: 8000 });
      await p.mouse.click(450, 300);
      await p.waitForTimeout(3200);
      rec.action = "Click";
    } else if (actions[r.name]) {
      await f.locator(actions[r.name]).first().click({ timeout: 2500 });
      rec.action = "Click";
    } else if (
      [
        "room",
        "webgl-outlines",
        "camera-controls",
        "maplibre-gl-js",
        "3d-force-graph",
        "globe.gl",
        "force-graph",
        "cytoscape.js",
        "GeoLibre",
        "wind-layer",
        "r3f-spline",
      ].includes(r.name)
    ) {
      await p.mouse.down();
      await p.mouse.move(300, 250, { steps: 12 });
      await p.mouse.up();
      rec.action = "Drag";
    } else if (["DistortedLinkEffects", "DistortedMenuLinkEffects"].includes(r.name)) {
      await f.locator("main a:visible").last().hover({ timeout: 3000 });
      rec.action = "Hover";
    } else if (scroll.test(r.name)) {
      await p.mouse.wheel(0, 490);
      rec.action = "Scroll";
    }
    await p.waitForTimeout(rec.action === "Click" ? 1450 : 800);
    const b = PNG.sync.read(await snap());
    let changed = 0,
      colors = new Set();
    for (let i = 0; i < b.data.length; i += 4) {
      if (
        Math.abs(b.data[i] - a.data[i]) +
          Math.abs(b.data[i + 1] - a.data[i + 1]) +
          Math.abs(b.data[i + 2] - a.data[i + 2]) >
        36
      )
        changed++;
      if (i % 64 === 0)
        colors.add((b.data[i] >> 3) * 1024 + (b.data[i + 1] >> 3) * 32 + (b.data[i + 2] >> 3));
    }
    rec.changed = changed;
    rec.colors = colors.size;
    rec.dom = await f.evaluate(() => ({
      title: document.title.slice(0, 80),
      text: document.body?.innerText.slice(0, 85),
      graphics: document.querySelectorAll("canvas,svg,img,video").length,
    }));
    if (rec.status === 200 && (colors.size > 3 || changed >= 100))
      await p.screenshot({ path: "preview/thumbs/" + r.id + ".jpg", quality: 80, timeout: 24000 });
  } catch (e) {
    rec.errors.push(e.message.split("\n")[0].slice(0, 130));
  }
  clearTimeout(timeout);
  await p
    .context()
    .close()
    .catch(() => {});
  rec.review = !!(
    rec.warnings.some((w) =>
      /shader error|failed to compile|uncaught|invalid property|missing plugin|invalid_operation/i.test(
        w,
      ),
    ) ||
    rec.errors.length ||
    rec.status !== 200 ||
    !(rec.colors > 3 || rec.changed >= 100) ||
    rec.missing.length ||
    /LINK FAILED|^FAILED|WebGPU is not available|application error/i.test(rec.dom?.text)
  );
  records[r.name] = rec;
  fs.writeFileSync("preview/proof.next", JSON.stringify(records, null, 2));
  fs.renameSync("preview/proof.next", "preview/proof.json");
  console.log(r.name, rec.changed, rec.colors, rec.errors[0] || "", rec.missing[0] || "");
}
async function worker() {
  while (jobs.length) {
    let r = jobs.shift();
    try {
      await run(r);
    } catch (e) {
      console.log("failed", r.name, e.message.slice(0, 90));
    }
  }
}
await Promise.all(Array.from({ length: Number(process.env.WORKERS || 3) }, worker));
await browser.close();
