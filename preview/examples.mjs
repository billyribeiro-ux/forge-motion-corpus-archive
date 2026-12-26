// Compile source variants in place by URL, with assets resolved by the project's own origin.
import fs from "node:fs";
import path from "node:path";
import { build } from "esbuild";
import { createFrameClock } from "./three-compat.mjs";
const catalog = JSON.parse(fs.readFileSync("preview/catalog.json"));
const modules = path.resolve("preview/node_modules");
const compat = path.resolve("preview/compat/node_modules");
const nodePaths = [compat, modules, path.resolve("preview/fixtures/node_modules")];
const write = (file, data) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, data);
};
const read = (file) => fs.readFileSync(file, "utf8");
const failures = {};
for (const { path: base, name, pages } of catalog) {
  const out = "preview/out/" + name + "/";
  const source = base + "/";
  const bundle = async (file, opts = {}) => {
    try {
      await build({
        entryPoints: [source + file],
        outfile: out + file,
        nodePaths,
        bundle: true,
        format: "esm",
        logLevel: "silent",
        ...opts,
      });
      return true;
    } catch (e) {
      failures[name + "/" + file] = e.errors?.map((x) => x.text) ?? [e.message];
      return false;
    }
  };
  if (
    [
      "CircularTextEffect",
      "GooeyTextHoverEffect",
      "KineticTypePageTransition",
      "OnScrollTypographyAnimations",
    ].includes(name)
  ) {
    for (const page of pages.filter((p) => p.startsWith("src/"))) {
      const html = read(fs.existsSync(out + page) ? out + page : source + page);
      const relative = html.match(/<script[^>]*src="(js\/[\w/]+\.js)"/)?.[1];
      if (!relative) continue;
      const file = "src/" + relative;
      if (!(await bundle(file, { format: "iife" }))) continue;
      const css = relative.replace(/\.js$/, ".css");
      if (fs.existsSync(out + "src/" + css) && !html.includes(css))
        write(
          out + page,
          html.replace("</head>", '<link rel="stylesheet" href="' + css + '"></head>'),
        );
    }
  }
  if (name === "audio-visualizer-wallpaper") {
    for (const variant of ["Ferrari 458", "Media Parallax", "Music TV", "Living Room"]) {
      const file = "src/" + variant + "/index.html";
      let html = read(source + file);
      if (variant === "Ferrari 458") html = html.replaceAll('"/js/', '"./js/');
      if (variant === "Media Parallax") html = html.replaceAll('"/fonts/', '"./fonts/');
      if (variant === "Music TV" || variant === "Living Room") {
        // Browser previews begin without a track from the Lively desktop host.
        html = html
          .replace("isSignalNotFound,", "isSignalNotFound = true,")
          .replace(
            "cameraContainer, isSignalNotFound;",
            "cameraContainer, isSignalNotFound = true;",
          )
          .replace("htmlVideo.play();", "")
          .replace(
            "htmlVideo.play();",
            "if (htmlVideo.paused) htmlVideo.play().catch(error => { if (error.name !== 'AbortError' || !htmlVideo.paused) throw error; });",
          )
          .replace("htmlVideo.pause();", "if (!htmlVideo.paused) htmlVideo.pause();");
      }
      write(out + file, html);
    }
  }
  if (name === "howler.js") {
    const page = "examples/3d/index.html";
    write(
      out + page,
      read(source + page).replace(
        'height="1">',
        'height="1"></canvas><button id="start-demo" style="position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);padding:1rem">Start spatial audio demo</button>',
      ),
    );
    const js = "examples/3d/js/game.js";
    write(
      out + js,
      read(source + js)
        .replace(
          "var game = new Game();",
          'var game; document.querySelector("#start-demo").addEventListener("click", function(){ this.remove(); game = new Game();',
        )
        .replace("game.map.setup();", "game.map.setup(); }, {once:true});"),
    );
  }
  if (name === "Tone.js") {
    const page = "examples/simpleHtml.html";
    write(
      out + page,
      read(source + page)
        .replace('<script src="https://unpkg.com/tone"></script>', "")
        .replace(
          "function playNote() {",
          'let runtime; async function playNote() { runtime ??= new Promise((resolve,reject)=>{const tag=document.createElement("script");tag.src="/Tone.js";tag.onload=resolve;tag.onerror=reject;document.head.append(tag)});await runtime;await Tone.start();',
        ),
    );
    for (const file of ["Tone.js", "Tone.js.LICENSE.txt"])
      write(out + file, read(modules + "/tone/build/" + file));
  }
  if (name === "three.js") {
    // Only the CDN plug-in constructs Clock. Keep Three itself and the
    // demo's Timer unchanged, using the same module instance for both.
    const page = "examples/webgl_loader_gltf_progressive_lod.html";
    const html = read(fs.existsSync(out + page) ? out + page : source + page);
    const updated = html.replace(
      /(<script type="importmap">)([\s\S]*?)(<\/script>)/,
      (_, open, json, close) => {
        const map = JSON.parse(json);
        const plugin = map.imports["@needle-tools/gltf-progressive"];
        map.scopes = { ...map.scopes, [plugin]: { three: "/build/progressive-three.js" } };
        return open + JSON.stringify(map, null, 2) + close;
      },
    );
    write(out + page, updated);
    write(
      out + "build/progressive-three.js",
      'export * from "./three.module.js"; import {Timer} from "./three.module.js"; export class Clock { constructor(autoStart=true){const clock=(' +
        createFrameClock.toString() +
        ")(Timer);clock.autoStart=autoStart;return clock} }",
    );
  }
  if (name === "pts") {
    // Load the existing instrument only after the visitor opts in.
    const page = "guide/js/examples/tone.html";
    const html = read(source + page);
    const src = "https://unpkg.com/tone@15.1.22/build/Tone.js";
    const start =
      '<button id="start" style="position:absolute;inset:0;width:100%;height:100%;background:#62e;color:white;border:0;cursor:pointer;font:18px system-ui">Click anywhere to start</button>';
    write(
      out + page,
      html
        .replace(
          /<script\s+type="text\/javascript"\s+src="https:\/\/unpkg.com\/tone@15.1.22\/build\/Tone.js"\s*><\/script>/,
          "",
        )
        .replace('<script type="text/javascript">', start + '<script type="text/javascript">')
        .replace(
          "Pts.quickStart(",
          'const start=document.getElementById("start");start.onclick=()=>{start.disabled=true;const script=document.createElement("script");script.src="/vendor/Tone.js";script.onerror=()=>{start.textContent="Retry";start.disabled=false};script.onload=()=>{start.remove(); Tone.start(); Pts.quickStart(',
        )
        .replace(
          "space.bindMouse().bindTouch().play();",
          "space.bindMouse().bindTouch().play();};document.head.append(script)};",
        ),
    );
    if (!html.includes(src)) throw Error("Review Pts script source");
    write(out + "vendor/Tone.js", read(modules + "/tone/build/Tone.js"));
    write(out + "vendor/Tone.js.LICENSE.txt", read(modules + "/tone/build/Tone.js.LICENSE.txt"));
  }
  if (name === "camera-controls") {
    const pseudo = "examples/PseudoElement.js";
    write(
      out + pseudo,
      read(source + pseudo)
        .replace(
          /this.pseudoElement = pseudoElement;\s*super\(\);/,
          "super();\n\t\tthis.pseudoElement = pseudoElement;",
        )
        .replace("new PseudoDocument()", "new PseudoDocument(this)"),
    );
    write(
      out + "dist/camera-controls.module.js",
      read(modules + "/camera-controls/dist/camera-controls.module.js"),
    );
  }
  if (name === "math") {
    fs.cpSync(source + "examples/public/screenshots", out + "examples/screenshots", {
      recursive: true,
    });
    write(
      out + "examples/models/bunny.glb",
      fs.readFileSync(source + "examples/public/models/bunny.glb"),
    );
    write(
      out + "examples/index.html",
      read(source + "examples/index.html").replace(
        'assert { type: "json" }',
        'with { type: "json" }',
      ),
    );
  }
  if (name === "echarts") {
    // The upstream case selector expects an HTML index. Only include tracked tests.
    const links = pages
      .filter((p) => /^test\/[\w.-]+\.html$/.test(p))
      .map((p) => p.slice(5))
      .map((p) => '<a href="' + p + '">' + p + "</a>")
      .join("<br>");
    write(out + "test/index.html", "<!doctype html><title>ECharts tests</title>" + links);
    write(out + "test/ut/lib/canteen.js", read(source + "test/lib/canteen.js"));
    write(
      out + "echarts-www/dist/echarts-gl.min.js",
      read(modules + "/echarts-gl/dist/echarts-gl.min.js"),
    );
    const parts = ["index", "core", "charts", "renderers", "lib/echarts", "lib/chart/pie"];
    await build({
      entryPoints: Object.fromEntries(parts.map((p) => [p, modules + "/echarts/" + p + ".js"])),
      outdir: out,
      bundle: true,
      splitting: true,
      format: "esm",
      chunkNames: "modules/[hash]",
      minify: true,
    });
    const partial = "test/browser-esm-partial2.html";
    write(
      out + partial,
      read(source + partial).replace("'echarts/lib/echarts'", "'echarts/lib/echarts.js'"),
    );
  }
  if (name === "scroll-timeline")
    await bundle("src/index-lite.js", {
      format: "iife",
      outfile: out + "dist/scroll-timeline-lite.js",
    });
  if (name === "curtainsjs") {
    const image = "examples/medias/plane-texture-3.jpg";
    write(out + "documentation/" + image, fs.readFileSync(source + image));
  }
  if (name === "auto-animate") {
    const dir = "docs/src/examples/dropdown/";
    write(out + dir + "js/autoAnimate.js", read(modules + "/@formkit/auto-animate/index.mjs"));
    write(
      out + dir + "dropdown.html",
      read(source + dir + "dropdown.html")
        .replace(' onclick="toggle"', "")
        .replace(
          "autoAnimate(dropdown)",
          'autoAnimate(dropdown); dropdown.querySelector("strong").addEventListener("click",toggle)',
        ),
    );
  }
  if (name === "webgl-outlines") {
    for (const page of pages.filter((p) => p !== "threejs/index.html")) {
      for (const asset of fs.globSync(path.dirname(page) + "/public/*.glb", { cwd: base }))
        write(
          out + path.dirname(page) + "/" + path.basename(asset),
          fs.readFileSync(source + asset),
        );
      const file = path.dirname(page) + "/src/index.js";
      if (fs.existsSync(source + file))
        await bundle(file, { alias: { three: modules + "/three143" } });
    }
  }
  if (name === "twgl.js") {
    const file = "examples/textures-typescript";
    const input = read(source + file + ".ts").replace("../dist/7.x/twgl-full.js", "twgl.js");
    await build({
      stdin: { contents: input, resolveDir: path.resolve(base, "examples"), loader: "ts" },
      nodePaths,
      bundle: true,
      format: "iife",
      outfile: out + file + ".js",
    });
    write(
      out + file + ".html",
      read(source + file + ".html").replace(
        'data-main="textures-typescript.js" src="/3rdparty/require.js"',
        'src="textures-typescript.js"',
      ),
    );
  }
  if (name === "three-mesh-bvh") {
    for (const file of [
      "example/debug/randomRaycastDebug.js",
      "example/distancecast.js",
      "example/selection.js",
      "example/sdfGeneration.js",
      "test/webgpu/shapecast.js",
    ]) {
      if (!fs.existsSync(source + file)) continue;
      await bundle(file, {
        plugins: [
          {
            name: "generated-bvh",
            setup(b) {
              b.onResolve(
                { filter: /^\.\.\/(?:\.\.\/?)?(?:src\/(?:webgpu\/)?index\.js)?$/ },
                (args) => {
                  if (args.importer.startsWith(path.resolve(base) + "/"))
                    return {
                      path:
                        modules +
                        "/bvh/src/" +
                        (args.path.includes("webgpu/") ? "webgpu/" : "") +
                        "index.js",
                    };
                },
              );
            },
          },
        ],
        alias: {
          "stats.js/src/Stats": modules + "/stats.js/src/Stats.js",
          "three-mesh-bvh/worker": modules + "/bvh/src/workers/index.js",
          "three-mesh-bvh/webgpu": modules + "/bvh/src/webgpu/index.js",
          "three-mesh-bvh": modules + "/bvh/src/index.js",
        },
      });
    }
  }
}
write("preview/example-errors.json", JSON.stringify(failures, null, 2));
console.log(failures);
