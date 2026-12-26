import { build } from "esbuild";
import fs from "node:fs";
const row = JSON.parse(fs.readFileSync("preview/catalog.json")).find((r) => r.name === "three.js");
const entries = {
  "three.module": "Three",
  "three.webgpu": "Three.WebGPU",
  "three.tsl": "Three.TSL",
  "three.core": "Three.Core",
};
await build({
  entryPoints: Object.fromEntries(
    Object.entries(entries).map(([k, v]) => [k, row.path + "/src/" + v + ".js"]),
  ),
  outdir: "preview/out/three.js/build",
  bundle: true,
  format: "esm",
  splitting: true,
  chunkNames: "shared/[hash]",
  legalComments: "inline",
  minifyWhitespace: true,
});
