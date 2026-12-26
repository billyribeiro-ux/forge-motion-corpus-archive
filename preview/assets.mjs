import path from "node:path";
import fs from "node:fs";
import { createHash } from "node:crypto";
import { build } from "esbuild";
const rows = JSON.parse(fs.readFileSync("preview/catalog.json"));
for (const r of rows) {
  const n = r.name,
    base = "preview/out/" + n;
  const write = (p, data) => {
    const f = path.join(base, p);
    fs.mkdirSync(path.dirname(f), { recursive: true });
    fs.writeFileSync(f, data);
  };
  const read = (p) => fs.readFileSync(path.join(r.path, p), "utf8");
  const copy = (to, from) => write(to, fs.readFileSync("preview/node_modules/" + from));
  if (n === "folio-2019") {
    const file = "src/index.html";
    // Omit the original site's Google Analytics loader and its inline initialization.
    write(
      file,
      read(file).replace(
        /<script async src="https:\/\/www\.googletagmanager\.com\/gtag\/js\?[^"]+"><\/script>\s*<script>\s*window\.dataLayer[^<]*<\/script>/,
        "",
      ),
    );
  }
  if (n === "FluidSimulation") {
    // Standalone tabs request /favicon.ico when the project supplies no icon.
    const page = "dist/index.html";
    write(page, read(page).replace("</head>", '<link rel="icon" href="data:,"></head>'));
    // glcompute's float16 filtering path accepts either extension. On WebGL2 try
    // the same float-linear extension used by the float32 path first.
    const file = "dist/main.js";
    const input = read(file);
    const half = "o.getExtension(e,o.OES_TEXTURE_HAlF_FLOAT_LINEAR,i,!0)";
    const full = "o.getExtension(e,o.OES_TEXTURE_FLOAT_LINEAR,i,!0)";
    const original = half + "||" + full;
    if (!input.includes(original)) throw Error("Review the updated glcompute filter selection");
    write(
      file,
      input.replace(original, "(r.isWebGL2(e)?" + full + "||" + half + ":" + original + ")"),
    );
  }
  // Sizzle registers its iframe cleanup only in some document contexts. Change
  // that listener in preview copies without changing other event handlers.
  function withPageHide(source) {
    const fixed = source.replace(
      /(\.addEventListener\()"unload"(,[\w$]+,!1\):[\w$]+\.attachEvent&&[\w$]+\.attachEvent\("onunload",)/g,
      '$1"pagehide"$2',
    );
    if (fixed === source) throw Error("Review jQuery iframe cleanup for " + n);
    return fixed;
  }
  const jqueryFiles = {
    echarts: ["test/lib/jquery.min.js"],
    "echarts-gl": ["test/lib/jquery.min.js"],
    "matter-js": ["demo/matter-demo.bundle.js"],
    "audio-visualizer-wallpaper": [
      "src/Media Parallax/js/jquery.min.js",
      "src/Music Tunnel/js/jquery.min.js",
    ],
  };
  for (const file of jqueryFiles[n] || []) write(file, withPageHide(read(file)));
  if (n === "butterchurn") {
    // This checkout already contains the identical jQuery 3.1.1 release.
    const original = fs.readFileSync(
      path.join(rows.find((x) => x.name === "echarts-gl").path, "test/lib/jquery.min.js"),
      "utf8",
    );
    const integrity = (s) => "sha256-" + createHash("sha256").update(s).digest("base64");
    const fixed = withPageHide(original);
    const local = "/vendor/jquery-3.1.1.min.js";
    const cdn = "https://code.jquery.com/jquery-3.1.1.min.js";
    write(local.slice(1), fixed);
    for (const p of r.pages) {
      const file = path.join(base, p);
      const html = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : read(p);
      if (!html.includes(cdn) && !html.includes(local)) continue;
      if (html.includes(cdn) && !html.includes(integrity(original)))
        throw Error("Unexpected Butterchurn jQuery release");
      write(p, html.replace(cdn, local).replace(integrity(original), integrity(fixed)));
    }
  }
  if (["globe.gl", "force-graph", "3d-force-graph"].includes(n)) {
    copy("dist/" + n + ".min.js", n + "/dist/" + n + ".min.js");
    for (const p of r.pages)
      write(
        p,
        read(p)
          .replaceAll('src="//cdn.jsdelivr.net/npm/' + n + '"', 'src="/dist/' + n + '.min.js"')
          .replaceAll('"//cdn.jsdelivr.net/', '"https://cdn.jsdelivr.net/')
          .replaceAll("'//cdn.jsdelivr.net/", "'https://cdn.jsdelivr.net/")
          .replaceAll('src="//unpkg.com/', 'src="https://unpkg.com/'),
      );
  }
  if (n === "scroll-timeline") {
    await build({
      entryPoints: ["preview/node_modules/highlight.js/lib/index.js"],
      bundle: true,
      format: "iife",
      globalName: "hljs",
      outfile: base + "/highlight.js",
      minify: true,
    });
    copy("highlight.css", "highlight.js/styles/default.css");
    for (const p of r.pages.filter((p) => p.includes("parallax")))
      write(
        p,
        read(p)
          .replace(
            "//cdnjs.cloudflare.com/ajax/libs/highlight.js/9.15.10/styles/default.min.css",
            "/highlight.css",
          )
          .replace(
            "//cdnjs.cloudflare.com/ajax/libs/highlight.js/9.15.10/highlight.min.js",
            "/highlight.js",
          ),
      );
  }
  if (n === "wind-layer") {
    fs.cpSync("preview/node_modules/leaflet/dist", base + "/leaflet", { recursive: true });
    copy("dat.gui.js", "dat.gui/build/dat.gui.js");
    write(
      "examples/leaflet.html",
      read("examples/leaflet.html")
        .replaceAll("//cdn.jsdelivr.net/npm/leaflet/dist/", "/leaflet/")
        .replace("//cdn.jsdelivr.net/npm/dat.gui@0.7.6/build/dat.gui.js", "/dat.gui.js")
        .replace(/<link[^>]*dat.gui.css[^>]*>/, ""),
    );
  }
  if (n === "threejs-nanites")
    for (const p of fs.globSync("*-worker.ts", { cwd: base + "/src" }))
      write("examples/" + p, fs.readFileSync(base + "/src/" + p));
}
fs.cpSync(
  "preview/node_modules/three/examples/jsm/libs/draco",
  "preview/out/three-gpu-pathtracer/libs/draco",
  { recursive: true },
);
fs.cpSync(
  "preview/node_modules/echarts/theme",
  "preview/out/echarts-gl/node_modules/echarts/theme",
  { recursive: true },
);
// Keep the example intact while skipping the third-party ad loader on localhost.
for (const row of rows)
  for (const p of row.pages) {
    if (row.name === "soundcloud-visualizer") continue;
    const file = path.join("preview/out", row.name, p);
    const input = fs.readFileSync(fs.existsSync(file) ? file : path.join(row.path, p), "utf8");
    let cleaned = input.replace(
      /<script\b[^>]*\bsrc=["'](?:https?:)?\/\/tympanus\.net\/codrops\/adpacks\/[^"']+["'][^>]*>\s*<\/script>/gi,
      "",
    );
    if (row.name === "verlet-js") {
      cleaned = cleaned.replace(
        /<script\b[^>]*src="https?:\/\/cdn\.adpacks\.com\/adpacks\.js[^"]*"[^>]*>\s*<\/script>/gi,
        "",
      );
    }
    if (row.name === "WebGL-Fluid-Simulation") {
      // Keep the page's own ga queue for its event callbacks, with no external sender.
      cleaned = cleaned.replace(
        '<script async src="https://www.google-analytics.com/analytics.js"></script>',
        "",
      );
    }
    // GitHub disallows embedded pages. Keep project navigation in the viewer,
    // but send source links in the local examples to a separate tab.
    if (cleaned.includes("github.com")) {
      cleaned = cleaned.replace(
        /<a\b(?![^>]*\starget\s*=)([^>]*\shref=["'](?:https?:)?\/\/(?:www\.)?github\.com[/"'][^>]*)>/gi,
        (_, attrs) =>
          "<a" +
          attrs +
          ' target="_blank"' +
          (/\srel\s*=/i.test(attrs) ? "" : ' rel="noopener noreferrer"') +
          ">",
      );
    }
    if (input !== cleaned) {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, cleaned);
    }
  }
// The card's original avatar service failed TLS for all three names.
const card = "preview/out/uikit/examples/card/src/index.tsx";
if (fs.existsSync(card)) {
  const source = fs.readFileSync(card, "utf8");
  const colors = { Scot: "#c7e1ff", Theo: "#ffe3b2", Paul: "#c6e9db" };
  fs.writeFileSync(
    card,
    source.replace(
      /https:\/\/avatar\.iran\.liara\.run\/public\/boy\?username=(Scot|Theo|Paul)/g,
      (_, name) => {
        const svg =
          '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"><rect width="96" height="96" fill="' +
          colors[name] +
          '"/><text x="48" y="66" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="50" fill="#243448">' +
          name[0] +
          "</text></svg>";
        return "data:image/svg+xml;base64," + Buffer.from(svg).toString("base64");
      },
    ),
  );
}
