import { threeCompat } from "./three-compat.mjs";
import fs from "node:fs";
import path from "node:path";
import { build } from "esbuild";
const catalog = JSON.parse(fs.readFileSync("preview/catalog.json"));
for (const r of catalog) {
  const n = r.name,
    root = path.resolve(r.path),
    out = path.resolve("preview/out", n);
  if (process.argv[2] && !new RegExp(process.argv[2]).test(n)) continue;
  function write(p, s) {
    const f = path.join(out, p);
    fs.mkdirSync(path.dirname(f), { recursive: true });
    fs.writeFileSync(f, s);
  }
  function read(p) {
    return fs.readFileSync(path.join(root, p), "utf8");
  }
  async function bundle(entry, target, alias = {}, code = null) {
    try {
      await build({
        ...(code
          ? { stdin: { contents: code, loader: "tsx", resolveDir: root } }
          : { entryPoints: [path.join(root, entry)] }),
        outfile: path.join(out, target),
        absWorkingDir: path.resolve("preview"),
        nodePaths: [path.resolve("preview/node_modules")],
        bundle: true,
        treeShaking: n.startsWith("d3") ? false : true,
        plugins:
          n === "crashcat"
            ? [
                {
                  name: "character-timer",
                  setup(b) {
                    b.onLoad(
                      { filter: /example-floating-character-controller\.ts$/ },
                      ({ path }) => ({
                        loader: "ts",
                        contents: fs
                          .readFileSync(path, "utf8")
                          .replace("new THREE.Clock()", "new THREE.Timer()")
                          .replace("clock.getDelta()", "clock.update().getDelta()")
                          .replace("clock.getElapsedTime()", "clock.getElapsed()"),
                      }),
                    );
                  },
                },
              ]
            : n === "threejs-nanites"
              ? [
                  {
                    name: "ez-tree",
                    setup(b) {
                      b.onLoad({ filter: /ez-tree\/src\/lib\/textures.js$/ }, () => ({
                        contents: "export const getBarkTexture=()=>null,getLeafTexture=()=>null",
                      }));
                    },
                  },
                ]
              : ["react-three-fiber", "react-three-rapier"].includes(n)
                ? [threeCompat]
                : [],
        format: "esm",
        jsx: "automatic",
        alias,
        loader: { ".wgsl": "text", ".glsl": "text" },
        define: { "process.env.NODE_ENV": '"production"', "import.meta.env.DEV": "false" },
        logLevel: "silent",
      });
      return true;
    } catch (e) {
      console.log(
        n,
        entry,
        e.errors?.slice(0, 2).map((x) => x.text),
      );
      return false;
    }
  }
  async function sample(code, body = "", alias = {}) {
    if (await bundle("", "run.js", alias, code))
      write(
        "preview.html",
        "<!doctype html><html><head><style>body,html,#root{width:100%;height:100%;margin:0}body{display:grid;place-items:center;overflow:hidden}canvas{display:block}</style></head><body>" +
          body +
          '<script type=module src="run.js"></script></body></html>',
      );
  }
  switch (n) {
    case "pixijs":
      for (const f of ["base", "bunny-mark"]) {
        const p = ".stackblitz/" + f + "/";
        if (
          await bundle(p + "src/index.js", f + ".js", {
            "pixi.js": path.resolve("preview/node_modules/pixi.js/lib/index.mjs"),
          })
        )
          write(
            f === "base" ? "preview.html" : "bunny-mark.html",
            read(p + "index.html")
              .replace("/src/index.js", "/" + f + ".js")
              .replace(/<link.*vite.svg.*>/, ""),
          );
      }
      break;
    case "Blotter":
      write(
        "preview.html",
        `<!doctype html><style>body{margin:0;display:grid;place-items:center;height:100vh;background:#121220}</style><script src="build/blotter.min.js"></script><script src="build/materials/liquidDistortMaterial.js"></script><body><script>const t=new Blotter.Text('Blotter',{family:'serif',size:Math.min(innerWidth/5,180),weight:700,fill:'#ffd761',padding:48}),m=new Blotter.LiquidDistortMaterial();m.uniforms.uSpeed.value=.35;m.uniforms.uVolatility.value=.08;new Blotter(m,{texts:t}).forText(t).appendTo(document.body);onpointermove=e=>m.uniforms.uVolatility.value=.2*e.clientX/innerWidth</script>`,
      );
      break;
    case "react-three-rapier": {
      const cluster = read("demo/src/examples/cluster/ClusterExample.tsx")
        .replace(/import .*from "\.\.\/\.\.\/.*";/g, "")
        .replace("useResetOrbitControls();", "")
        .replace("Cluster: Demo", "Cluster");
      await sample(
        cluster +
          `
import {Canvas} from '@react-three/fiber';import {OrbitControls} from '@react-three/drei';import {Physics} from '@react-three/rapier';import {createRoot} from 'react-dom/client';createRoot(document.querySelector('#root')).render(<Canvas camera={{position:[0,0,20]}}><ambientLight intensity={1.8}/><directionalLight position={[5,5,5]} intensity={4}/><Physics gravity={[0,0,0]}><Cluster/></Physics><OrbitControls/></Canvas>)`,
        '<div id="root" style="background:#172034"></div>',
        {
          "@react-three/rapier": path.resolve(
            "preview/node_modules/@react-three/rapier/dist/react-three-rapier.esm.js",
          ),
        },
      );
      break;
    }
    case "Chart.js": {
      const utils = read("docs/scripts/utils.js")
        .split("// Adapted")[1]
        .split("const NAMED_COLORS")[0];
      const example = read("docs/samples/bar/border-radius.md")
        .split("chart-editor")[1]
        .split("module.exports")[0];
      write(
        "preview.html",
        '<!doctype html><style>body{max-width:960px;margin:8vh auto;text-align:center}button{padding:10px}</style><div><canvas></canvas></div><button>Randomize</button><script src="chart.js"></script><script>const Utils=(()=>{const valueOrDefault=(v,d)=>v===undefined?d:v,colorLib=v=>({alpha:a=>({rgbString:()=>v.replace("rgb(","rgba(").replace(")",","+a+")")})}); // ' +
          utils.replaceAll("export ", "") +
          "\nreturn {months,numbers,rand,CHART_COLORS,transparentize}})();" +
          example +
          ';const chart=new Chart(document.querySelector("canvas"),config);document.querySelector("button").onclick=()=>actions[0].handler(chart)</script>',
      );
      write("chart.js", fs.readFileSync("preview/node_modules/chart.js/dist/chart.umd.js"));
      break;
    }
    case "d3":
    case "d3-transition":
    case "d3-ease":
    case "d3-geo": {
      const docs = path.resolve(catalog.find((x) => x.name === "d3").path, "docs/components");
      const demo = fs
        .readFileSync(docs + "/ExampleAnimatedQuadtree.vue", "utf8")
        .split("<script>")[1]
        .split("export default")[0];
      const code = {
        d3:
          "import quadtree_visitParent from '" +
          docs +
          "/quadtreeVisitParent.js';" +
          demo +
          "const random=d3.randomNormal.source(d3.randomLcg(42))(); render(document.querySelector('svg'),{points:Array.from({length:1000},()=>[random(),random()])})",
        "d3-transition": `const g=d3.select('svg').selectAll('circle').data(d3.range(72)).join('circle').attr('r',9).attr('fill',i=>d3.interpolateRainbow(i/72));function play(){g.transition().delay(i=>i*12).duration(900).attr('cx',i=>350+255*Math.cos(i*.08726)).attr('cy',i=>350+255*Math.sin(i*.08726)).transition().duration(900).attr('cx',i=>40+8.6*i).attr('cy',i=>350+155*Math.sin(i*.27)).end().then(play)}play()`,
        "d3-geo": `const globe=d3.geoOrthographic().translate([350,350]).scale(290),path=d3.geoPath(globe),grid=d3.geoGraticule10(),p=d3.select('svg').append('path').attr('stroke','#67e5ed').attr('fill','none');d3.timer(t=>{globe.rotate([t/65,-25,10]);p.attr('d',path(grid))})`,
        "d3-ease": `const g=d3.select('svg').selectAll('g').data(['easeLinear','easeQuad','easeCubic','easeSin','easeBack','easeBounce','easeElastic']).join('g').attr('transform',(_,i)=>'translate(0,'+(90+i*85)+')');g.append('text').text(d=>d).attr('fill','white').attr('font-size',20);const c=g.append('circle').attr('r',16).attr('fill',(_,i)=>d3.interpolateRainbow(i/7));d3.timer(t=>c.attr('cx',k=>220+340*d3[k](Math.abs(t%4000-2000)/2000)))`,
      };
      write("d3.js", fs.readFileSync("preview/node_modules/d3/dist/d3.js"));
      await sample(
        "const d3=window.d3;" + code[n],
        '<script src="d3.js"></script><svg style="height:96vmin;color:white;background:#151924;width:96vmin" viewBox="0 0 700 700"></svg>',
        { d3: path.resolve("preview/node_modules/d3/dist/d3.js") },
      );
      break;
    }

    case "threejs-nanites":
      for (const f of [
        "src/main.ts",
        "examples/gltf.ts",
        ...fs.globSync("src/**/*-worker.ts", { cwd: root }),
      ])
        await bundle(f, f.endsWith("-worker.ts") ? "src/" + path.basename(f) : f, {
          "@dgreenheck/ez-tree": path.resolve(
            "preview/node_modules/@dgreenheck/ez-tree/src/lib/index.js",
          ),
          three: "three186",
        });
      break;
    case "simplex-noise.js":
      write(
        "test/visual.html",
        read("test/visual.html").replace('src="visual.ts" />', 'src="visual.ts"></script>'),
      );
      await bundle("test/visual.ts", "test/visual.ts");
      break;
    case "crashcat": {
      const math = path.resolve(catalog.find((x) => x.name === "math").path, "src");
      for (const f of fs.globSync("examples/src/example-*.ts", { cwd: root })) {
        if (process.argv[3] && !new RegExp(process.argv[3]).test(f)) continue;
        if (!(await bundle(f, f, { math, crashcat: path.join(root, "src/index.ts") }))) break;
      }
      break;
    }
    case "anime":
      write(
        "examples/canvas-2d/assets/css/styles.css",
        "@import '/examples/assets/css/styles.css';",
      );
      write(
        "examples/text/scramble-tl/index.js",
        read("examples/text/scramble-tl/index.js").replace(/import .*showGUI.*|showGUI\(\);/g, ""),
      );
      write("node_modules/tweaks/gui/index.js", "export * from '../gui.js'");
      break;
    case "transition.css":
      write(
        "preview.html",
        `<!doctype html><link rel="stylesheet" href="transition.min.css"><style>body{margin:0;background:black}main{display:grid;place-items:center;height:100vh;color:white;font:6vw system-ui;cursor:pointer}</style><main></main><script>let i=0;function next(){const el=document.createElement('main'),mode=['in:circle:center','in:wipe:right','in:square:bottom-left','in:circle:top-left'][i++%4];el.setAttribute('transition-style',mode);el.style.background='hsl('+i*73+' 64% 42%)';el.textContent=mode;el.onclick=next;document.querySelector('main').replaceWith(el)}next()</script>`,
      );
      break;

    case "rough":
      await bundle("src/rough.ts", "bin/rough.js");
      break;
    case "sda-utilities":
      await bundle("src/index.js", "demo/sda-utilities.js");
      break;
    case "lamina": {
      const p = "examples/complex-materials/src/index.jsx";
      write(
        p,
        fs
          .readFileSync(path.join(out, p), "utf8")
          .replace(
            /(\w+)\.current\.__r3f\.children/g,
            "$1.current.__r3f.objects.map(object=>({object}))",
          ),
      );
      break;
    }
    case "soundcloud-visualizer": {
      const s = read("js/app.js");
      write(
        "preview.html",
        '<!doctype html><style>body{margin:0;overflow:hidden;background:black}</style><div id="visualizer"></div><script>' +
          s.slice(
            s.indexOf("var Visualizer ="),
            s.indexOf("\n};", s.indexOf("var Visualizer =")) + 3,
          ) +
          ';const data={volume:0,streamData:new Uint8Array(128)};new Visualizer().init({containerId:"visualizer",audioSource:data});onpointermove=e=>{data.volume=12000*(1-e.clientY/innerHeight);data.streamData.fill(e.clientX/innerWidth*255)}</script>',
      );
      break;
    }
    case "react-three-fiber":
    case "react-spring":
      await sample(
        "import App from './" +
          (n === "react-spring"
            ? "demo/src/sandboxes/flip-card/src/App.tsx"
            : "example/src/demos/ClickAndHover.tsx") +
          "';import {createRoot} from 'react-dom/client';createRoot(document.querySelector('#root')).render(<App/>)",
        '<div id="root"></div>',
      );
      break;
    case "auto-animate":
      await bundle("src/index.ts", "docs/src/examples/disable/js/autoAnimate.js");
      write(
        "docs/src/examples/disable/disable.html",
        "<meta charset=utf-8><style>" +
          read("docs/src/examples/disable/ActualDisable.vue")
            .split(/<style[^>]*>/)
            .at(-1)
            .split("</style>")[0] +
          "</style>" +
          read("docs/src/examples/disable/disable.html"),
      );
      break;
    case "konva":
      await bundle("src/index.ts", "src/index.ts");
      break;
    case "three-mesh-bvh":
      await bundle("example/raycast.js", "example/raycast.js", {
        "three-mesh-bvh": path.resolve("preview/node_modules/bvh/build/index.module.js"),
      });
      break;
    case "webgpu-samples":
      await bundle("sample/worker/worker.ts", "sample/worker/worker.js");
      if (process.env.QUICK) break;
      for (const p of r.pages.filter((x) => x.startsWith("sample/"))) {
        const f = p.replace("index.html", "main.ts");
        if (fs.existsSync(path.join(root, f))) await bundle(f, f.replace(".ts", ".js"));
      }
      break;
    case "regl":
      await sample("import './example/batch.js'");
      break;
    case "planck.js":
      await sample(read("example/Boxes.ts"), "", {
        "planck/with-testbed": path.resolve(
          "preview/node_modules/planck/dist/planck-with-testbed.mjs",
        ),
      });
      break;
    case "vega":
      await sample(
        "import * as v from 'vega';import spec from './docs/examples/clock.vg.json';new v.View(v.parse(spec)).renderer('svg').initialize('#root').run()",
        '<div id="root" style="display:grid;place-items:center"></div>',
        { vega: path.resolve("preview/node_modules/vega/build/vega.module.js") },
      );
      break;
    case "rive-wasm":
      await sample(
        "import {Rive,RuntimeLoader} from '@rive-app/canvas';RuntimeLoader.setWasmUrl('/runtime/rive.wasm');new Rive({canvas:document.querySelector('canvas'),src:'/wasm/examples/parcel_example/truck.riv',autoplay:true})",
        '<canvas width=800 height=600 style="max-width:100%"></canvas>',
      );
      break;
    case "rive-react":
      await sample(
        "import Rive from '@rive-app/react-canvas';import {createRoot} from 'react-dom/client';createRoot(document.querySelector('#root')).render(<Rive src='/examples/public/tiger.riv'/>)",
        '<div id="root"></div>',
      );
      break;
    case "dotlottie-web":
      await sample(
        "import {DotLottie} from '@lottiefiles/dotlottie-web';DotLottie.setWasmUrl('/runtime/dotlottie-player.wasm');new DotLottie({canvas:document.querySelector('canvas'),src:'/fixtures/hamster.lottie',autoplay:true,loop:true})",
        '<canvas width=600 height=600 style="max-width:100%"></canvas>',
      );
      break;
    case "r3f-spline":
      await build({
        entryPoints: [path.join(root, "example/main.tsx")],
        outfile: path.join(out, "example/main.tsx"),
        nodePaths: [path.resolve("preview/spline/node_modules")],
        bundle: true,
        format: "esm",
        jsx: "automatic",
        define: { "process.env.NODE_ENV": '"production"' },
      });
      break;
    case "react-spline":
      await bundle("example/main.tsx", "example/main.tsx", {
        animejs: "anime3",
        three: "three164",
        "three/examples/jsm/loaders/HDRLoader.js": path.resolve("preview/hdr.js"),
      });
      break;
  }
}
