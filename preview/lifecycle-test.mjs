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
const results = {};
try {
  for (const [name, path] of [
    ["FluidSimulation"],
    ["matter-js"],
    ["wind-layer"],
    ["WebGL-Fluid-Simulation"],
    ["view-transitions-demos", "src/events/index.html"],
    ["view-transitions-demos", "src/events/prerender.html"],
    ["cytoscape.js", "documentation/demos/qtip-extension/index.html"],
  ]) {
    const row = rows.find((r) => r.name === name);
    const url = path ? row.origin + "/" + path : row.url;
    const result = (results[url] = {
      at: new Date(),
      browser: browser.version(),
      listeners: [],
      warnings: [],
      errors: [],
    });
    const page = await browser.newPage({ serviceWorkers: "block" });
    page.setDefaultTimeout(7000);
    page.on("console", (m) => {
      if (m.text().startsWith("stored-listener ")) result.listeners.push(m.text().slice(16, 400));
      if (/unload is not allowed/.test(m.text())) result.warnings.push(m.text());
    });
    page.on("pageerror", (e) => result.errors.push(e.message.slice(0, 120)));
    await page.addInitScript(() => {
      if (window === top || location.protocol !== "http:") return;
      localStorage.setItem(location.href + ".isLocal", "true");
      const add = EventTarget.prototype.addEventListener;
      EventTarget.prototype.addEventListener = function (type, ...args) {
        if (type === "unload" || type === "pagehide")
          console.debug("stored-listener " + type + " " + new Error().stack);
        return add.call(this, type, ...args);
      };
    });
    try {
      await page.goto(base + "/#" + row.id + (path ? "/" + row.pages.indexOf(path) : ""), {
        waitUntil: "domcontentloaded",
      });
      const frame = await (await page.locator(".stage iframe").elementHandle()).contentFrame();
      await frame.waitForURL((u) => u.origin + u.pathname === url, {
        waitUntil: "domcontentloaded",
      });
      await page.waitForTimeout(900);
      if (name === "cytoscape.js") {
        await frame.evaluate(() => window.cy.$("#n").emit("tap"));
        await frame
          .locator(".qtip-content")
          .getByText("Hello!", { exact: true })
          .or(frame.locator(".qtip-content").filter({ hasText: "Hello!" }))
          .first()
          .waitFor();
        result.tooltip = true;
      } else if (name === "view-transitions-demos") {
        await page.evaluate(() => {
          window.events = [];
        });
        await frame.evaluate(() => {
          const channel = new BroadcastChannel("events_logger");
          window.received = [];
          channel.onmessage = (e) => window.received.push(e.data.name);
          window.dispatchEvent(new PageTransitionEvent("pagehide"));
        });
        await frame.waitForFunction(() => window.received.includes("pagehide"));
        result.pagehideCount = await frame.evaluate(
          () => window.received.filter((x) => x === "pagehide").length,
        );
      } else {
        if (name === "wind-layer")
          await frame.evaluate(() => {
            window.testGUI = new window.dat.GUI();
          });
        if (name === "matter-js") {
          result.controls = await frame.locator("canvas").count();
          assert(result.controls > 0);
        } else
          result.saved = await frame.evaluate(() => {
            window.dispatchEvent(new PageTransitionEvent("pagehide"));
            return localStorage.getItem(location.href + ".gui") !== null;
          });
      }
    } catch (e) {
      result.errors.push(e.message.split("\n")[0]);
    }
    await page.close();
    console.log(
      name,
      result.listeners.map((x) => x.split(" ")[0]),
      result.saved,
      result.pagehideCount,
      result.tooltip,
      result.errors,
    );
  }
} finally {
  await browser.close();
  fs.writeFileSync(
    "preview/lifecycle-" + (process.argv[2] === "before" ? "before" : "after") + ".json",
    JSON.stringify(results, null, 2),
  );
}
if (process.argv[2] !== "before")
  for (const r of Object.values(results)) {
    assert.deepEqual(r.errors, []);
    assert.deepEqual(r.warnings, []);
    assert(!r.listeners.some((s) => s.startsWith("unload")));
    if (r.pagehideCount !== undefined) assert.equal(r.pagehideCount, 1);
    if (r.saved !== undefined) assert.equal(r.saved, true);
  }
