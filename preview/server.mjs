import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import mime from "mime";
const port = Number(process.env.PORT || 4760);
const catalog = JSON.parse(fs.readFileSync("preview/catalog.json"));
const mounts = {
  barba: { "packages/core/dist": "@barba/core/dist" },
  konva: { "node_modules/stats.js/build": "stats.js/build" },
  "lottie-web": { "build/player": "lottie-web/build/player" },
  "dotlottie-web": { runtime: "@lottiefiles/dotlottie-web/dist" },
  "rive-wasm": { runtime: "@rive-app/canvas" },
  "three.js": { build: "three/build" },
  anime: { "node_modules/tweaks": "tweaks", dist: "animejs/dist" },
  "twgl.js": { dist: "twgl.js/dist" },
  "paper.js": { dist: "paper/dist" },
  rough: { bin: "roughjs/bin" },
  "camera-controls": { "examples/dist": "camera-controls/dist" },
  "echarts-gl": { "node_modules/echarts/dist": "echarts/dist", dist: "echarts-gl/dist" },
  uPlot: { dist: "uplot/dist" },
  lenis: { dist: "lenis/dist" },
  "maplibre-gl-js": { dist: "maplibre-gl/dist" },
  "opentype.js": { dist: "opentype.js/dist" },
  "cytoscape.js": { "documentation/js": "cytoscape/dist" },
  flubber: { build: "flubber/build" },
  pts: { dist: "pts/dist" },
  "wind-layer": { "packages/leaflet/dist": "leaflet-wind/dist" },
};
const roots = {
  crashcat: "examples",
  "r3f-spline": "example",
  "react-spline": "example",
  "view-transitions-demos": "src",
  "webgl-outlines": "threejs",
  lamina: "examples/complex-materials",
  "audio-visualizer-wallpaper": "src/Music TV",
  "opentype.js": "docs",
  "folio-2019": "src",
  "WebGL-Scroll-Sync": "src",
  uikit: "examples/card",
};
function locate(base, p) {
  try {
    const root = fs.realpathSync(base),
      file = fs.realpathSync(path.join(root, p));
    if (file.startsWith(root + "/") && fs.statSync(file).isFile()) return file;
  } catch {}
}
// Rebuilt previews keep upstream paths. Version the repaired script references
// so a browser with an older response does not reuse the same script URL.
function versionScripts(html, project, pathname) {
  if (
    ![
      "WebGL-Fluid-Simulation",
      "cytoscape.js",
      "wind-layer",
      "webgpu-samples",
      "FluidSimulation",
      "echarts",
      "echarts-gl",
      "matter-js",
      "butterchurn",
      "audio-visualizer-wallpaper",
    ].includes(project)
  )
    return html;
  return html.replace(
    /(<script\b[^>]*?\ssrc\s*=\s*["'])([^"'?#]+\.js)(["'])/gi,
    (tag, prefix, src, suffix) => {
      if (/^(?:\w+:|\/\/)/.test(src)) return tag;
      const target = path.posix.resolve(path.posix.dirname(pathname), src).slice(1);
      const file = locate("preview/out/" + project, target);
      if (!file) return tag;
      const revision = fs.statSync(file).mtimeMs.toString(36);
      return prefix + src + "?forge=" + revision + suffix;
    },
  );
}
function send(req, res, file, r) {
  if (!file) {
    res.writeHead(404);
    return res.end("File unavailable");
  }
  let ext = path.extname(file);
  if ([".html", ".htm", ".js", ".mjs", ".ts", ".tsx", ".jsx", ".json", ".css"].includes(ext))
    res.setHeader("Cache-Control", "no-store");
  res.setHeader(
    "Content-Type",
    [".tsx", ".jsx", ".ts", ".mjs", ".js"].includes(ext)
      ? "text/javascript"
      : mime.getType(file) || "application/octet-stream",
  );
  if (r && ext === ".html") {
    let html = fs.readFileSync(file, "utf8");
    const css = r.bundle;
    if (css && req.url.split("?")[0] === "/" + r.main)
      html = html.replace(/<\/head>/i, '<link rel="stylesheet" href="/' + css + '"></head>');
    return res.end(versionScripts(html, r.name, decodeURIComponent(req.url.split("?")[0])));
  }
  let size = fs.statSync(file).size;
  const m = req.headers.range?.match(/^bytes=(\d+)-(\d*)$/);
  if (m) {
    const start = +m[1],
      end = m[2] ? Math.min(+m[2], size - 1) : size - 1;
    if (start > end) {
      res.writeHead(416);
      return res.end();
    }
    res.writeHead(206, {
      "Content-Range": `bytes ${start}-${end}/${size}`,
      "Content-Length": end - start + 1,
    });
    return fs.createReadStream(file, { start, end }).pipe(res);
  }
  res.setHeader("Content-Length", size);
  fs.createReadStream(file).pipe(res);
}
const hosted = new Set(["astro-shop-view-transitions", "room", "orb", "GeoLibre", "pintr"]);
const kit = new Set(["threlte", "svelte", "layercake"]);
function serve(num, r) {
  http
    .createServer((req, res) => {
      try {
        if (
          !["GET", "HEAD"].includes(req.method) ||
          !["localhost:" + num, "127.0.0.1:" + num].includes(req.headers.host)
        )
          return res.writeHead(403).end();
        let p = decodeURIComponent(req.url.split("?")[0]).slice(1);
        if (p.includes("\\") || p.split("/").some((x) => x.startsWith(".")))
          return res.writeHead(404).end();
        if (!r) {
          if (p === "audit/" || p === "audit")
            return send(req, res, locate("preview/gallery/build", "audit/index.html"));
          if (
            /^(embedded|audit-summary|storage-bindings|lifecycle-before|lifecycle-after|summary)\.json$/.test(
              p,
            )
          )
            return send(req, res, locate("preview", p));
          if (p === "unload-check") return send(req, res, locate("preview", "unload-check.html"));
          if (p === "unload-check/frame") {
            res.writeHead(200, {
              "Content-Type": "text/html; charset=utf-8",
              "Cache-Control": "no-store",
            });
            return res.end("<!doctype html><title>Empty frame</title><body></body>");
          }
          if (!p || p === "index.html" || p.startsWith("_app/"))
            return send(req, res, locate("preview/gallery/build", p || "index.html"));
          if (p === "versions.json") return send(req, res, locate("preview/gallery", p));
          if (p === "favicon.ico") return res.writeHead(204).end();
          if (p === "catalog") {
            res.setHeader("Cache-Control", "no-store");
            res.setHeader("Content-Type", "application/json");
            return res.end(JSON.stringify(catalog));
          }
          return send(
            req,
            res,
            /^(index.html|proof.json|sweep.json|interactions.json|results.json|routes.json|external.json|variants.json|thumbs\/\d+.jpg|catalog.json|jquery-results\.json|scroll-results\.json)$/.test(
              p || "index.html",
            )
              ? locate("preview", p || "index.html")
              : null,
          );
        }
        if (
          kit.has(r.name) &&
          (p.startsWith("_app/") || p === r.main || p === r.name + "/index.html")
        )
          return send(
            req,
            res,
            locate("preview/gallery/build", p.endsWith("/") ? p + "index.html" : p),
          );
        if (!p && r.main) return res.writeHead(302, { Location: encodeURI("/" + r.main) }).end();
        if (!p || p.endsWith("/")) p += "index.html";
        const n = r.name,
          root = roots[n] || "",
          base = r.path,
          out = "preview/out/" + n;
        let file = locate(out, p) || locate(out, path.join(root, p));
        if (
          n === "soundcloud-visualizer" &&
          !file &&
          !/^tests\/(test0[1-9].*\.html|test10.*\.html|spacebg.jpg)$/.test(p)
        )
          return res.writeHead(404).end();
        if (n === "paper.js" && p.startsWith("dist/"))
          file = locate("preview/node_modules/paper", p);
        if (n === "uikit" && p.startsWith("uikit/examples/card/"))
          file = locate(base, "examples/card/public/" + path.basename(p));
        if (!file && root && p.startsWith(root + "/"))
          file =
            locate(base, "static/" + p.slice(root.length + 1)) ||
            locate(base, "public/" + p.slice(root.length + 1)) ||
            locate(base, root + "/public/" + p.slice(root.length + 1));
        if (
          !file &&
          !p.startsWith("node_modules/") &&
          !/\.(pem|key|lock|map|py|sh|env|toml|ya?ml)$/i.test(p)
        ) {
          file =
            locate(base, p) ||
            locate(base, path.join(root, p)) ||
            locate(base, path.join(root, "public", p)) ||
            locate(base, "static/" + p) ||
            locate(base, "public/" + p);
        }
        for (const [key, dep] of Object.entries(mounts[n] || {})) {
          if (!file && p.startsWith(key + "/"))
            file =
              locate("preview/node_modules/" + dep, p.slice(key.length + 1)) ||
              locate("preview/node_modules/" + dep, p.slice(key.length + 1) + ".js");
        }
        if (!file && !path.extname(p))
          file =
            locate(base, p + ".html") ||
            locate(base, path.join(root, p, "index.html")) ||
            locate(base, p + "/index.html");
        send(req, res, file, r);
      } catch {
        res.writeHead(400).end();
      }
    })
    .listen(num, "127.0.0.1");
}
catalog.forEach((r, i) => {
  r.main =
    {
      "simplex-noise.js": "test/visual.html",
      "threejs-nanites": "index.html",
      pts: "demo/index.html",
      crashcat: "examples/example-shapes.html",
      "auto-animate": "docs/src/examples/disable/disable.html",
      barba: "packages/core/__web__/index.html",
      konva: "test/bunnies.html",
      "three-mesh-bvh": "example/raycast.html",
      "webgpu-samples": "sample/rotatingCube/index.html",
      "r3f-spline": "example/index.html",
      "react-spline": "example/index.html",
    }[r.name] || r.main;
  r.id = i;
  r.origin = "http://127.0.0.1:" + (port + 1 + i);
  const out = "preview/out/" + r.name;
  if (fs.existsSync(out + "/preview.html")) {
    r.main = "preview.html";
    r.adapter = true;
  }
  if (!["anime", "deck.gl", "swup", "theatre", "three-gpu-pathtracer"].includes(r.name))
    r.bundle = fs.globSync("**/*.css", { cwd: out }).find((x) => !x.endsWith("entry.css"));
  if (r.name === "pixijs") r.extra = "bunny-mark.html";

  const native = {
    "three-gpu-pathtracer": "example/basic.html",
    myphysicslab: "src/sims/pendulum/DoublePendulumApp.html",
    math: "examples/example-easing.html",
    "three-geospatial": "examples/importmap.html",
    butterchurn: "examples/demo.html",
  };
  if (native[r.name]) r.main = native[r.name];
  if (kit.has(r.name)) {
    r.main = r.name + "/";
    r.adapter = true;
  }
  r.kind = hosted.has(r.name) ? "Publisher" : r.adapter ? "Adapted" : "Local";
  r.url = hosted.has(r.name) ? r.site : r.origin + "/" + encodeURI(r.main);
  if (!r.main && !hosted.has(r.name)) throw Error("Missing start " + r.name);
  if (r.main || r.pages.length) serve(port + 1 + i, r);
});
serve(port);
console.log("Motion previews at http://127.0.0.1:" + port);
