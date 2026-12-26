import { chromium } from "playwright-core";
import fs from "node:fs";
const browser = await chromium.launch({
  channel: "chrome",
  chromiumSandbox: true,
  args: ["--mute-audio", "--autoplay-policy=user-gesture-required"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 920 },
    reducedMotion: "no-preference",
    serviceWorkers: "block",
  });
  const report = {
    date: new Date(),
    browser: browser.version(),
    loads: [],
    listeners: [],
    warnings: [],
    errors: [],
  };
  const problem =
    /unload is not allowed|AudioContext was not allowed|THREE\.Clock|SVGLoader: createShapes|frame-ancestors|refused to (?:display|frame)/i;
  page.on("pageerror", (e) => report.errors.push((e.stack || e.message).slice(0, 240)));
  page.on("console", (m) => {
    const msg = m.text();
    if (msg.startsWith("unload listener ")) report.listeners.push(msg.slice(0, 300));
    if (problem.test(msg))
      report.warnings.push([msg.slice(0, 160), m.location().url.split("?")[0]]);
  });
  // Trace attempts in this test only, forwarding each registration unmodified to Chrome.
  await page.addInitScript(() => {
    const original = EventTarget.prototype.addEventListener;
    EventTarget.prototype.addEventListener = function (type, ...args) {
      if (type === "unload")
        console.debug("unload listener " + location.href.split("?")[0] + " " + new Error().stack);
      return original.call(this, type, ...args);
    };
  });
  page.on("framenavigated", (frame) => {
    if (frame.parentFrame() === page.mainFrame() && frame.url() !== "about:blank")
      report.loads.push(frame.url().split(/[?#]/)[0]);
  });
  await page.goto("http://127.0.0.1:4760/");
  const cards = page.locator(".tile");
  await cards.nth(135).waitFor();
  const columns = await cards.evaluateAll(
    (list) => list.filter((el) => el.offsetTop === list[0].offsetTop).length,
  );
  for (let i = 0; i < (await cards.count()); i += columns) {
    await cards.nth(i).evaluate((el) => el.scrollIntoView({ block: "center" }));
    await page.waitForTimeout(1800);
  }
  await cards.last().evaluate((el) => el.scrollIntoView({ block: "center" }));
  await page.waitForTimeout(1800);
  await page.getByText("Pause live cards", { exact: false }).click();
  await page.waitForTimeout(550);
  fs.writeFileSync(
    process.argv[2] || "preview/scroll-results.json",
    JSON.stringify(report, null, 2),
  );
  console.log(
    "Frames",
    report.loads.length,
    "unload registrations",
    report.listeners.length,
    "reported warnings",
    report.warnings.length,
    "exceptions",
    report.errors.length,
  );
} finally {
  await browser.close();
}
