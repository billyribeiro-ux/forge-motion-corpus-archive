import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const base = "http://127.0.0.1:" + (process.env.PORT || 4760);
const browser = await chromium.launch({
  channel: "chrome",
  chromiumSandbox: true,
  args: ["--mute-audio"],
});
try {
  const p = await browser.newPage({ reducedMotion: "reduce" });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.setDefaultTimeout(9000);
  const summary = await (await fetch(base + "/audit-summary.json")).json();
  for (const width of [1280, 390]) {
    await p.setViewportSize({ width, height: 820 });
    await p.goto(base + "/audit/");
    await p.getByText(summary.projects + " matches", { exact: true }).waitFor();
    await p.getByLabel("Scope").selectOption("HTML files");
    await p.getByText(summary.html + " matches", { exact: true }).waitFor();
    await p.getByLabel("Outcome").selectOption("Unload");
    await p.getByText("0 matches", { exact: true }).waitFor();
    await p.getByLabel("Outcome").selectOption("All outcomes");
    await p.getByLabel("Search evidence").fill("qtip-extension");
    await p.getByText("1 matches", { exact: true }).waitFor();
    await p.locator("summary").first().click();
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await p.locator("article a").click();
    await p.frameLocator(".stage iframe").locator("#cy canvas").first().waitFor();
    await p.locator("footer button").click();
    assert.match(await p.locator("footer").innerText(), /HTTP 200/);
    console.log("Audit to gallery", width);
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
