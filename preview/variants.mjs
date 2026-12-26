import fs from "node:fs";
import path from "node:path";
import { build } from "esbuild";
import { threeCompat } from "./three-compat.mjs";
import { compile } from "sass";
const rows = JSON.parse(fs.readFileSync("preview/catalog.json"));
const failures = process.argv[2]
  ? JSON.parse(fs.readFileSync("preview/variant-build-errors.json"))
  : {};
for (const n of ["react-spring", "uikit", "deck.gl", "theatre"]) {
  if (process.argv[2] && !new RegExp(process.argv[2]).test(n)) continue;
  const r = rows.find((x) => x.name === n),
    out = path.resolve("preview/out", n);
  for (const p of r.pages) {
    if (
      p === "examples/card/index.html" ||
      p.startsWith("compat-tests/") ||
      p === "demo/index.html"
    )
      continue;
    const html = fs.readFileSync(path.join(r.path, p), "utf8");
    const script = html.match(/<script[^>]*src=["']((?:\.?\/)?[\w/-]+\.[tj]sx?)["'][^>]*>/);
    const inline = html.match(/<script type=["']module["']>([\s\S]*?)<\/script>/);
    if (!script && !inline) continue;
    const input = path.resolve(r.path, path.dirname(p), (script?.[1] || ".").replace(/^\//, ""));
    if (!input.startsWith(path.resolve(r.path) + "/") || !fs.existsSync(input)) continue;
    const dest = path.join(out, p);
    const output = path.join(path.dirname(dest), "entry.js");
    try {
      const alias = {
        react: path.resolve("preview/node_modules/react"),
        "react-dom": path.resolve("preview/node_modules/react-dom"),
      };
      if (n === "deck.gl")
        for (const k of ["core", "webgl", "engine", "shadertools", "gpgpu"]) {
          const home = path.resolve(
            fs.realpathSync("preview/node_modules/@deck.gl/core"),
            "../../@luma.gl",
            k,
          );
          const { exports } = JSON.parse(fs.readFileSync(home + "/package.json"));
          for (const [sub, item] of Object.entries(exports))
            if (item.import)
              alias["@luma.gl/" + k + sub.slice(1)] = path.resolve(home, item.import);
        }
      if (n === "uikit" || n === "react-spring") {
        alias["@react-three/fiber"] = path.resolve("preview/node_modules/@react-three/fiber");
        alias.three = path.resolve("preview/node_modules/three");
      }
      if (n === "react-spring")
        alias["@react-spring/web"] = path.resolve(
          "preview/fixtures/node_modules/springweb/dist/react-spring_web.modern.mjs",
        );
      for (const k of [
        "core",
        "layers",
        "react",
        "extensions",
        "geo-layers",
        "mesh-layers",
        "aggregation-layers",
        "maplibre",
      ])
        alias["@deck.gl/" + k] = path.resolve("preview/node_modules/@deck.gl/" + k + "");
      await build({
        ...(script
          ? { entryPoints: [input] }
          : { stdin: { contents: inline[1], resolveDir: input, loader: "tsx" } }),
        outfile: output,
        nodePaths: [
          path.resolve("preview/node_modules"),
          path.resolve("preview/fixtures/node_modules"),
        ],
        bundle: true,
        external: n === "react-spring" ? ["/r.png"] : [],
        plugins: [
          ...(["uikit", "react-spring"].includes(n) ? [threeCompat] : []),
          {
            name: "scss",
            setup(b) {
              b.onLoad({ filter: /\.scss$/ }, ({ path }) => ({
                contents: compile(path).css,
                loader: path.endsWith(".module.scss") ? "local-css" : "css",
              }));
            },
          },
        ],
        minify: true,
        format: "esm",
        jsx: "automatic",
        alias,
        loader: {
          ".ttf": "file",
          ".glb": "file",
          ".woff2": "dataurl",
          ".png": "dataurl",
          ".jpg": "dataurl",
          ".svg": "dataurl",
          ".glsl": "text",
          ".js": "jsx",
        },
        define: {
          "process.env.NODE_ENV": '"production"',
          "process.env": "{}",
          global: "globalThis",
          "import.meta.env.BASE_URL": JSON.stringify("/" + path.dirname(p) + "/"),
        },
        logLevel: "silent",
      });
      delete failures[n + "/" + p];
      const css = fs.existsSync(output.replace(".js", ".css"))
        ? '<link rel="stylesheet" href="./entry.css">'
        : "";
      fs.writeFileSync(
        dest,
        html
          .replace(
            (script || inline)[0] + (script ? "</script>" : ""),
            '<script type="module" src="./entry.js"></script>',
          )
          .replace("</head>", css + "</head>"),
      );
    } catch (e) {
      failures[n + "/" + p] = e.errors?.slice(0, 3).map((x) => x.text);
    }
  }
}
fs.writeFileSync("preview/variant-build-errors.json", JSON.stringify(failures, null, 2));
console.log(Object.keys(failures).length);
