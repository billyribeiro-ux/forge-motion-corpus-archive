import { threeCompat } from "./three-compat.mjs";
import { build } from "esbuild";
import fs from "node:fs";
import path from "node:path";
const catalog = JSON.parse(fs.readFileSync("preview/catalog.json"));
const jobs = {
  "folio-2019": ["src/index.js", "three164"],
  poseidon: ["src/main.js", "three184"],
  "three-stylized-water": ["src/main.ts", "three185"],
  "threejs-conference": ["src/main.js", "three185"],
  DistortedPixels: ["js/app.js", "three136"],
  videoTransitions: ["js/app.js"],
  "WebGL-Scroll-Sync": ["src/js/main.js", "three161"],
  DistortedLinkEffects: ["src/js/index.js"],
  DistortedMenuLinkEffects: ["src/js/index.js"],
  "scroll-timeline": ["src/index.js", null, "dist/scroll-timeline.js"],
  uikit: ["examples/card/src/index.tsx"],
  lamina: [
    "examples/complex-materials/src/index.tsx",
    null,
    "examples/complex-materials/src/index.jsx",
  ],
  "webgl-outlines": ["threejs/src/index.js", "three143"],
  "canvas-sketch": ["examples/animated-grid.js", null, "run.js"],
  "canvas-sketch-util": ["examples/animated-grid.js", null, "run.js"],
  plot: ["test/plots/function-contour.ts", null, "run.js"],
};
const snippets = {
  hamo: "import React from 'react';import {createRoot} from 'react-dom/client';import App from './playground/react/app.tsx';import './playground/react/style.css';document.body.replaceChildren();createRoot(document.body).render(React.createElement(App))",
  tempus: "import Tempus from 'tempus';Tempus.add(({time})=>draw(time))",
  popmotion:
    "import {animate} from 'popmotion';animate({from:0,to:6283,duration:5000,repeat:Infinity,onUpdate:draw})",
  motion:
    "import {animate} from 'motion';animate(0,6283,{duration:5,repeat:Infinity,onUpdate:draw})",
  "d3-force":
    "import * as d from 'd3';let nodes=Array.from({length:170},()=>({}));let s=d.forceSimulation(nodes).force('charge',d.forceManyBody().strength(-24)).force('x',d.forceX()).force('y',d.forceY()).force('collision',d.forceCollide(9)).on('tick',()=>paint(nodes));onpointermove=e=>s.force('x').x(e.clientX-innerWidth/2)&&s.alpha(.6).restart()",
  "three-stdlib":
    "import * as T from 'three';import {OrbitControls} from 'three-stdlib';const r=new T.WebGLRenderer({canvas:c,antialias:true}),cam=new T.PerspectiveCamera(45,innerWidth/innerHeight,.1,100),scene=new T.Scene();cam.position.z=7;const controls=new OrbitControls(cam,c);controls.autoRotate=true;scene.add(new T.Mesh(new T.TorusKnotGeometry(1.3,.45,256,32),new T.MeshNormalMaterial()));r.setAnimationLoop(()=>{controls.update();r.render(scene,cam)})",
  "webgl-noise":
    "import noise from './src/noise2D.glsl';import * as T from 'three';let r=new T.WebGLRenderer({canvas:c}),s=new T.Scene(),cam=new T.Camera(),time={value:0};s.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:{time},vertexShader:'void main(){gl_Position=vec4(position,1.);}',fragmentShader:noise+'\\nuniform float time;void main(){float n=snoise(gl_FragCoord.xy*.004+time*.22);gl_FragColor=vec4(.5+.5*sin(12.*n+vec3(0.,2.,4.)),1.);}'})));r.setAnimationLoop(t=>{time.value=t/1000;r.render(s,cam)})",
};
const helper = `const c=document.querySelector('canvas');c.width=innerWidth;c.height=innerHeight;
function paint(nodes){let g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);nodes.forEach(({x,y},i)=>{g.fillStyle='hsl('+(160+i*.8)+' 87% 68%)';g.beginPath();g.arc(c.width/2+x,c.height/2+y,7,0,7);g.fill()})}
function draw(t){paint(Array.from({length:130},(_,i)=>({x:(i-65)*c.width/150,y:Math.sin(i*.1+t*.001)*Math.cos(i*.03-t*.002)*c.height*.34})))};`;
for (const row of catalog) {
  const n = row.name;
  if (process.argv[2] && !new RegExp(process.argv[2]).test(n)) continue;
  if (!jobs[n] && !snippets[n]) continue;
  const dir = path.resolve("preview/out", n),
    root = path.resolve(
      n === "canvas-sketch-util" ? catalog.find((x) => x.name === "canvas-sketch").path : row.path,
    );
  const [entry, three, target = entry] = jobs[n] || [null, null, "run.js"];
  const alias = three ? { three } : {};
  if (n === "canvas-sketch-util")
    alias["canvas-sketch-util/math"] = path.resolve(row.path, "math.js");
  if (n === "hamo") alias.hamo = path.resolve("preview/node_modules/hamo/dist/hamo.mjs");
  if (n === "plot")
    alias["@observablehq/plot"] = path.resolve(
      "preview/node_modules/@observablehq/plot/dist/plot.js",
    );
  if (n === "three-stdlib") alias[n] = path.resolve("preview/node_modules/three-stdlib/index.js");
  try {
    await build({
      ...(entry
        ? { entryPoints: [path.join(root, entry)] }
        : { stdin: { contents: helper + snippets[n], resolveDir: root } }),
      outfile: path.join(dir, target),
      bundle: true,
      alias,
      absWorkingDir: path.resolve("preview"),
      nodePaths: [path.resolve("preview/node_modules")],
      format: [
        "DistortedPixels",
        "videoTransitions",
        "DistortedLinkEffects",
        "DistortedMenuLinkEffects",
        "scroll-timeline",
      ].includes(n)
        ? "iife"
        : "esm",
      jsx: "automatic",
      define: {
        "process.env.NODE_ENV": '"production"',
        "import.meta.env.BASE_URL": '"/"',
        "import.meta.env.DEV": "false",
      },
      external: ["/fonts/*"],
      loader: {
        ".svg": "dataurl",
        ".glsl": "text",
        ".vert": "text",
        ".frag": "text",
        ".jpg": "dataurl",
        ".png": "dataurl",
        ".woff2": "dataurl",
      },
      logLevel: "silent",
      plugins: [
        ...(["uikit", "lamina"].includes(n) ? [threeCompat] : []),
        {
          name: "portfolio-gesture-audio",
          setup(b) {
            if (n !== "folio-2019") return;
            b.onLoad({ filter: /javascript\/World\/Sounds\.js$/ }, ({ path }) => {
              // Area.interact() plays uiArea in the Start gesture, before starting the world.
              const input = fs.readFileSync(path, "utf8");
              const setup = input.match(
                /this\.setSettings\(\)\s+this\.setMasterVolume\(\)\s+this\.setMute\(\)\s+this\.setEngine\(\)/,
              )?.[0];
              const entry = /play\(_name, _velocity\)\s*\{/;
              if (!setup || !entry.test(input)) throw Error("Unexpected portfolio sound setup");
              return {
                contents: input
                  .replace(setup, "")
                  .replace(entry, (head) => head + "\nif (!this.engine) {" + setup + "\n}"),
              };
            });
          },
        },
        {
          name: "ocean-compute-timestamps",
          setup(b) {
            if (n !== "poseidon") return;
            b.onLoad({ filter: /src\/main\.js$/ }, ({ path }) => ({
              // The ocean runs many compute passes for every render. Drain their
              // timestamp pool separately from the HUD's render-time query.
              contents: fs
                .readFileSync(path, "utf8")
                .replaceAll(
                  "renderer.render(scene, camera);",
                  "renderer.render(scene, camera);\nif (renderer.backend.trackTimestamp) void renderer.resolveTimestampsAsync('compute');",
                ),
            }));
          },
        },
        {
          name: "water-frame-timer",
          setup(b) {
            if (n !== "three-stylized-water") return;
            b.onLoad({ filter: /src\/main\.ts$/ }, ({ path }) => ({
              contents: fs
                .readFileSync(path, "utf8")
                .replace("new THREE.Clock()", "new THREE.Timer()")
                .replace(
                  "const dt = Math.min(clock.getDelta()",
                  "clock.update();\n    const dt = Math.min(clock.getDelta()",
                ),
              loader: "ts",
            }));
          },
        },
        {
          name: "video-transition-ease",
          setup(b) {
            if (n !== "videoTransitions") return;
            b.onLoad({ filter: /\/js\/app\.js$/ }, ({ path: file }) => {
              if (file !== path.join(root, entry)) return;
              // GSAP expects "ease". Leave the source checkout and its commented example alone.
              const contents = fs
                .readFileSync(file, "utf8")
                .replace(/^(\s*)easing:(?=\s*['"]power2\.in['"])/gm, "$1ease:");
              return { contents, loader: "js" };
            });
          },
        },
        {
          name: "glsl-partials",
          setup(b) {
            if (n !== "folio-2019") return;
            function expand(file) {
              return fs
                .readFileSync(file, "utf8")
                .replace(/^\s*#include\s+(\.[^\s]+\.glsl)/gm, (_, part) =>
                  expand(path.resolve(path.dirname(file), part)),
                );
            }
            b.onLoad({ filter: /\.glsl$/ }, ({ path }) => ({
              contents: expand(path),
              loader: "text",
            }));
          },
        },
        {
          name: "plots",
          setup(b) {
            b.onResolve({ filter: /^test\/plot$/ }, () => ({ path: "plot", namespace: "mock" }));
            b.onLoad({ filter: /.*/, namespace: "mock" }, () => ({
              contents: "export async function test(fn){document.body.append(await fn())}",
            }));
          },
        },
      ],
    });
    if (target === "run.js")
      fs.writeFileSync(
        dir + "/preview.html",
        "<!doctype html><head><meta charset=utf-8><style>body{margin:0;background:#10121b;color:white;display:grid;justify-items:center}svg{background:white;color:black}</style></head><body>" +
          (entry ? "" : "<canvas></canvas>") +
          '<script type=module src="run.js"></script>',
      );
  } catch (e) {
    console.log(n, (e.errors || [e]).map((e) => e.text || e.message).slice(0, 5));
  }
}
