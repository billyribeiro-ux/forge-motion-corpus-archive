# FORGE MOTION CORPUS — PHASE 2 HOSTILE FORENSIC AUDIT REPORT

**Baseline Anchor:** November 29, 2026  
**Auditor Posture:** Zero-Trust Hostile Security, Corpus & Creative-Systems Audit (L9+)  
**Target Root:** `/Users/billyribeiro/forge-motion-corpus/`  
**Isolation Check:** `/Users/billyribeiro/forge-v11-corpus/` and `/Users/billyribeiro/forge-27b-v1/` untouched.

---

## 1. Executive Summary & Hard Disk Numbers

| Metric | Before (Phase 1 `raw/`) | After (Phase 2 `curated/`) | Delta / Audit Verdict |
| :--- | ---: | ---: | :--- |
| **Repositories** | `136` | **`102`** (`58` GOLD + `44` EXTRACT_ONLY) | **`34` quarantined** (`1` AGPL license violation, `33` low-depth) |
| **Disk Footprint** | `3,763.84 MB` (`3.68 GiB`) | **`1,137.36 MB`** (`1.11 GiB`) | **`-69.8%`** (`-2,626.48 MB` bloat stripped) |
| **Files Retained** | `57,843` | **`53,093`** | Stripped `813` media/heavy binaries + `127` commercial/binary fonts |
| **Verified SPDX Set** | Claimed 136 permissive | **`102 / 102` verified on disk** | `MIT` (88), `Apache-2.0` (8), `BSD-3-Clause` (4), `ISC` (2) |
| **Zero-Trust Firewall Leaks** | — | **`0` leaks in `curated/`** | `.git=0`, `node_modules=0`, `fonts=0`, `.env=0`, `*.min.*=0`, `mapbox_tokens=0` |
| **SHA-256 Duplicate Pairs** | — | **`0` duplicate repos** | All 102 curated repos have distinct core source/shader hashes |
| **Forge 9B Defect Bank** | — | **`627` real-world defects** | Exact `file:line` evidence across 8 hostile audit classes |

---

## 2. Gate 1 — Critical Security, License & IP Firewall Catches

Phase 1's claim of *"100% Post-Clone LICENSE Verified"* **failed zero-trust on-disk verification** in three material ways:

1. **AGPL-3.0 Copyleft Contamination Caught & Quarantined (`01_motion_engines/theatre-js__theatre`):**
   - Phase 1 logged `theatre-js/theatre` as `Apache-2.0` from its root `package.json`.
   - On-disk inspection proved its root `LICENSE` embeds **AGPL-3.0**, and both `packages/studio/LICENSE` (`packages/studio/package.json`: `"license": "AGPL-3.0-only"`) and `packages/app/LICENSE` are **AGPL-3.0-only**. It also contained committed `.env` files (`examples/dom-cra/.env`, `examples/r3f-cra/.env`).
   - **Action:** Moved in full to `quarantine/license_violation/01_motion_engines__theatre-js__theatre` and recorded in `manifests/QUARANTINE_LEDGER.json`.

2. **Commercial Proprietary Foundry Fonts Stripped (`127` font binaries across `23` repos):**
   - Discovered commercial foundry font binaries bundled inside MIT repos, including **GT Walsheim** (`Popmotion__popmotion`), **Helvetica Now Display & PP Locomotive New** (`locomotivemtl__locomotive-scroll`), **Neue Montreal** (`craftedbygc__taxi`), **Non Natural Grotesk/Mono & Mondwest** (`darkroomengineering__aniso`), **Silka** (`formkit__auto-animate`), and **Arboria & Impact** (`LottieFiles__dotlottie-web`).
   - **Action:** Stripped **100% of binary font files** (`*.otf`, `*.ttf`, `*.woff`, `*.woff2`, `*.eot`) across all `curated/` repos (`0` remaining) and logged them in per-repo `STRIPPED_ASSETS_MANIFEST.json` files.

3. **Hardcoded Tokens, Vendored Minified GSAP & Restricted Icon Packs Sanitized:**
   - Redacted `21` hardcoded Mapbox `pk.eyJ...` public tokens in `curated/05_dataviz_maps/sakitam-fdd__wind-layer` -> `REDACTED_MAPBOX_TOKEN` (`0` remaining).
   - Stripped FatCow restricted icon pack (`src/images/` + `license-fatcow.txt`) from `curated/07_physics_math/myphysicslab__myphysicslab`.
   - Stripped all vendored minified GSAP/dist bundles (`*.min.js`, `dist/`) via Gate 2 hygiene (`0` remaining).

---

## 3. Bucket-by-Bucket Audit & Coverage Matrix (`00`–`09`)

| Bucket | Raw | `KEEP_GOLD` | `KEEP_EXTRACT_ONLY` | Quarantined (Lic) | Quarantined (Low Depth) | Curated Files | Curated Disk (MB) | Coverage Verdict |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| `00_studio_showcases` | 17 | 3 | 9 | 0 | 5 | 2,778 | 94.4 | STRONG |
| `01_motion_engines` | 9 | 3 | 3 | 1 | 2 | 2,725 | 13.3 | ADEQUATE |
| `02_scroll_transitions` | 11 | 2 | 5 | 0 | 4 | 869 | 7.4 | ADEQUATE |
| `03_3d_webgl_webgpu` | 16 | 12 | 1 | 0 | 3 | 12,732 | 313.1 | STRONG |
| `04_shaders_postfx` | 18 | 6 | 10 | 0 | 2 | 3,462 | 35.4 | STRONG |
| `05_dataviz_maps` | 20 | 14 | 3 | 0 | 3 | 18,460 | 468.4 | STRONG |
| `06_2d_canvas_creative` | 11 | 8 | 2 | 0 | 1 | 7,429 | 63.4 | STRONG |
| `07_physics_math` | 11 | 4 | 5 | 0 | 2 | 2,151 | 36.8 | STRONG |
| `08_vector_rive_svg_type` | 15 | 4 | 5 | 0 | 6 | 1,413 | 61.4 | STRONG |
| `09_audio_reactive` | 8 | 2 | 1 | 0 | 5 | 1,074 | 43.7 | **GAP — FOLLOW-UP PULL** |

### Score Distribution (All 135 License-Passing Repos)

| Score Band | Repo Count | Tier Routing |
| :--- | ---: | :--- |
| **90-100** | `17` | `KEEP_GOLD` (or `KEEP_EXTRACT_ONLY` if React/Vue) |
| **80-89** | `28` | `KEEP_GOLD` (or `KEEP_EXTRACT_ONLY` if React/Vue) |
| **70-79** | `27` | `KEEP_GOLD` (or `KEEP_EXTRACT_ONLY` if React/Vue) |
| **60-69** | `17` | `KEEP_EXTRACT_ONLY` |
| **50-59** | `13` | `KEEP_EXTRACT_ONLY` |
| **<50 (Quarantined)** | `33` | `quarantine/low_depth/` |

### Gate 4 — Framework & Contamination Firewall Distribution (`102` Curated Repos)

- **`NATIVE_SVELTE5`:** `4` repos (`threlte__threlte`, `mhkeller__layercake`, `flo-bit__room`, `sveltejs__svelte`) — primary native Svelte 5 runes tier (strip Tailwind in docs/examples to native modern CSS).
- **`FRAMEWORK_AGNOSTIC_TS_GLSL`:** `80` repos — pure TS/JS/GLSL/WGSL/CSS primitives ready to wrap in Svelte 5 `$effect`/`$state` runes.
- **`TRANSLATE_ONLY_REACT_OR_VUE`:** `18` repos — strictly gated as `KEEP_EXTRACT_ONLY` with directive: *"EXTRACT SHADERS/MATH/TIMING ONLY — MUST RE-AUTHOR IN SVELTE 5 RUNES + NATIVE MODERN CSS"*.

---

## 4. Top 25 `KEEP_GOLD` Repositories (Prime Forge 27B `v1.1` Source Material)

| # | Score | Bucket / Repository | SPDX | Framework Tag | Shader/Math | Scroll/Cam | DOM/Vec/Type | Hygiene | Orig | Curated MB |
| ---: | ---: | :--- | :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | **100** | `03_3d_webgl_webgpu/BabylonJS__Babylon.js` | Apache-2.0 | `FRAMEWORK_AGNOSTIC_TS_GLSL` | 20 | 20 | 20 | 20 | 20 | 24.3 |
| 2 | **100** | `03_3d_webgl_webgpu/playcanvas__engine` | MIT | `FRAMEWORK_AGNOSTIC_TS_GLSL` | 20 | 20 | 20 | 20 | 20 | 17.2 |
| 3 | **100** | `05_dataviz_maps/opengeos__GeoLibre` | MIT | `FRAMEWORK_AGNOSTIC_TS_GLSL` | 20 | 20 | 20 | 20 | 20 | 68.5 |
| 4 | **99** | `05_dataviz_maps/maplibre__maplibre-gl-js` | MIT | `FRAMEWORK_AGNOSTIC_TS_GLSL` | 20 | 20 | 20 | 19 | 20 | 6.8 |
| 5 | **98** | `04_shaders_postfx/pmndrs__three-stdlib` | MIT | `FRAMEWORK_AGNOSTIC_TS_GLSL` | 20 | 20 | 20 | 18 | 20 | 5.1 |
| 6 | **97** | `03_3d_webgl_webgpu/mrdoob__three.js` | MIT | `FRAMEWORK_AGNOSTIC_TS_GLSL` | 20 | 20 | 20 | 17 | 20 | 198.6 |
| 7 | **96** | `03_3d_webgl_webgpu/threlte__threlte` | MIT | `NATIVE_SVELTE5` | 20 | 20 | 20 | 16 | 20 | 3.0 |
| 8 | **95** | `05_dataviz_maps/visgl__deck.gl` | MIT | `FRAMEWORK_AGNOSTIC_TS_GLSL` | 20 | 20 | 20 | 15 | 20 | 8.5 |
| 9 | **93** | `03_3d_webgl_webgpu/VictorZakharov__threejs-nanites` | MIT | `FRAMEWORK_AGNOSTIC_TS_GLSL` | 18 | 17 | 20 | 18 | 20 | 29.4 |
| 10 | **93** | `07_physics_math/myphysicslab__myphysicslab` | Apache-2.0 | `FRAMEWORK_AGNOSTIC_TS_GLSL` | 16 | 20 | 20 | 17 | 20 | 9.8 |
| 11 | **92** | `04_shaders_postfx/protectwise__troika` | MIT | `FRAMEWORK_AGNOSTIC_TS_GLSL` | 20 | 14 | 20 | 18 | 20 | 4.4 |
| 12 | **92** | `05_dataviz_maps/ecomfe__echarts-gl` | BSD-3-Clause | `FRAMEWORK_AGNOSTIC_TS_GLSL` | 20 | 20 | 17 | 15 | 20 | 24.6 |
| 13 | **91** | `05_dataviz_maps/apache__echarts` | Apache-2.0 | `FRAMEWORK_AGNOSTIC_TS_GLSL` | 11 | 20 | 20 | 20 | 20 | 39.1 |
| 14 | **91** | `05_dataviz_maps/leeoniya__uPlot` | MIT | `FRAMEWORK_AGNOSTIC_TS_GLSL` | 20 | 14 | 20 | 17 | 20 | 17.0 |
| 15 | **91** | `06_2d_canvas_creative/pixijs__pixijs` | MIT | `FRAMEWORK_AGNOSTIC_TS_GLSL` | 20 | 12 | 20 | 19 | 20 | 32.5 |
| 16 | **89** | `04_shaders_postfx/takram-design-engineering__three-geospatial` | MIT | `FRAMEWORK_AGNOSTIC_TS_GLSL` | 20 | 17 | 16 | 16 | 20 | 1.8 |
| 17 | **89** | `05_dataviz_maps/cytoscape__cytoscape.js` | MIT | `FRAMEWORK_AGNOSTIC_TS_GLSL` | 18 | 20 | 20 | 11 | 20 | 87.3 |
| 18 | **88** | `03_3d_webgl_webgpu/martinlaxenaire__curtainsjs` | MIT | `FRAMEWORK_AGNOSTIC_TS_GLSL` | 14 | 18 | 17 | 19 | 20 | 4.7 |
| 19 | **88** | `03_3d_webgl_webgpu/webgpu__webgpu-samples` | BSD-3-Clause | `FRAMEWORK_AGNOSTIC_TS_GLSL` | 20 | 14 | 20 | 14 | 20 | 9.6 |
| 20 | **88** | `05_dataviz_maps/jacomyal__sigma.js` | MIT | `FRAMEWORK_AGNOSTIC_TS_GLSL` | 16 | 14 | 20 | 18 | 20 | 18.5 |
| 21 | **88** | `05_dataviz_maps/mhkeller__layercake` | MIT | `NATIVE_SVELTE5` | 14 | 14 | 20 | 20 | 20 | 6.1 |
| 22 | **88** | `05_dataviz_maps/sakitam-fdd__wind-layer` | MIT | `FRAMEWORK_AGNOSTIC_TS_GLSL` | 20 | 20 | 17 | 11 | 20 | 8.1 |
| 23 | **88** | `07_physics_math/isaac-mason__crashcat` | MIT | `FRAMEWORK_AGNOSTIC_TS_GLSL` | 16 | 17 | 20 | 15 | 20 | 17.7 |
| 24 | **87** | `04_shaders_postfx/gkjohnson__three-mesh-bvh` | MIT | `FRAMEWORK_AGNOSTIC_TS_GLSL` | 20 | 17 | 19 | 11 | 20 | 1.4 |
| 25 | **86** | `06_2d_canvas_creative/williamngan__pts` | Apache-2.0 | `FRAMEWORK_AGNOSTIC_TS_GLSL` | 14 | 15 | 20 | 17 | 20 | 12.8 |

---

## 5. Gate 5 — Forge 9B Hostile Motion-Audit Defect Taxonomy

Harvested **`627` verified real-world defects** with exact `file:line` evidence and Svelte 5 remediation patches in `manifests/FORGE_9B_MOTION_DEFECT_BANK.json`:

| Defect Class | Harvested Instances | Severity | Hostile Audit Criterion |
| :--- | ---: | :--- | :--- |
| `LEAKED_RAF_LOOP` | `195` | `HIGH` | `requestAnimationFrame()` invoked with zero `cancelAnimationFrame()` in module |
| `MISSING_GPU_DISPOSE` | `112` | `HIGH` | `WebGLRenderTarget`/`BufferGeometry`/`ShaderMaterial`/`WebGLRenderer` allocated with zero `.dispose()` |
| `MISSING_REDUCED_MOTION` | `109` | `MEDIUM` | Motion/WebGL repo has zero `prefers-reduced-motion` accessibility guards |
| `UNCLEANED_RESIZE_LISTENER` | `80` | `MEDIUM` | `addEventListener('resize')` registered with zero `removeEventListener('resize')` |
| `MISSING_CONTEXT_LOSS_HANDLER` | `78` | `MEDIUM` | WebGL renderer/context created with zero `webglcontextlost` listener |
| `UNCLAMPED_DPR` | `26` | `MEDIUM` | `devicePixelRatio` applied directly without `Math.min(dpr, 2)` clamping |
| `UNKILLED_SCROLLTRIGGER` | `17` | `HIGH` | `ScrollTrigger.create` / `scrollTrigger:` configured with zero `.kill()`/`.revert()`/`gsap.context()` |
| `SCROLL_LAYOUT_THRASH` | `10` | `HIGH` | `getBoundingClientRect()` executed inside scroll/RAF callback without ResizeObserver caching |

---

## 6. Forge 27B `v1.1` Distillation Lanes (`manifests/DUAL_MODEL_EXTRACTION_PLAN.json`)

| Lane ID | Curated Repos | Gold | Extract-Only | Target Svelte 5 Stack |
| :--- | ---: | ---: | ---: | :--- |
| `LANE_1_SVELTE5_THRELTE_NATIVE` | 4 | 3 | 1 | Svelte 5 Runes ($state/$derived/$effect) + Threlte 8 + LayerCake + Native Modern CSS |
| `LANE_2_DOM_TO_WEBGL_SYNC_SCROLL` | 7 | 1 | 6 | Svelte 5 Runes + Three.js/Curtains/Raw WebGL + Cached ResizeObserver Plane Sync + Lenis |
| `LANE_3_SCROLL_TRANSITIONS_CHOREOGRAPHY` | 18 | 8 | 10 | Svelte 5 Runes + Lenis + Tempus + GSAP ScrollTrigger/Flip/Motion + View Transitions + Native CSS |
| `LANE_4_HIGH_FPS_DATAVIZ_MAPS` | 16 | 13 | 3 | Svelte 5 Runes + D3/LayerCake/Deck.gl/MapLibre/uPlot/Sigma/ECharts Canvas/WebGL |
| `LANE_5_PHYSICS_SIMULATION_MATH` | 9 | 4 | 5 | Svelte 5 Runes + Rapier WASM / Crashcat / Matter.js / Cannon-es / Verlet |
| `LANE_6_GPU_SHADERS_FBO_PATHTRACING` | 26 | 15 | 11 | Svelte 5 Runes + Three.js WebGPU/TSL + GLSL/WGSL + CustomShaderMaterial + BVH/Pathtracer |
| `LANE_7_VECTOR_RIVE_LOTTIE_KINETIC_TYPE` | 19 | 12 | 7 | Svelte 5 Runes + Rive WASM / dotLottie / Flubber / OpenType / PixiJS v8 / Paper.js |
| `LANE_8_AUDIO_REACTIVE_DSP_SHADERS` | 3 | 2 | 1 | Svelte 5 Runes + Tone.js + Web Audio AnalyserNode FFT + GLSL Uniform Coupling |

---

## 7. Coverage Gaps & Targeted Follow-Up Pull Recommendations

1. **`09_audio_reactive` (CRITICAL GAP — only `3` curated repos surviving):** `Tonejs__Tone.js` (GOLD), `jberg__butterchurn` (EXTRACT_ONLY), and `rocksdanister__audio-visualizer-wallpaper` (GOLD). Four beginner audio demos were rightly quarantined (`low_depth`) and `goldfire__howler.js` scored `46`. **Recommendation:** Targeted pull of 3–5 MIT Web Audio + WebGL/GLSL FFT shader visualizers or AudioWorklet synth engines.

2. **`01_motion_engines` (TIMELINE EDITOR GAP — `Theatre.js` quarantined for AGPL-3.0):** With `theatre-js__theatre` quarantined, we have strong runtime motion engines (`motiondivision__motion`, `juliangarnier__anime`, `Popmotion__popmotion`, `sveltejs__svelte`, `formkit__auto-animate`), but no permissive keyframe/camera-cut studio timeline engine. **Recommendation:** Synthesize clean Svelte 5 + GSAP/Motion keyframe camera-rail timelines from `yomotsu__camera-controls` + `mrdoob__three.js` (`CatmullRomCurve3`) + `darkroomengineering__tempus`.

3. **`NATIVE_SVELTE5` Thinness (`4` native repos out of `102`):** `threlte__threlte`, `mhkeller__layercake`, `flo-bit__room`, and `sveltejs__svelte` are strong anchors, but 98 of 102 curated repos are TS/GLSL or React/Vue translation sources. **Recommendation:** Phase 3 distillation MUST enforce strict Svelte 5 runes (`$state`, `$derived`, `$effect`, `$props`) + native modern CSS re-authoring with automated AST/Svelte-autofixer verification so zero React/Tailwind/Svelte-4 tokens leak into Forge 27B `v1.1`.
