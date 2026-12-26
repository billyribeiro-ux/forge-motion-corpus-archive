import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { build } from "esbuild";

const catalog = JSON.parse(fs.readFileSync("preview/catalog.json"));
const read = (file) => fs.readFileSync(file, "utf8");
const write = (file, data) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, data);
};
const copy = (from, to) => write(to, fs.readFileSync(from));
const mods = "preview/node_modules/",
  vendor = "preview/compat/node_modules/";
const output = "preview/out/";
const changes = {};
// Only dat.GUI's opt-in save handler. Preserve bind/unbind symmetry and
// leave library-specific events (including Leaflet's 'unload') alone.
function storage(code) {
  return code.replace(
    /(\.(?:un)?bind\(window,\s*)["']unload["'](,\s*[\w$.]+\))/g,
    '$1"pagehide"$2',
  );
}
for (const { path: base, name, pages } of catalog) {
  const dest = output + name + "/";
  const files =
    {
      "WebGL-Fluid-Simulation": ["dat.gui.min.js"],
      echarts: ["test/lib/dat.gui.min.js"],
      "echarts-gl": ["test/lib/dat.gui.js"],
      "audio-visualizer-wallpaper": ["src/Music Tunnel/js/dat.gui.min.js"],
    }[name] || [];
  for (const file of files) {
    const source = read(base + "/" + file),
      patched = storage(source);
    assert.notEqual(patched, source, file);
    write(dest + file, patched);
  }
  if (name === "view-transitions-demos") {
    for (const file of ["src/events/index.html", "src/events/prerender.html"]) {
      const code = read(base + "/" + file);
      assert(code.includes("window.addEventListener('pagehide', logit);"));
      write(dest + file, code.replace("window.addEventListener('unload', logit);", ""));
    }
  }
  if (name === "cytoscape.js") {
    const dir = "documentation/demos/qtip-extension/";
    const jq = read(output + "echarts-gl/test/lib/jquery.min.js");
    assert(jq.includes('addEventListener("pagehide"'));
    write(dest + dir + "jquery.min.js", jq);
    for (const file of ["jquery.qtip.min.js", "jquery.qtip.min.css"])
      copy(vendor + "qtip2/dist/" + file, dest + dir + file);
    copy(vendor + "cytoscape-qtip/cytoscape-qtip.js", dest + dir + "cytoscape-qtip.js");
    const html = read(base + "/" + dir + "index.html").replace(
      /https?:\/\/[^"']+\/(jquery\.min\.js|jquery\.qtip\.min\.(?:js|css)|cytoscape-qtip\.js)/g,
      "./$1",
    );
    write(dest + dir + "index.html", html);
    copy(base + "/documentation/js/cytoscape.umd.js", dest + "build/cytoscape.umd.js");
  }
  if (name === "barba")
    for (const part of ["css", "prefetch", "router"]) {
      const file = "barba-" + part + ".umd.js";
      copy(
        vendor + "@barba/" + part + "/dist/" + file,
        dest + "packages/" + part + "/dist/" + file,
      );
    }
  if (name === "deck.gl")
    for (const file of fs.globSync("examples/**/entry.js", { cwd: dest })) {
      if (!read(dest + file).includes("maplibre-gl-worker.mjs")) continue;
      for (const part of ["worker", "shared"]) {
        const lib = "maplibre-gl-" + part + ".mjs";
        copy(mods + "maplibre-gl/dist/" + lib, dest + path.dirname(file) + "/" + lib);
      }
    }
  if (name === "react-spring") {
    for (const dir of ["floating-button", "webgl-switch", "rocket-decay"]) {
      const pub = base + "/demo/src/sandboxes/" + dir + "/public/";
      for (const asset of fs.readdirSync(pub)) copy(pub + asset, dest + asset);
    }
  }
  if (name === "rive-wasm") {
    for (const page of pages.filter((p) => p.startsWith("js/examples/_frameworks/"))) {
      const html = read(base + "/" + page);
      const js = html.match(/<script type="module" src="(?:\.\/)?([\w.]+\.[jt]s)"/)?.[1];
      if (!js || page.includes("neostream-events")) continue;
      const file = path.dirname(page) + "/" + js;
      if (page.includes("out_of_band_example")) {
        write(
          dest + page,
          html.replace(
            '<canvas id="canvas-audio"',
            '<button id="load-audio" type="button">Start ping pong with sound</button><canvas hidden id="canvas-audio"',
          ),
        );
      }
      const source = read(base + "/" + file)
        .replace(
          "createRiveOutOfBandAudio();",
          'document.querySelector("#load-audio").addEventListener("click", (event) => { event.currentTarget.remove(); document.querySelector("#canvas-audio").hidden=false; createRiveOutOfBandAudio(); }, {once:true});',
        )
        .replaceAll('"/assets/', '"./assets/')
        .replace('"/fallback-fonts-3.riv"', '"./fallback-fonts-3.riv"');
      await build({
        stdin: {
          contents:
            'import {RuntimeLoader} from "@rive-app/canvas"; RuntimeLoader.setWasmUrl("/runtime/rive.wasm");\n' +
            source,
          resolveDir: path.resolve(base, path.dirname(file)),
          loader: "ts",
        },
        nodePaths: [mods, vendor].map((s) => path.resolve(s)),
        bundle: true,
        format: "esm",
        outfile: dest + file,
      });
    }
  }
  if (["wind-layer", "Babylon.js", "webgl-outlines", "curtainsjs"].includes(name)) {
    for (const p of pages) {
      const src = read(fs.existsSync(dest + p) ? dest + p : base + "/" + p);
      const html = src.replace(
        /(?:https?:)?\/\/(?:cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|unpkg\.com)\/[^"']*?dat[.-]gui[^"']*?\/dat\.gui(?:\.min)?\.(js|css)(?=["'])/g,
        "/dat.gui.$1",
      );
      if (src !== html) write(dest + p, html);
    }
    for (const file of ["dat.gui.js", "dat.gui.css"])
      copy(mods + "dat.gui/build/" + file, dest + file);
  }
}
for (const file of fs.globSync("**/*.js", { cwd: output })) {
  if (!fs.statSync(output + file).isFile()) continue;
  const code = read(output + file);
  if (!code.includes("unload") && !code.includes("pagehide")) continue;
  let fixed = storage(code);
  // dat.GUI 0.7 restores this flag before it assigns the callback. Defer
  // initial registration until the handler exists, only on the root GUI.
  if (fixed.includes('bind(window, "pagehide"') || fixed.includes('bind(window,"pagehide"')) {
    const init = /[\w$]+\.useLocalStorage\s*=\s*(?:true|!0);/;
    const handler = /this\.saveToLocalStorageIfPossible\s*=\s*[\w$]+(?=[;,])/;
    if (init.test(fixed) && handler.test(fixed)) {
      fixed = fixed
        .replace(init, "")
        .replace(handler, "($&,!this.parent&&this.useLocalStorage&&(this.useLocalStorage=true))");
    }
  }
  if (fixed !== code) write(output + file, fixed);
  const sites = fixed.match(/\.(?:un)?bind\(window,\s*["']pagehide["']/g);
  if (sites) changes[file] = sites.length;
}
write("preview/storage-bindings.json", JSON.stringify(changes, null, 2));
console.log("dat.GUI bundles", Object.keys(changes).length);
