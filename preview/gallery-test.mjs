import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const base = "http://127.0.0.1:" + (process.env.PORT || 4760);
const browser = await chromium.launch({
  channel: "chrome",
  chromiumSandbox: true,
  args: ["--mute-audio"],
});
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 820 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.stack?.slice(0, 320) || e.message));
  page.on("requestfailed", (r) => {
    if (!r.failure()?.errorText.includes("ABORTED"))
      console.log("Request", r.url().split("?")[0].slice(0, 110), r.failure()?.errorText);
  });
  page.setDefaultTimeout(10000);
  await page.goto(base + "/");
  await page.locator(".tile").nth(135).waitFor();
  assert.equal(await page.locator(".tile").count(), 136);
  await page.waitForFunction(
    () =>
      !document.querySelector(".meta").innerText.includes("0 frame changes") ||
      document.querySelector(".meta").innerText.match(/\d+0 frame changes/),
  );
  console.log(await page.locator(".meta").innerText());
  const samples = page.locator(".media iframe");
  await samples.first().waitFor();
  assert.ok((await samples.count()) < 10);
  await page.waitForFunction(() =>
    [...document.querySelectorAll(".media iframe")].every((f) => f.contentWindow),
  );
  await page.waitForTimeout(1600);
  console.log("Active cards", await samples.count());
  await page.getByText("Pause live cards", { exact: false }).click();
  assert.equal(await samples.count(), 0);
  await page.screenshot({ path: "/tmp/forge-desktop.jpg" });
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 800 });
    const fit = async () =>
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await fit();
    if (width === 390) await page.screenshot({ path: "/tmp/forge-mobile.jpg" });
    await page.getByLabel("Search projects").fill("SlideshowAnimations");
    assert.equal(await page.locator(".tile").count(), 1);
    await page.locator(".tile").click();
    await page.frameLocator("iframe").locator(".slides-nav__item--next").waitFor();
    await page.getByLabel("Example page").selectOption("index2.html");
    await page.waitForSelector('iframe[src$="index2.html"]');
    await page.frameLocator("iframe").locator(".slides-nav__item--next").waitFor();
    await fit();
    await page.getByText("← Index").click();
    await page.getByText("Reset filters").click();
    await page.locator(".tile").nth(7).click();
    await page.getByLabel("Next project").click();
    await page.waitForURL("**/#8");
    await page.getByLabel("Previous project").click();
    await page.waitForURL("**/#7");
    await page.getByText("← Index").click();
    await page.getByLabel("Search projects").fill("svelte");
    await page
      .locator(".tile")
      .filter({ has: page.getByText("svelte", { exact: true }) })
      .first()
      .click();
    const f = page.frameLocator("iframe"),
      tiles = f.locator("span");
    await tiles.first().waitFor();
    const before = await tiles.allTextContents();
    await f.getByText("Shuffle tiles").click();
    await page.waitForTimeout(900);
    assert.notDeepEqual(await tiles.allTextContents(), before);
    await fit();
    await page.getByText("← Index").click();
    await page.getByText("Reset filters").click();
    console.log("Passed", width);
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
