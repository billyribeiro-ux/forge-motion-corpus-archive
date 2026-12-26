// Check every HTML variant inside a cross-origin frame under the gallery origin.
// Only the test browser instruments registrations. Always forward to Chrome.
import fs from "node:fs";
import { chromium } from "playwright-core";
const base = "http://127.0.0.1:4760";
const catalog = await (await fetch(base + "/catalog")).json();
const routes = JSON.parse(fs.readFileSync("preview/routes.json"));
const target = "preview/" + (process.env.AUDIT || "embedded") + ".json";
const output =
  fs.existsSync(target) && !process.env.FRESH ? JSON.parse(fs.readFileSync(target)) : {};
const pattern = process.argv[2] && new RegExp(process.argv[2]);
const all = [
  ...routes.filter((r) => r.http === 200),
  ...catalog.map((r) => ({ name: r.name, url: r.url, path: "@start" })),
];
const jobs = [
  ...new Map(
    all
      .filter((j) => (pattern ? pattern.test(j.name + "/" + j.path) : !output[j.url]))
      .map((j) => [j.url, j]),
  ).values(),
];
const total = jobs.length;
const browser = await chromium.launch({
  channel: "chrome",
  chromiumSandbox: true,
  args: ["--mute-audio", "--autoplay-policy=user-gesture-required"],
});
let done = 0;
const save = () => {
  fs.writeFileSync(target + ".next", JSON.stringify(output));
  fs.renameSync(target + ".next", target);
};
async function check(j) {
  const record = {
    at: new Date().toISOString(),
    browser: browser.version(),
    errors: [],
    resources: [],
    network: [],
    warnings: [],
    unload: [],
    reports: [],
    jquery: [],
    excluded: 0,
  };
  const put = (list, v) => {
    if (list.length < 8 && !list.includes(v)) list.push(v);
  };
  const clean = (url) => url.split(/[?#]/)[0].slice(0, 160);
  const page = await browser.newPage({
    viewport: { width: 900, height: 600 },
    serviceWorkers: "block",
    acceptDownloads: false,
  });
  const allowed = new URL(j.url).origin;
  const blocked = new WeakSet();
  const timeout = setTimeout(
    () =>
      page
        .context()
        .close()
        .catch(() => {}),
    Number(process.env.DEADLINE || 12500),
  );
  page.on("pageerror", (e) => put(record.errors, e.message.slice(0, 180)));
  page.on("console", (m) => {
    let msg = m.text();
    if (msg.startsWith("audit-listener ")) put(record.unload, msg.slice(15, 400));
    else if (msg.startsWith("audit-report ")) put(record.reports, msg.slice(13, 300));
    else if (
      /unload is not allowed|AudioContext was not allowed|THREE\.Clock|SVGLoader: createShapes|frame-ancestors|refused to (?:display|frame)|shader error|invalid_operation/i.test(
        msg,
      )
    )
      put(record.warnings, clean(m.location().url) + " " + msg.slice(0, 180));
  });
  page.on("response", (res) => {
    const url = clean(res.url());
    if (
      res.request().resourceType() === "document" &&
      res.request().frame().parentFrame() === page.mainFrame()
    )
      record.status = res.status();
    if (/jquery/i.test(url)) put(record.jquery, url);
    if (res.status() >= 400 && !/favicon|vite\.svg/.test(url))
      put(record.resources, res.status() + " " + url);
  });
  page.on("requestfailed", (req) => {
    const code = req.failure()?.errorText;
    if (!blocked.has(req) && code !== "net::ERR_ABORTED")
      put(record.network, code + " " + clean(req.url()));
  });
  try {
    await page.route("**/*", (route) => {
      const req = route.request(),
        u = new URL(req.url());
      if (u.href === base + "/unload-check/frame") return route.continue();
      if (
        req.method() !== "GET" ||
        (u.origin !== allowed &&
          (u.protocol !== "https:" || /localhost|^127\.|^192\.168\.|^10\./.test(u.hostname))) ||
        /analytics|umami|adpacks|googletagmanager|soundcloud\.com|\.(mp3|ogg|m4a|aac|wav|flac|opus)(\?|$)/i.test(
          u.href,
        ) ||
        (req.resourceType() === "media" &&
          !(u.origin === allowed && /\.(mp4|webm)$/i.test(u.pathname)))
      ) {
        blocked.add(req);
        record.excluded++;
        return route.abort();
      }
      return route.continue();
    });
    await page.addInitScript(() => {
      const add = EventTarget.prototype.addEventListener;
      EventTarget.prototype.addEventListener = function (type, ...rest) {
        if (type === "unload")
          console.debug("audit-listener " + new Error().stack.replace(/\?[^\s)]*/g, ""));
        return add.call(this, type, ...rest);
      };
      if (window.ReportingObserver)
        new ReportingObserver(
          (reports) => {
            for (const r of reports)
              if (r.body.featureId === "unload")
                console.debug(
                  "audit-report " +
                    (r.body.sourceFile?.split("?")[0] || "Source unavailable") +
                    (r.body.lineNumber ? ":" + r.body.lineNumber : ""),
                );
          },
          { types: ["permissions-policy-violation"], buffered: true },
        ).observe();
    });
    await page.goto(base + "/unload-check/frame", { timeout: 5000 });
    const ready = page.waitForEvent("framenavigated", {
      predicate: (f) => f.parentFrame() === page.mainFrame() && f.url() !== "about:blank",
      timeout: 8000,
    });
    ready.catch(() => {});
    await page.evaluate((url) => {
      const f = document.createElement("iframe");
      f.width = "900";
      f.height = "600";
      f.allow = "fullscreen; gamepad; accelerometer; gyroscope; unload 'none'";
      f.referrerPolicy = "no-referrer";
      f.src = url;
      document.body.append(f);
    }, j.url);
    const f = await ready;
    if (f.url().startsWith("chrome-error:")) throw Error("Frame navigation failed");
    await f.waitForLoadState("domcontentloaded", { timeout: 7500 });
    await page.waitForTimeout(Number(process.env.SETTLE || 650));
    Object.assign(
      record,
      await f.evaluate(() => ({
        text: document.body?.innerText.trim().length || 0,
        visual: document.querySelectorAll("svg,canvas,img,video,iframe").length,
        painted: !![...document.querySelectorAll("body *")].find((el) => {
          const b = el.getBoundingClientRect();
          return (
            b.width > 1 &&
            b.height > 1 &&
            getComputedStyle(el).visibility !== "hidden" &&
            getComputedStyle(el).opacity !== "0"
          );
        }),
        version: window.jQuery?.fn?.jquery,
      })),
    );
  } catch (e) {
    put(record.errors, e.message.split("\n")[0].slice(0, 150));
  } finally {
    clearTimeout(timeout);
    await page
      .context()
      .close()
      .catch(() => {});
  }
  output[j.url] = record;
  if (record.unload.length || record.reports.length)
    console.log("Unload", j.name, j.path, record.reports[0]);
  if (++done % 100 === 0) {
    save();
    console.log(done, total);
  }
}
try {
  await Promise.all(
    Array.from({ length: Number(process.env.WORKERS || 8) }, async () => {
      while (jobs.length) await check(jobs.shift());
    }),
  );
} finally {
  save();
  await browser.close();
}
const missing = all.filter((j) => !output[j.url]);
const violations = Object.values(output).filter(
  (r) =>
    r.unload.length || r.reports.length || r.warnings.some((w) => /unload is not allowed/i.test(w)),
);
console.log({ done, missing: missing.length, violations: violations.length });
if (violations.length || (!pattern && missing.length)) process.exitCode = 1;
