// The profile and its local storage live only for this window's lifetime.
// Leave permissions and the browser sandbox intact. Do not modify the user's profile.
import { chromium } from "playwright-core";
const base = "http://127.0.0.1:4760";
const browser = await chromium.launch({
  channel: "chrome",
  headless: false,
  chromiumSandbox: true,
  args: ["--autoplay-policy=user-gesture-required", "--start-maximized", "--disable-extensions"],
});
try {
  const context = await browser.newContext({ viewport: null, acceptDownloads: false });
  const page = await context.newPage();
  page.on("console", (m) => {
    if (/unload is not allowed/i.test(m.text()))
      console.warn("Unload", m.location().url.split(/[?#]/)[0], m.location().lineNumber);
  });
  await page.goto(base + "/", { waitUntil: "domcontentloaded" });
  await page.locator(".tile").nth(135).waitFor({ state: "attached" });
  await page.waitForFunction(
    () =>
      document.querySelector(".meta")?.textContent.includes("frame changes") &&
      document.querySelector(".meta").textContent.match(/\b[1-9]\d* frame changes/),
  );
  await page.bringToFront();
  console.log("Ready", browser.version(), await page.locator(".meta").innerText());
  context.on("page", watch);
  function watch(tab) {
    tab.once("close", () => {
      if (!context.pages().length) browser.close().catch(() => {});
    });
  }
  watch(page);
  await new Promise((resolve) => browser.once("disconnected", resolve));
} finally {
  await browser.close();
}
