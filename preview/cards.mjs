import fs from "node:fs";
import { chromium } from "playwright-core";
const base = "http://127.0.0.1:4760";
const rows = await (await fetch(base + "/catalog")).json();
const jobs = rows.filter((r) => !process.argv[2] || new RegExp(process.argv[2]).test(r.name));
const browser = await chromium.launch({
  channel: "chrome",
  chromiumSandbox: true,
  args: ["--mute-audio", "--autoplay-policy=user-gesture-required"],
});
const results = process.argv[2] ? JSON.parse(fs.readFileSync("preview/cards.json")) : {};
async function worker() {
  const page = await browser.newPage({
    viewport: { width: 1150, height: 810 },
    serviceWorkers: "block",
    acceptDownloads: false,
    reducedMotion: "no-preference",
  });
  page.setDefaultTimeout(10000);
  await page.route("**/*", (route) => {
    const req = route.request(),
      url = new URL(req.url());
    if (
      /analytics|umami|adpacks|googletagmanager|soundcloud\.com/.test(url.href) ||
      (/\.(mp3|ogg|m4a|aac|wav|flac|opus)(\?|$)/i.test(url.href) &&
        !url.href.startsWith(rows.find((r) => r.name === "threejs-conference").origin + "/")) ||
      (url.protocol !== "https:" && url.hostname !== "127.0.0.1" && url.protocol !== "blob:")
    )
      return route.abort();
    return route.continue();
  });
  await page.goto(base + "/");
  await page.locator(".tile").nth(135).waitFor();
  while (jobs.length) {
    const r = jobs.shift(),
      result = { at: new Date(), url: r.url };
    try {
      const tile = page.getByRole("button", { name: "Open " + r.name, exact: true });
      await tile.evaluate((el) => el.scrollIntoView({ block: "center" }));
      const iframe = page.frameLocator('iframe[title="' + r.name + ' sample"]');
      await iframe.locator("body").waitFor({ state: "attached" });
      await iframe.locator("body").evaluate(async (el) => {
        if (el.ownerDocument.URL === "about:blank") throw Error("No navigation");
      });
      await page.waitForTimeout(700);
      Object.assign(
        result,
        await iframe
          .locator("body")
          .evaluate((el) => ({
            document: el.ownerDocument.URL.split(/[?#]/)[0],
            graphics: el.querySelectorAll("svg,canvas,video,img").length,
            children: el.childElementCount,
            text: el.innerText.length,
          })),
      );
    } catch (e) {
      result.error = e.message.split("\n")[0].slice(0, 95);
    }
    results[r.name] = result;
    if (result.error || !result.children || Object.keys(results).length % 20 === 0)
      console.log(Object.keys(results).length, r.name, result.error || "", result.children);
    fs.writeFileSync("preview/cards.json", JSON.stringify(results, null, 2));
  }
  await page.close();
}
try {
  await Promise.all([worker(), worker()]);
} finally {
  await browser.close();
}
