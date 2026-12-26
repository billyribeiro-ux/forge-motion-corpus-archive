# FORGE MOTION CORPUS — PHASE 1 SOURCING & HARVEST REPORT

**Baseline Anchor:** November 29, 2026  
**Workspace Root:** `/Users/billyribeiro/forge-motion-corpus/`  
**Status:** COMPLETE — 136 / 136 Approved Repositories Cloned (0 Failures, 100% Post-Clone LICENSE Verified)

---

## 1. Executive Summary & Firewall Compliance

- **Isolation Firewall:** 100% of discovery, manifest generation, and cloning executed strictly inside `/Users/billyribeiro/forge-motion-corpus/`. Zero reads, writes, or modifications outside this root.
- **Strict SPDX License Firewall:** Every single candidate was verified via GitHub API (`license.spdx_id`) and, for `NOASSERTION` / monorepo cases, direct `LICENSE` file inspection prior to cloning.
  - **Allowed SPDX Set:** `MIT`, `Apache-2.0`, `BSD-2-Clause`, `BSD-3-Clause`, `ISC`, `MPL-2.0`, `CC0-1.0`, `Unlicense`, `0BSD`.
  - **Cloned SPDX Distribution (136 repos):** `MIT` (113), `Apache-2.0` (10), `BSD-3-Clause` (7), `ISC` (5), `CC0-1.0` (1).
  - **Post-Clone Disk Verification:** `136 / 136` cloned repositories contain at least one verified `LICENSE*` / `COPYING*` file on disk (`0` missing).
  - **Rejected Candidates:** `88` candidates logged with exact reasons in `manifests/SKIPPED_REJECTED_LOG.json`:
    - `LICENSE_MISSING_FILE`: 42
    - `QUALITY_FILTER`: 20
    - `LICENSE_COPYLEFT` (`GPL-3.0`, `AGPL-3.0`, `LGPL-2.1`): 8
    - `LICENSE_NOASSERTION_UNVERIFIED`: 7
    - `BUCKET_CAP`: 7
    - `LICENSE_CUSTOM_PROPRIETARY`: 2 (`greensock/GSAP`, `patriciogonzalezvivo/lygia`)
    - `LICENSE_NOT_IN_ALLOWLIST`: 2 (`pmndrs/postprocessing` [Zlib], `kripken/ammo.js` [Zlib])
- **Disk & Clone Hygiene:** All clones executed with `GIT_LFS_SKIP_SMUDGE=1 git clone --depth 1 --single-branch` (plus `--filter=blob:none --sparse` for 12 massive canonical monorepos >350 MB).
  - **Total Disk Footprint:** **3.835 GB** (`3,927.09 MB` across `57,843` non-`.git` files).
  - **Total Parallel Clone Wall Time:** `36.29s` (`10` workers, `0` failures).

---

## 2. Bucket-by-Bucket Harvest Ledger

| Bucket | Candidates Found | Approved | Cloned | Failed | Rej (License) | Rej (Size) | Rej (Quality) | Rej (Cap) | Disk (MB) | Files |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `00_studio_showcases` | 35 | 17 | 17 | 0 | 15 | 0 | 3 | 0 | 468.3 | 3,156 |
| `01_motion_engines` | 23 | 9 | 9 | 0 | 9 | 0 | 5 | 0 | 129.3 | 4,178 |
| `02_scroll_transitions` | 19 | 11 | 11 | 0 | 5 | 0 | 3 | 0 | 154.5 | 1,194 |
| `03_3d_webgl_webgpu` | 24 | 16 | 16 | 0 | 8 | 0 | 0 | 0 | 1,195.8 | 13,230 |
| `04_shaders_postfx` | 31 | 18 | 18 | 0 | 7 | 0 | 2 | 4 | 242.5 | 3,707 |
| `05_dataviz_maps` | 24 | 20 | 20 | 0 | 1 | 0 | 0 | 3 | 1,036.6 | 19,208 |
| `06_2d_canvas_creative` | 14 | 11 | 11 | 0 | 1 | 0 | 2 | 0 | 180.6 | 7,621 |
| `07_physics_math` | 13 | 11 | 11 | 0 | 1 | 0 | 1 | 0 | 115.4 | 2,395 |
| `08_vector_rive_svg_type` | 19 | 15 | 15 | 0 | 4 | 0 | 0 | 0 | 118.9 | 1,757 |
| `09_audio_reactive` | 22 | 8 | 8 | 0 | 10 | 0 | 4 | 0 | 285.2 | 1,397 |
| **TOTAL** | **224** | **136** | **136** | **0** | **61** | **0** | **20** | **7** | **3,927.1** | **57,843** |

---

## 3. Requested Library Coverage Matrix (100% Accounted For)

Every single requested library across buckets `00`–`09` is accounted for below. Where an upstream repository failed the strict SPDX license firewall, it was **hard-rejected** into `manifests/SKIPPED_REJECTED_LOG.json` and paired with permissive MIT/Apache-2.0/BSD/ISC replacements covering the same engineering techniques.

| Bucket | Requested Library / Category | Status | Cloned Repo(s) / Permissive Replacement | Verified SPDX |
| :--- | :--- | :--- | :--- | :--- |
| `00` | Codrops MIT demos | **CLONED** | `codrops/ScrollBasedLayoutAnimations`, `SlideshowAnimations`, `codrops-sketches`, `Scroll3DGrid`, `LineTextHoverAnimations`, `ScrollAnimationsGrid`, `KineticTypePageTransition`, `astro-shop-view-transitions`, `OnScrollTypographyAnimations`, `CircularTextEffect`, `GooeyTextHoverEffect`, `ScrollBlurTypography`, `DistortedLinkEffects`, `DistortedMenuLinkEffects` | MIT |
| `00` | Darkroom Engineering / Studio Freight | **CLONED** | `darkroomengineering/satus`, `hamo`, `aniso`, `spargo`, `lenis`, `tempus`, `elastica` | MIT |
| `00` | pmndrs showcases | **CLONED** | `pmndrs/react-three-fiber`, `pmndrs/drei`, `pmndrs/uikit`, `pmndrs/lamina`, `pmndrs/three-stdlib` | MIT |
| `00` | Awwwards/FWA creative-coding | **CLONED** | `brunosimon/folio-2019`, `lusionltd/WebGL-Scroll-Sync`, `akella/DistortedPixels`, `akella/videoTransitions` | MIT |
| `01` | GSAP (official repo) | **REJECTED (License)** | `greensock/GSAP` rejected (`Standard 'no charge' license`, custom commercial). **Permissive Coverage:** 10+ MIT Codrops GSAP ScrollTrigger/Flip/SplitText/Observer showcases + `motiondivision/motion`, `juliangarnier/anime`, `theatre-js/theatre` | MIT / Apache-2.0 |
| `01` | Motion (`motion` / `motion-dom`) | **CLONED (Sparse)** | `motiondivision/motion` (`packages/`) | MIT |
| `01` | Anime.js v4 | **CLONED** | `juliangarnier/anime` | MIT |
| `01` | Theatre.js | **CLONED** | `theatre-js/theatre` | Apache-2.0 |
| `01` | Popmotion | **CLONED** | `Popmotion/popmotion` (verified `packages/popmotion/LICENSE.md`) | MIT |
| `01` | Mo.js | **CLONED** | `mojs/mojs` | MIT |
| `01` | AutoAnimate | **CLONED** | `formkit/auto-animate` | MIT |
| `01` | Svelte 5 native motion | **CLONED (Sparse)** | `sveltejs/svelte` (`motion/`, `transition/`, `animate/`) | MIT |
| `02` | Lenis | **CLONED** | `darkroomengineering/lenis` | MIT |
| `02` | Tempus | **CLONED** | `darkroomengineering/tempus` | MIT |
| `02` | Locomotive Scroll v5 | **CLONED** | `locomotivemtl/locomotive-scroll` | MIT |
| `02` | Barba.js | **CLONED** | `barbajs/barba` | MIT |
| `02` | Swup | **CLONED** | `swup/swup` | MIT |
| `02` | Taxi.js | **CLONED** | `craftedbygc/taxi` | BSD-3-Clause |
| `02` | View Transitions & CSS Scroll-Driven | **CLONED** | `flackr/scroll-timeline`, `bramus/view-transitions-demos`, `bramus/sda-utilities`, `codrops/astro-shop-view-transitions`, `argyleink/transition.css` | Apache-2.0 / MIT |
| `03` | Three.js | **CLONED (Sparse)** | `mrdoob/three.js` (`src/`, `examples/`, `LICENSE`) | MIT |
| `03` | Threlte (Svelte 5 3D) | **CLONED (Sparse)** | `threlte/threlte` (`packages/`, `apps/docs/src/examples/`) + `flo-bit/room` | MIT |
| `03` | OGL (`oframe/ogl`) | **REJECTED (No LICENSE file)** | `oframe/ogl` rejected (no `LICENSE` file in repo tree; `package.json` only). **Permissive Coverage:** `regl-project/regl`, `greggman/twgl.js`, `martinlaxenaire/curtainsjs` | MIT |
| `03` | Babylon.js | **CLONED (Sparse)** | `BabylonJS/Babylon.js` (`core/src`, `materials/src`, `postProcesses/src`) | Apache-2.0 |
| `03` | PlayCanvas | **CLONED (Sparse)** | `playcanvas/engine` (`src/`, `examples/src/`) | MIT |
| `03` | Spline Runtime | **CLONED** | `splinetool/react-spline`, `splinetool/r3f-spline` | MIT |
| `03` | Curtains.js | **CLONED** | `martinlaxenaire/curtainsjs` | MIT |
| `03` | Regl | **CLONED** | `regl-project/regl` | MIT |
| `03` | TWGL.js | **CLONED** | `greggman/twgl.js` | MIT |
| `03` | Zdog (`metafizzy/zdog`) | **REJECTED (No LICENSE file)** | `metafizzy/zdog` rejected (no `LICENSE` file in repo tree; `package.json` only). **Permissive Coverage:** `jonobr1/two.js`, `rough-stuff/rough`, `mrdoob/three.js` | MIT |
| `03` | Shader Park | **CLONED** | `shader-park/shader-park-core` | MIT |
| `03` | WebGPU / TSL showcases | **CLONED** | `webgpu/webgpu-samples`, `owenyuwono/poseidon`, `ektogamat/threejs-conference`, `VictorZakharov/threejs-nanites`, `norio/three-stylized-water` | BSD-3-Clause / MIT |
| `04` | `pmndrs/postprocessing` | **REJECTED (License)** | `pmndrs/postprocessing` rejected (`Zlib` not in 9-SPDX allowlist). **Permissive Coverage:** `mrdoob/three.js` (`examples/jsm/postprocessing` & WebGPU TSL postFX), `pmndrs/three-stdlib`, `BabylonJS/Babylon.js` (`postProcesses/src`) | MIT / Apache-2.0 |
| `04` | `three-mesh-bvh` | **CLONED** | `gkjohnson/three-mesh-bvh` | MIT |
| `04` | `three-custom-shader-material` | **CLONED** | `FarazzShaikh/THREE-CustomShaderMaterial` | MIT |
| `04` | `troika` (`troika-three-text`) | **CLONED** | `protectwise/troika` | MIT |
| `04` | `LYGIA` | **REJECTED (License)** | `patriciogonzalezvivo/lygia` rejected (`Prosperity Public License 3.0.0`, non-commercial). **Permissive Coverage:** `ashima/webgl-noise`, `stackgl/glsl-easings`, `paper-design/shaders`, `pmndrs/lamina`, `takram-design-engineering/three-geospatial` | MIT / Apache-2.0 |
| `04` | `maath` | **CLONED** | `pmndrs/math` (canonical renamed repo for `pmndrs/maath`) | MIT |
| `04` | `camera-controls` | **CLONED** | `yomotsu/camera-controls` | MIT |
| `04` | `three-gpu-pathtracer` | **CLONED (Sparse)** | `gkjohnson/three-gpu-pathtracer` (`src/`, `example/`) | MIT |
| `04` | Fluid / GPGPU / GLSL / WGSL | **CLONED** | `PavelDoGreat/WebGL-Fluid-Simulation`, `paper-design/shaders`, `gre/gl-react`, `LerSent001/orb`, `patriciogonzalezvivo/glslCanvas`, `patriciogonzalezvivo/glslEditor` | MIT / Apache-2.0 |
| `05` | D3.js + force/geo/transition | **CLONED** | `d3/d3`, `d3/d3-force`, `d3/d3-geo`, `d3/d3-transition`, `vasturiano/3d-force-graph`, `vasturiano/globe.gl`, `vasturiano/force-graph` | ISC / MIT |
| `05` | LayerCake (Svelte) | **CLONED** | `mhkeller/layercake` | MIT |
| `05` | Deck.gl | **CLONED (Sparse)** | `visgl/deck.gl` (`modules/`, `examples/`) | MIT |
| `05` | Apache ECharts & echarts-gl | **CLONED** | `apache/echarts`, `ecomfe/echarts-gl` | Apache-2.0 / BSD-3-Clause |
| `05` | Observable Plot | **CLONED** | `observablehq/plot` | ISC |
| `05` | Sigma.js | **CLONED** | `jacomyal/sigma.js` | MIT |
| `05` | Cytoscape.js | **CLONED** | `cytoscape/cytoscape.js` | MIT |
| `05` | Chart.js | **CLONED** | `chartjs/Chart.js` | MIT |
| `05` | uPlot | **CLONED** | `leeoniya/uPlot` | MIT |
| `05` | MapLibre GL JS | **CLONED (Sparse)** | `maplibre/maplibre-gl-js` (`src/`, `test/examples/`) + `opengeos/GeoLibre`, `sakitam-fdd/wind-layer` | BSD-3-Clause / MIT |
| `06` | PixiJS v8 & filters | **CLONED** | `pixijs/pixijs`, `pixijs/filters` | MIT |
| `06` | p5.js (`processing/p5.js`) | **REJECTED (Copyleft)** | `processing/p5.js` rejected (`LGPL-2.1` copyleft). **Permissive Coverage:** `williamngan/pts` (Apache-2.0), `mattdesl/canvas-sketch` (MIT), `mattdesl/canvas-sketch-util` (MIT), `javierbyte/pintr` (BSD-3-Clause) | Apache-2.0 / MIT / BSD-3-Clause |
| `06` | Paper.js | **CLONED** | `paperjs/paper.js` | MIT |
| `06` | Two.js | **CLONED** | `jonobr1/two.js` | MIT |
| `06` | Konva.js | **CLONED** | `konvajs/konva` | MIT |
| `06` | Rough.js | **CLONED** | `rough-stuff/rough` | MIT |
| `06` | tsParticles | **CLONED (Sparse)** | `tsparticles/tsparticles` (`engine/src/`, `bundles/`, `plugins/`) | MIT |
| `07` | Rapier (`dimforge/rapier.js`) | **CLONED** | `dimforge/rapier.js` + `pmndrs/react-three-rapier` | Apache-2.0 / MIT |
| `07` | Matter.js | **CLONED** | `liabru/matter-js` | MIT |
| `07` | Cannon-es | **CLONED** | `pmndrs/cannon-es` | MIT |
| `07` | Planck.js | **CLONED** | `piqnt/planck.js` | MIT |
| `07` | `simplex-noise` | **CLONED** | `jwagner/simplex-noise.js` | MIT |
| `07` | Verlet / spring / physics | **CLONED** | `subprotocol/verlet-js`, `d3/d3-ease`, `isaac-mason/crashcat`, `myphysicslab/myphysicslab`, `darkroomengineering/elastica` | MIT / BSD-3-Clause / Apache-2.0 |
| `08` | Rive (`rive-wasm` & examples) | **CLONED** | `rive-app/rive-wasm`, `rive-app/rive-react`, `mjohnsullivan/rive-by-example` | MIT |
| `08` | dotLottie & lottie-web | **CLONED** | `LottieFiles/dotlottie-web`, `airbnb/lottie-web` (sparse) | MIT |
| `08` | Flubber | **CLONED** | `veltman/flubber` | MIT |
| `08` | Vivus | **CLONED** | `maxwellito/vivus` | MIT |
| `08` | SplitType (`lukePeavey/SplitType`) | **REJECTED (No LICENSE file)** | `lukePeavey/SplitType` rejected (no `LICENSE` file in repo tree; `package.json` only). **Permissive Coverage:** `codrops/OnScrollTypographyAnimations`, `codrops/ScrollBlurTypography`, `codrops/KineticTypePageTransition`, `opentypejs/opentype.js` | MIT |
| `08` | Blotter.js | **CLONED** | `bradley/Blotter` | MIT |
| `08` | Kinetic type & SVG filters | **CLONED** | `codrops/GooeyTextHoverEffect`, `codrops/CircularTextEffect`, `codrops/DistortedLinkEffects`, `codrops/DistortedMenuLinkEffects` | MIT |
| `09` | Tone.js | **CLONED** | `Tonejs/Tone.js` | MIT |
| `09` | Howler.js | **CLONED** | `goldfire/howler.js` | MIT |
| `09` | Web Audio FFT / WebGL visualizers | **CLONED** | `jberg/butterchurn`, `wayou/HTML5_Audio_Visualizer`, `mdn/voice-change-o-matic`, `unkleho/reactronica`, `michaelbromley/soundcloud-visualizer`, `rocksdanister/audio-visualizer-wallpaper` | MIT / CC0-1.0 |

---

## 4. Framework Origin Distribution (For Phase 2 Translation Routing)

- `vanilla_ts`: **105** repositories (direct TS/JS/Canvas/WebGL/SVG/Audio primitives)
- `glsl_wgsl`: **14** repositories (pure GLSL/WGSL/WebGPU shaders, fluid, pathtracing, SDFs)
- `react_r3f`: **13** repositories (technique-translation targets for Svelte 5 / Threlte)
- `svelte5`: **4** repositories (`threlte/threlte`, `sveltejs/svelte`, `mhkeller/layercake`, `flo-bit/room` — native Svelte 5 reference tier)

---

## 5. Sparse-Checkout Inventory (12 Massive Monorepos)

| Repository | Upstream API Size | Local Disk Footprint | Files Checked Out |
| :--- | ---: | ---: | ---: |
| `mrdoob/three.js` | 1,709 MB | 733.4 MB | 3,283 |
| `pmndrs/react-spring` | 670 MB | 52.7 MB | 576 |
| `BabylonJS/Babylon.js` | 1,500 MB | 43.1 MB | 3,561 |
| `playcanvas/engine` | 723 MB | 32.3 MB | 2,800 |
| `visgl/deck.gl` | 1,813 MB | 28.6 MB | 1,340 |
| `tsparticles/tsparticles` | 553 MB | 15.2 MB | 1,695 |
| `maplibre/maplibre-gl-js` | 1,092 MB | 12.8 MB | 854 |
| `threlte/threlte` | 642 MB | 11.9 MB | 1,479 |
| `motiondivision/motion` | 1,669 MB | 9.5 MB | 1,051 |
| `gkjohnson/three-gpu-pathtracer` | 957 MB | 9.0 MB | 173 |
| `airbnb/lottie-web` | 358 MB | 7.7 MB | 206 |
| `sveltejs/svelte` | ~180 MB | 3.6 MB | 51 |

---

## 6. Phase 2 Handoff — Ready for Hostile Forensic Audit

All artifacts are persisted and machine-readable inside `/Users/billyribeiro/forge-motion-corpus/`:
1. `manifests/DISCOVERY_MANIFEST.json` — 136 approved repos with exact SPDX, stars, `pushed_at`, framework origin, and sparse paths.
2. `manifests/SKIPPED_REJECTED_LOG.json` — 88 rejected candidates with exact category and forensic reason.
3. `manifests/DOWNLOAD_LEDGER.json` — 136 cloned repos with exact `commit_sha`, `disk_kb`, `file_count`, and verified `license_files_found` paths on disk.
4. `raw/00_studio_showcases/` through `raw/09_audio_reactive/` — 3.835 GB, 57,843 files ready for Phase 2 Hostile Forensic Audit, binary/asset stripping, deduplication, and Svelte 5 + WebGL/WebGPU distillation.
