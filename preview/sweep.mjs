import fs from "node:fs";
import { chromium } from "playwright-core";
const rows = await (await fetch("http://127.0.0.1:4760/catalog")).json();
const pages = JSON.parse(fs.readFileSync("preview/routes.json"));
const key = process.env.AUDIT || "sweep";
const target = "preview/" + key + ".json";
const records =
  !process.env.FRESH && fs.existsSync(target) ? JSON.parse(fs.readFileSync(target)) : {};
const initial = key !== "sweep" ? JSON.parse(fs.readFileSync("preview/sweep.json")) : {};
const jobs = pages.filter(
  (j) =>
    j.http === 200 &&
    (key === "sweep" ||
      initial[j.url]?.errors.length ||
      initial[j.url]?.resources.length ||
      !initial[j.url]) &&
    (!process.argv[2] ? !records[j.url] : new RegExp(process.argv[2]).test(j.name + "/" + j.path)),
);
const browser = await chromium.launch({
  channel: "chrome",
  chromiumSandbox: true,
  args: ["--mute-audio", "--autoplay-policy=user-gesture-required"],
});
let count = 0;
function save() {
  fs.writeFileSync(target + ".next", JSON.stringify(records));
  fs.renameSync(target + ".next", target);
}
async function check(j) {
  const p = await browser.newPage({
    viewport: { width: 840, height: 560 },
    serviceWorkers: "block",
    acceptDownloads: false,
  });
  const errors = new Set(),
    resources = new Set();
  p.on("pageerror", (e) => errors.add(e.message.slice(0, 125)));
  p.on("response", (r) => {
    if (r.status() >= 400 && !/(favicon|vite\.svg)/.test(r.url()))
      resources.add(r.url().split("?")[0].slice(0, 128));
  });
  await p.route("**/*", (route) => {
    const req = route.request(),
      url = new URL(req.url());
    if (
      req.method() !== "GET" ||
      (url.origin !== new URL(j.url).origin &&
        (url.protocol !== "https:" || /localhost|^127\.|^192\.168\.|^10\./.test(url.hostname))) ||
      /analytics|umami|adpacks|googletagmanager|soundcloud|\.(mp3|ogg|m4a|aac|wav|flac|opus)(\?|$)/i.test(
        url.href,
      ) ||
      req.resourceType() === "media"
    )
      return route.abort();
    return route.continue();
  });
  const timeout = setTimeout(
    () =>
      p
        .context()
        .close()
        .catch(() => {}),
    11000,
  );
  const result = { at: new Date().toISOString() };
  try {
    const response = await p.goto(j.url, { waitUntil: "domcontentloaded", timeout: 7500 });
    result.status = response.status();
    await p.waitForTimeout(600);
    Object.assign(
      result,
      await p.evaluate(() => ({
        text: document.body?.innerText.trim().length || 0,
        visual: document.querySelectorAll("svg,canvas,img,video,iframe").length,
        markup: document.body?.childElementCount || 0,
      })),
    );
  } catch (e) {
    errors.add(e.message.split("\n")[0].slice(0, 90));
  }
  clearTimeout(timeout);
  await p
    .context()
    .close()
    .catch(() => {});
  records[j.url] = {
    ...result,
    errors: [...errors].slice(0, 2),
    resources: [...resources].slice(0, 3),
  };
  if (++count % 25 === 0) {
    save();
    console.log(count, "/", jobs.length);
  }
}
async function run() {
  while (jobs.length) {
    const j = jobs.shift();
    try {
      await check(j);
    } catch (e) {
      console.log(e.message.slice(0, 70));
    }
  }
}
await Promise.all(Array.from({ length: Number(process.env.WORKERS || 5) }, run));
save();
await browser.close();
