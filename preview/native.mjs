import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { build } from "esbuild";
const rows = JSON.parse(fs.readFileSync("preview/catalog.json"));
for (const n of [
  "myphysicslab",
  "math",
  "swup",
  "butterchurn",
  "three-mesh-bvh",
  "three-gpu-pathtracer",
]) {
  if (process.argv[2] && !new RegExp(process.argv[2]).test(n)) continue;
  const r = rows.find((x) => x.name === n),
    cwd = path.resolve(r.path),
    out = path.resolve("preview/out", n);
  function write(name, contents) {
    let dest = path.join(out, name);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, contents);
  }
  let successes = 0,
    failures = 0;
  for (const p of r.pages) {
    try {
      if (n === "myphysicslab" && p.startsWith("src/sims/")) {
        const html = path.join(out, p.replace(".html", "-en.html"));
        execFileSync("perl", ["prep_html.pl", p, html, "src/index_order.txt"], {
          cwd,
          stdio: "pipe",
        });
        let src = fs.readFileSync(html, "utf8");
        write(p, src);
        const js = src.match(/<script src="([^"]+-en\.js)"/)?.[1];
        if (js) {
          const ts = path.join(path.dirname(p), js.replace("-en.js", ".ts"));
          if (!fs.existsSync(path.join(cwd, ts))) continue;
          await build({
            absWorkingDir: cwd,
            entryPoints: [ts],
            outfile: path.join(path.dirname(html), js),
            bundle: true,
            logLevel: "silent",
            minify: true,
            define: {
              MPL_LOCALE: '"en"',
              MPL_BUILD_TIME: JSON.stringify(new Date().toISOString()),
            },
          });
        }
      } else if (n === "math" && p.startsWith("examples/example-")) {
        const ts = p.replace("examples/", "examples/src/").replace(".html", ".ts");
        await build({
          absWorkingDir: cwd,
          entryPoints: [ts],
          outfile: path.join(out, ts),
          bundle: true,
          format: "esm",
          nodePaths: [
            path.resolve("preview/node_modules"),
            path.resolve("preview/fixtures/node_modules"),
          ],
          alias: { math: path.join(cwd, "src") },
          logLevel: "silent",
        });
      } else if (n.startsWith("three-") && p.startsWith("example/")) {
        const js = p.replace(".html", ".js");
        if (!fs.existsSync(path.join(cwd, js))) continue;
        if (process.argv[3] && !new RegExp(process.argv[3]).test(js)) continue;
        // Only the example entry uses Clock.getDelta; advance Timer once per read.
        const code = fs.readFileSync(path.join(cwd, js), "utf8");
        const timed =
          code.includes("new THREE.Clock()") ||
          (n === "three-gpu-pathtracer" && js === "example/skinnedMesh.js");
        await build({
          plugins: timed
            ? [
                {
                  name: "example-timer",
                  setup(b) {
                    b.onLoad({ filter: /\.js$/ }, (args) => {
                      if (args.path !== path.join(cwd, js)) return;
                      // The diamond shader uses equirectUv from common, never the removed cube UV helpers.
                      return {
                        contents: code
                          .replace("#include <cube_uv_reflection_fragment>", "")
                          .replace("new THREE.Clock()", "new THREE.Timer()")
                          .replace(/\bClock,/, "Timer,")
                          .replace("new Clock()", "new Timer()")
                          .replaceAll("clock.getDelta()", "clock.update().getDelta()"),
                      };
                    });
                  },
                },
              ]
            : [],
          absWorkingDir: path.resolve("preview"),
          entryPoints: [path.join(cwd, js)],
          outfile: path.join(out, js),
          bundle: true,
          format: "esm",
          minify: true,
          nodePaths: [
            path.resolve("preview/node_modules"),
            path.resolve("preview/fixtures/node_modules"),
          ],
          alias: {
            "three-mesh-bvh/worker": path.resolve("preview/node_modules/bvh/src/workers/index.js"),
            "three-mesh-bvh/webgpu": path.resolve("preview/node_modules/bvh/src/webgpu/index.js"),
            "three-mesh-bvh": path.resolve("preview/node_modules/bvh/src/index.js"),
            ...(n === "three-gpu-pathtracer"
              ? {
                  "three-gpu-pathtracer/webgpu": cwd + "/src/webgpu/index.js",
                  "three-gpu-pathtracer": cwd + "/src/index.js",
                }
              : {}),
          },
          logLevel: "silent",
        });
      } else if (n === "swup") {
        write("dist/Swup.umd.js", fs.readFileSync("preview/node_modules/swup/dist/Swup.umd.js"));
        fs.cpSync(cwd + "/tests/fixtures", out, { recursive: true });
        break;
      } else if (n === "butterchurn") {
        let src = fs.readFileSync(path.join(cwd, p), "utf8");
        for (const [url, file] of [
          [
            "https://unpkg.com/butterchurn@3.0.0-beta.5/dist/butterchurn.js",
            "butterchurn/dist/butterchurn.js",
          ],
          ...["base", "extra"].map((k) => [
            "https://unpkg.com/butterchurn-presets@3.0.0-beta.4/dist/" + k + ".min.js",
            "butterchurn-presets/dist/" + k + ".min.js",
          ]),
        ]) {
          write(file, fs.readFileSync("preview/node_modules/" + file));
          src = src.replace(url, "/" + file);
        }
        write(p, src);
      } else continue;
      successes++;
    } catch (e) {
      if (++failures <= 2) console.log(n, p, e.errors?.[0]?.text || e.message.slice(0, 140));
    }
  }
  if (n.startsWith("three-"))
    for (const worker of ["generateMeshBVH.worker.js", "parallelMeshBVH.worker.js"])
      await build({
        entryPoints: ["preview/node_modules/bvh/src/workers/" + worker],
        outfile: out + "/example/" + worker,
        bundle: true,
        minify: true,
        format: "esm",
      });
  console.log(n, successes, failures);
}
