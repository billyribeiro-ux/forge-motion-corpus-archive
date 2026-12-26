import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import fs from "node:fs";
const base = "http://127.0.0.1:" + (process.env.PORT || 4760);
const rows = JSON.parse(fs.readFileSync("preview/catalog.json"));
const original = rows.find((r) => r.name === "echarts").path + "/test/lib/jquery.min.js";
const browser = await chromium.launch({ channel: "chrome", chromiumSandbox: true });
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [],
    requests = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("request", (req) => requests.push(req.url()));
  page.setDefaultTimeout(5000);
  await page.goto(base + "/unload-check");
  const status = page.locator("#status");
  await page.getByText("No unload reports received").waitFor();
  const frame = page.frames().find((f) => f.url().endsWith("/unload-check/frame"));
  assert.ok(frame);
  assert.equal(await frame.locator("script").count(), 0);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  assert.deepEqual(requests, [base + "/unload-check", base + "/unload-check/frame"]);
  console.log("Control", await status.innerText(), requests);
  // Positive control in the test browser only. The server never delivers this test script.
  await frame.addScriptTag({ path: original });
  await page.getByText("Unload warning detected").waitFor();
  console.log("With original jQuery", await page.locator("#result").innerText());
  await page.getByRole("button", { name: "Run again" }).click();
  await page.getByText("No unload reports received").waitFor();
  console.log("Reload", await status.innerText());
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
