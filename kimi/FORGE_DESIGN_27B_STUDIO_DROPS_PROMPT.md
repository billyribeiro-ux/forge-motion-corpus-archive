# ROLE: GOOGLE PRINCIPAL CREATIVE TECHNOLOGIST, AWWWARDS SITE-OF-THE-YEAR TECHNICAL DIRECTOR & GRAPHICS SYSTEMS ARCHITECT (L9+/L10)
# MISSION: AUTHOR, LIVE-VERIFY & DROP 18 PRODUCTION-GRADE, JAW-DROPPING AWWWARDS SOTY MASTERPIECES INTO `/Users/billyribeiro/forge-design-27b/inbox_studio_drops/`
# BASELINE ANCHOR: NOVEMBER 29, 2026 | SOLE WRITE TARGET: `/Users/billyribeiro/forge-design-27b/inbox_studio_drops/`
# EXECUTION POSTURE: MAXIMUM CREATIVE & ENGINEERING DEPTH ("INSANITY × INSANITY"). ZERO TOY STUBS. ZERO AI SLOP. ZERO LEAKS. 100% COMPILING, CHROMIUM-VERIFIED, HARD-EVIDENCE ONLY.

---

## 0. MISSION OBJECTIVE, CREATIVE NORTH STAR & HARD ANTI-SLOP LAW

You are authoring the flagship training exemplars for **`Forge-Design-27B`** — a specialist 27B frontend, art-direction, scroll-cinema, shader, and interactive-motion model built to visually and technically embarrass every frontier cloud model on Earth.

**Your Creative Bar (Non-Negotiable):**
Every single drop MUST look, feel, scroll, and move like an **Awwwards Site of the Day / Site of the Year**, **FWA of the Day**, or **Codrops Site of the Month** crafted by **Obys Agency, LandoNorris.com, Lusion, Active Theory, Immersive Garden, Studio Freight / Darkroom, Locomotive, Basement Studio, Aristide Benoist, Zajno, Teenage Engineering, and Dieter Rams / Braun**.

**HARD ANTI-SLOP LAW (ANY VIOLATION = AUTOMATIC FAIL):**
- **ZERO** generic SaaS templates: NO centered `<h1>` + 2 pill buttons + 3 symmetric `rounded-2xl` feature cards!
- **ZERO** indigo/purple/violet gradient blobs, NO `Inter` / `Arial` / `Helvetica` / system-font fallbacks, NO `lucide-svelte` / `@lucide/svelte`, NO Tailwind CSS (`tailwindcss`, `@tailwind`, utility-class dumps), NO `opacity: 0 → 1` generic fade-ups, NO `hover:scale-105 transition-all`!
- **HARD REGEX BRAND/COPY BAN:** NEVER emit `Aether`, `Lumina`, `Nexus`, `Obsidian`, `Vanguard`, `Zenith`, `Elevate your workflow`, `Next-gen`, `Seamless`, `Lorem ipsum`, or generic startup filler. Every drop MUST inhabit a grounded, ultra-specific real-world cultural/industrial/scientific/editorial domain with authentic copy, real technical telemetry, real editorial dates/editions/coordinates, and bespoke inline geometric SVGs (`1.25px–1.75px` optical stroke).
- **HARD FROZEN-DOMAIN DISJOINTNESS:** NEVER reuse any frozen Arena evaluation domain (`Klangwerk`, `Verona Roastery`, `Biel Horology`, `Oaxaca Kiln`, `North Sea Buoy`, `Tallinn Energy`, `Vienna Film`, `Calibre 41`).
- **ZERO** toy 80-line stubs, empty `return () => {}` teardown functions, static pages masquerading as motion, strobing/flickering rectangles, external CDN fetches, or blank WebGL canvases.

---

## 1. EXACT PINNED RUNTIME & IMPORT LOCKLIST (`sandbox_v2/package.json`)

You may **ONLY** import from the exact installed packages below (zero invented packages, zero external CDN/font/tile URLs, zero `simplex-noise`, `maath`, `rapier3d`, `curtainsjs`, `theatre-js`, `lucide-svelte`, `vitest`, or `tailwindcss`):

- **Core & Framework:**
  `svelte@5.59.1` (`$state`, `$derived`, `$effect`, `$props`, `$bindable`, snippets, `{@attach}` — **ZERO** Svelte 4 `export let`, `$:`, `on:*`, `<slot>`), `@sveltejs/kit@^3.4.1`, `typescript@6.0.3` (`strict`, `verbatimModuleSyntax`, `noUncheckedIndexedAccess`, `erasableSyntaxOnly` — **ZERO** `any`, `as any`, `enum`, parameter properties, `@ts-ignore`, `oxlint-disable`), `vite@8.3.8`, `#lib/*` subpath imports (**NEVER** `$lib/*`).
- **Scroll, Choreography & Unified Frame Loop:**
  `gsap@3.15.1` (`gsap`, `gsap/ScrollTrigger`, `gsap/Flip`, `gsap/Observer`, `gsap/Draggable`, `gsap/SplitText`, `gsap/ScrambleTextPlugin`, `gsap/MorphSVGPlugin`, `gsap/DrawSVGPlugin`, `gsap/MotionPathPlugin`, `gsap/CustomEase`, `gsap/ScrollToPlugin`), `lenis@1.3.27`, `tempus@^1.0.0-dev.17`.
- **3D, WebGL2, Shaders & 2D GPU:**
  `ogl@1.0.11`, `three@0.180.0`, `@threlte/core@^8.0.0`, `postprocessing@^6.36.0`, `troika-three-text@^0.52.0`, `pixi.js@^8.8.0`.
  *(Author all Simplex, Perlin, Curl, Worley, FBM, and analytical SDF noise/math natively in GLSL or pure TypeScript — zero external noise packages!)*
- **Physics, Dataviz, Cartography, Living Vector & Audio:**
  `@dimforge/rapier2d-compat@^0.14.0`, `d3@^7.9.0`, `layercake@^9.0.0`, `lightweight-charts@^5.0.0`, `roughjs@^4.6.6`, `@deck.gl/core@^9.1.0`, `@deck.gl/layers@^9.1.0`, `maplibre-gl@^5.1.0` *(offline/procedural style & GeoJSON only — ZERO external map-tile network requests!)*, `tone@^15.0.4`, plus native Web Audio API (`AudioContext` + `AnalyserNode`).
- **EXACT 12 Local Editorial Fonts (MUST import & render at least 2 distinct families per drop; NEVER fall back to system fonts):**
  - *Variable Display / Sans / Serif / Mono:* `@fontsource-variable/archivo`, `@fontsource-variable/bricolage-grotesque`, `@fontsource-variable/fraunces`, `@fontsource-variable/jetbrains-mono`, `@fontsource-variable/newsreader`, `@fontsource-variable/plus-jakarta-sans`, `@fontsource-variable/rethink-sans`, `@fontsource-variable/space-grotesk`, `@fontsource-variable/syne`, `@fontsource-variable/unbounded`
  - *Static Editorial Serifs:* `@fontsource/cormorant-garamond`, `@fontsource/instrument-serif`
- **Styling (100% Native Modern CSS 2026 ONLY):**
  `@layer reset, tokens, layout, components, motion;`, perceptual `oklch()` + `color-mix()` + Relative Color Syntax, `@property` typed custom properties, `@container` size & style queries, `@starting-style` + `transition-behavior: allow-discrete`, CSS Subgrid, CSS Anchor Positioning, fluid `clamp()`, CSS Scroll-Driven Animations (`animation-timeline: scroll()` / `view()` inside `@supports`), native `<dialog>` & Popover API, `dvh`/`svh` mobile-safe viewports.
  **HARD SURFACE LAW:** ZERO Tailwind, ZERO CSS-in-JS, and ZERO `border-radius > 12px` or `backdrop-filter: blur()` on institutional/editorial/brutalist worlds (permitted ONLY on explicitly Organic Liquid-Glass or Tactile Hardware worlds).

---

## 2. THE AWWWARDS SOTY 10-PILLAR MOTION, SCROLL & CRAFT ARSENAL

To win an Awwwards SOTY on every build, EVERY drop MUST combine **multiple interlocking motion & spatial craft systems** — never a lone static canvas or isolated hover effect:

1. **Master Single-RAF Clock & Velocity Physics:**
   Drive `Lenis` smooth scroll + `GSAP` + `WebGL`/`Canvas2D`/`PixiJS` in lockstep on ONE unified ticker (`Tempus.add(...)` or `gsap.ticker.add(...)`, with `gsap.ticker.lagSmoothing(0)` when synced with Lenis) — **ZERO competing `requestAnimationFrame` loops**, clamped `dt = Math.min(rawDt, 0.05)`, and exponential critically-damped lerp (`1 - Math.exp(-lambda * dt)`).
2. **Multi-Act Scroll Cinema (The Whole Nine Yards):**
   Every scrollable piece MUST feel like an interactive film:
   - Pinned multi-act `ScrollTrigger` narratives (`pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true`)
   - Horizontal scroll cinema rails & depth-stacking archive cards
   - Scroll-velocity-coupled skew, stretch, parallax depth planes, and shader `uVelocity` distortion
   - Zoom-through portal/aperture mask reveals (`clip-path: inset(...)` / `polygon(...)` / `circle(...)`)
   - Chapter progress rails, live scroll-telemetry counters (`tabular-nums`), and `gsap/Observer` wheel/touch chapter paging
   - Progressive-enhancement Native CSS Scroll-Driven Animations (`animation-timeline: view()` / `scroll()` guarded with `@supports`)
3. **Kinetic & Spatial Typography:**
   - Masked line/word/character entrances (`SplitText` with `overflow: hidden` line masks — NEVER above-the-fold LCP trapped at `opacity: 0`!)
   - `ScrambleTextPlugin` live telemetry/index decoding on scroll waypoints & hover
   - Variable-font axis choreography (`font-variation-settings: "wght" ..., "opsz" ...`) driven by pointer proximity & scroll progress
   - `troika-three-text` crisp GPU MSDF 3D typographic slabs in volumetric space
   - Bold editorial scale contrast (`H1 / body >= 3.5×` on hero/editorial drops, `>= 1.8×` on T1 precision consoles), `text-wrap: balance`, `45–70ch` editorial measure
4. **GPU Shaders, FBOs, GPGPU Particles & DOM-to-WebGL Fusion:**
   - Analytical GLSL raymarched SDFs (smooth-min liquid chrome, refractive glass, Fresnel iridescence, chromatic dispersion, caustics)
   - Multi-pass dual-`RenderTarget` ping-pong FBO fluid/ink velocity advection
   - 50,000+ GPU particle curl-noise advection & multi-attractor shape morphing (`BufferGeometry` + `ShaderMaterial`)
   - `OGL` single-canvas DOM-to-WebGL `getBoundingClientRect()` image-plate tracking (real accessible HTML plates synced to WebGL planes with scroll-velocity wave + hover liquid lens / chromatic dissolve)
   - `Three.js` `CatmullRomCurve3` cinema camera rails + `postprocessing` selective bloom & film grain
   - `PixiJS v8` GPU-accelerated infinite spatial canvases & displacement filters; `Deck.gl` + `MapLibre` 3D arc/geospatial observatories
5. **Tactile Pointer, Drag, Layout Morphs & Rigid-Body Physics:**
   - Magnetic buttons, directional edge-entry fills, and custom velocity-stretching cursors (**strictly gated behind `@media (hover: hover) and (pointer: fine)`** so touch devices never get stuck hover states!)
   - `gsap/Flip` seamless shared-element gallery/drawer/grid layout morphs
   - `Draggable` throwable/snappable tracks & `@dimforge/rapier2d-compat` rigid-body colliding typography & architectural stamps
6. **Bespoke SVG Alchemy & Procedural Editorial Plates:**
   - Hand-authored inline geometric SVG marks/schematics (`MorphSVGPlugin`, `DrawSVGPlugin`, `MotionPathPlugin`)
   - SVG filter alchemy (`feTurbulence` + `feDisplacementMap` liquid curtains, `feColorMatrix` gooey metaballs)
   - `Rough.js` hand-inked architectural/risograph diagrams
   - Procedural high-DPI Canvas2D / SVG editorial photography/plates generated locally so EVERY visual asset renders crisply offline with zero broken URLs
7. **Procedural Web Audio Micro-Sound & FFT Audio-Reactivity:**
   - Tasteful Web Audio API / `Tone.js` tactile clicks & procedural harmonic synthesis gated by explicit user gesture + mute toggle, with a deterministic synthetic idle harmonic fallback so visuals animate smoothly (`delta_time > 0`) immediately before interaction.
8. **GPU-Composited 60/120fps Mechanical Sympathy:**
   - Animate **ONLY** `transform`, `opacity`, `clip-path`, CSS custom properties (`@property`), or GPU shader uniforms. **NEVER** animate `top`, `left`, `width`, `height`, `margin`, `padding`, or interleave DOM reads/writes in the same frame.
   - Clamp `Math.min(window.devicePixelRatio, 2)`, pause offscreen/hidden WebGL loops via `IntersectionObserver` + `document.visibilitychange`, and handle `webglcontextlost` / `webglcontextrestored`.
9. **100% First-Class `prefers-reduced-motion: reduce` & Keyboard/Screen-Reader A11y:**
   - Honor `prefers-reduced-motion: reduce` in BOTH CSS and JS (`gsap.matchMedia()`). Hero, headlines, and all content MUST render immediately at `opacity: 1` (never stuck invisible!), Lenis bypassed to native scroll, and shaders/canvases rendered at a crisp calm static frame.
   - Full keyboard navigation, visible `:focus-visible` rings, semantic landmarks (`<header>`, `<main>`, `<section>`, `<nav>`), and accessible `role="img"` / `aria-label` on visual canvases.
10. **Strict Architectural Depth Per Drop (NO Single-File Toy Scripts):**
    Each drop MUST be cleanly modularized inside its folder (`App.svelte` + local `./shaders/*.glsl` or `./lib/*.ts` + `./styles/*.css` as warranted) with **real editorial depth, interactive controls, multi-section scroll pacing, and rich state** (`>= 260–650+` lines of cohesive, hand-crafted TypeScript/Svelte/GLSL/CSS per drop).

---

## 3. MANDATORY 18-DROP MATRIX (9 LIGHT / 9 DARK — ZERO VISUAL DUPLICATES)

Author **18 numbered folders** inside `/Users/billyribeiro/forge-design-27b/inbox_studio_drops/` (`01_<slug>` .. `18_<slug>`). Every drop MUST have:
- A **unique grounded real-world domain** (zero overlap with frozen Arena domains or with any other drop)
- A **unique OKLCH surface/ink/accent palette** (9 genuine Light / Paper / Stone / Swiss / Print worlds + 9 genuine Dark / Carbon / Optical / Cinema worlds)
- A **unique 2–3 font pairing** from the 12 pinned `@fontsource*` packages
- A **unique layout topology** (no repeated hero/grid silhouettes)

| # | Mode | Tier | Archetype, Scroll Choreography & Required Engineering Depth |
|---|---|---|---|
| **01** | DARK | T3 | **Obys / LandoNorris Pinned Multi-Act Kinetic Poster Cinema:** `gsap` + `ScrollTrigger` (`pin`, `scrub: 1`) + `Lenis` + `Tempus` + `SplitText` masked monumental hero (`>= 72px` `Unbounded`/`Syne`) + scroll-velocity skew/curtain split + `Flip` gallery morph + brutalist telemetry rail. |
| **02** | DARK | T3 | **Lusion-Grade Raymarched SDF Liquid-Chrome / Refractive Glass Sculpture:** `three@0.180.0` custom GLSL `ShaderMaterial` (analytical SDF smooth-min metaballs, Fresnel iridescence, chromatic dispersion, cursor-reactive gravity well) + scroll-linked camera/morph acts + asymmetric editorial overlay. |
| **03** | LIGHT | T2 | **DOM-to-WebGL Velocity-Wave Editorial Monograph (Warm Paper/Stone):** `ogl@1.0.11` + `lenis` + `tempus` — ONE shared WebGL canvas tracking real accessible HTML image plates (procedural Canvas2D editorial plates) via `getBoundingClientRect` with scroll-velocity wave + hover liquid-lens distortion + `Instrument Serif` / `Newsreader`. |
| **04** | DARK | T3 | **Multi-Pass FBO Ping-Pong Fluid / Ink Trail Distortion Hero:** `ogl` or `three` dual-`RenderTarget` ping-pong FBO advecting cursor velocity & curl-noise ink trails behind oversized Swiss kinetic typography + scroll-scrubbed ink-curtain chapter transitions + magnetic navigation. |
| **05** | LIGHT | T2 | **1968 Zurich Swiss Editorial Poster & Variable-Font Proximity Wave:** Pure Native Modern CSS (`@layer`, Subgrid, `clamp()`, CSS Scroll-Driven `animation-timeline: view()`) + `gsap` — massive `Fraunces`/`Archivo` variable-font weight/optical-size wave driven by pointer proximity & scroll progress, `1px` structural grid, asymmetric 40/60 sticky index. |
| **06** | DARK | T3 | **50,000-Particle Curl-Noise GPGPU Morphing Sculpture:** `three` `BufferGeometry` + custom vertex/fragment GLSL curl-noise advection morphing smoothly between 3 mathematical attractors (torus knot → Lorenz field → typographic grid) driven by `ScrollTrigger` scrub + click triggers, with `postprocessing` subtle bloom + film grain. |
| **07** | LIGHT | T2 | **Interactive Rapier 2D Physics Kinetic Typography Atelier:** `@dimforge/rapier2d-compat` rigid-body physics driving real DOM/Canvas typographic specimen blocks & architectural stamps you can drag, fling, and collide with damped restitution + scroll-triggered gravity shift + clean print monograph header. |
| **08** | DARK | T3 | **3D `CatmullRomCurve3` Cinema Camera Rail Through MSDF Typography:** `three` + `troika-three-text` crisp MSDF 3D typographic slabs suspended in volumetric fog, smooth damped `CatmullRomCurve3` camera flythrough coupled to `Lenis` + `ScrollTrigger` scrub + `ScrambleTextPlugin` HUD waypoint index. |
| **09** | LIGHT | T2 | **Living Generative D3 Topographical / Voronoi Editorial Data Sculpture:** `d3@7.9.0` + `layercake` + high-DPI `<canvas>`/SVG hybrid animated contour/Voronoi field reacting smoothly to pointer & scroll-linked temporal scrubbing, paired with `Cormorant Garamond` + `JetBrains Mono` print-journal layout. |
| **10** | DARK | T1 | **Institutional Precision Market / Telemetry Console:** `lightweight-charts@^5.0.0` + custom real-time streaming candle/depth micro-interactions, razor-sharp `0px–4px` radii, zero blur, `Space Grotesk` + `JetBrains Mono` `tabular-nums`, sub-16ms keyboard command palette (`<dialog>` + `@starting-style`), calm architectural discipline. |
| **11** | LIGHT | T2 | **Procedural SVG `feTurbulence`/`feDisplacementMap` Liquid Curtain & Split-Pane Lookbook:** Bespoke hand-crafted inline SVGs + `gsap` timeline & `ScrollTrigger` curtain reveals + `@media (hover: hover)` magnetic cursor + `@starting-style` native popover/drawer + `Bricolage Grotesque` + `Fraunces`. |
| **12** | DARK | T3 | **Native Web Audio API + `Tone.js` FFT Audio-Reactive Shader & Brutalist Instrument:** Zero-dependency `AudioContext` procedural synth (`OscillatorNode` + `BiquadFilter` + `AnalyserNode` FFT with synthetic idle harmonic fallback before user gesture so `delta_time > 0` immediately!) driving GLSL displacement + harmonic spectrogram + tactile hardware switches. |
| **13** | LIGHT | T2 | **Horizontal Pinned Scroll-Cinema & Depth-Stacking Archive Monograph:** `gsap` `ScrollTrigger` horizontal scroll track (`pin: true, scrub: 1`) + `Lenis` + stacked depth-scaling archive cards + CSS `animation-timeline: view()` plate reveals + variable-font chapter scrubber (`Newsreader` + `Space Grotesk`). |
| **14** | DARK | T3 | **Zoom-Through Spatial Aperture & Scroll-Scrubbed Procedural Frame Sequence:** Pinned `ScrollTrigger` `clip-path` zoom-through portal + 60fps high-DPI procedural `<canvas>` architectural frame-sequence scrubbed by scroll + `MotionPathPlugin` orbital telemetry + `DrawSVGPlugin` live vector schematics (`Unbounded` + `JetBrains Mono`). |
| **15** | LIGHT | T2 | **PixiJS v8 Infinite Pannable/Zoomable Spatial Archive & Velocity Image Trail:** `pixi.js@^8.8.0` WebGL2 2D GPU spatial moodboard with inertia drag/wheel zoom, cursor velocity displacement filter, and `gsap/Flip` high-res plate inspection overlay (`Bricolage Grotesque` + `Cormorant Garamond`). |
| **16** | DARK | T3 | **Deck.gl + MapLibre 3D Cartographic Telemetry & Animated Arc Observatory:** `@deck.gl/core` + `@deck.gl/layers` + `maplibre-gl` (100% offline procedural dark cartographic style & GeoJSON — ZERO external tile requests!) with animated 3D `ArcLayer` + `ScatterplotLayer` + scroll-coupled camera pitch/bearing choreography (`Space Grotesk` + `JetBrains Mono`). |
| **17** | LIGHT | T2 | **Risograph / Architectural Print Zine (`Rough.js` + `MorphSVG` + CSS Anchor/Popover):** `roughjs@^4.6.6` procedural hand-inked architectural elevations + `gsap/MorphSVGPlugin` + `gsap/DrawSVGPlugin` scroll-triggered blueprint morphs + `@property` animated halftone/conic print ink + CSS Anchor-positioned editorial marginalia (`Instrument Serif` + `Archivo`). |
| **18** | DARK | T3 | **Full-Sensory Pinned Scroll-Narrative + OGL Liquid-Metal Wipe & Magnetic Cursor:** Shared `ogl@1.0.11` canvas syncing multi-act editorial plates with scroll-velocity wave + hover chromatic dissolve/pixel-sort shader wipe + `gsap/Observer` wheel/touch chapter paging + custom velocity-stretching magnetic cursor (`Syne` + `Rethink Sans`). |

---

## 4. REQUIRED FILE LAYOUT & METADATA SCHEMA PER DROP

Inside `/Users/billyribeiro/forge-design-27b/inbox_studio_drops/<NN_slug>/`:

1. **`App.svelte`** — Complete, compiling Svelte `5.59.1` + TypeScript `6.0.3` (`<script lang="ts">`) flagship entry component.
2. **Modular local helpers (recommended for T2/T3 drops):** `./shaders/*.glsl` (or `./shaders.ts`), `./lib/*.ts` (math, procedural plate generators, physics/audio/scroll engines), `./styles/*.css` — all strictly inside `<NN_slug>/` with clean relative imports.
3. **`meta.json`** — Exact schema:
```json
{
  "id": "drop_01_<slug>",
  "title": "...",
  "mode": "light",
  "motion_tier": "T3",
  "aesthetic_world": "...",
  "layout_topology": "...",
  "grounded_domain": "...",
  "fonts_used": ["@fontsource-variable/...", "..."],
  "libraries_used": ["..."],
  "scroll_techniques": ["pinned_multi_act", "lenis_tempus_lockstep", "velocity_skew"],
  "user_brief": "Natural, demanding creative-director prompt that would elicit this exact piece",
  "art_direction_manifesto": "Concise 140-240 token natural-prose Art Director's Manifesto committing to: (1) Cultural/Aesthetic World & Tier, (2) Exact OKLCH Surface/Ink/Accent Palette & APCA contrast logic, (3) Typographic Pairing & Scale Ratio, (4) Signature Hero + Scroll + Pointer Choreography, (5) 1440px -> 390px Spatial & Touch Adaptation, (6) Shared-Ticker / Zero-Leak Disposal / Reduced-Motion Contract — NO ASCII boxes"
}
```

---

## 5. HARD VERIFIER & ZERO-LEAK LAWS (FAIL-CLOSED IN HEADLESS CHROMIUM)

Every single drop will be audited automatically by `/Users/billyribeiro/forge-design-27b/verifiers/` (`design_hygiene_gate.py`, `visual_kinematics_verifier.py`, `diversity_firewall.py`, `leakage_firewall.py`) inside `sandbox_v2`. Every drop MUST pass **100%** of these gates:

1. **Zero Compile / Lint / Build Errors:**
   - `svelte-check --tsconfig ./tsconfig.json --threshold warning` → **exit `0` (`0` errors, `0` warnings)**
   - `oxlint --deny-warnings src` → **exit `0` (`0` warnings)**
   - `vite build` → **exit `0`**
2. **Exact Zero-Leak Teardown (INSTRUMENTED LIVE ON UNMOUNT):**
   - Every `$effect` MUST return a non-empty cleanup function.
   - Cancel every `requestAnimationFrame` handle; disconnect every `ResizeObserver` and `IntersectionObserver`; remove every `window`/`document` event listener (`pointermove`, `scroll`, `resize`, `keydown`, `visibilitychange`, `webglcontextlost`).
   - **`tempus@1.0.0-dev.17`:** use `const unsub = Tempus.add(({ time }) => { ... })`, call `Tempus.play()`, and in cleanup call **BOTH** `unsub()` **AND** `Tempus.pause()`.
   - **`gsap@3.15.1`:** wrap ALL timelines/`ScrollTrigger`/`Flip`/`SplitText`/`Observer`/`Draggable` setup in `const ctx = gsap.context(() => { ... }, rootEl)` (or `gsap.matchMedia()`), and in cleanup call `ctx.revert()`, `ScrollTrigger.getAll().forEach((t) => t.kill())` (scoped safely), AND `gsap.ticker.sleep()`.
   - **`lenis@1.3.27`:** call `lenis.destroy()` in cleanup.
   - **`three` / `ogl` / `pixi.js` / `deck.gl` / `maplibre-gl` / raw WebGL2:** explicitly `.dispose()` / `.destroy()` every geometry, material, texture, `RenderTarget`, `EffectComposer`, `Pass`, `Sprite`, `Deck`, `Map`, `deleteProgram`/`deleteBuffer`, call `renderer.dispose()`, AND call `gl.getExtension('WEBGL_lose_context')?.loseContext()` on unmount (**`leaked_webgl_contexts == 0`**, **`leaked_rafs == 0`**).
   - **`@dimforge/rapier2d-compat`:** call `world.free()` on unmount.
   - **`AudioContext` / `Tone.js`:** stop/dispose all oscillators/nodes and `audioCtx.close()` on unmount.
   - **Headless Chromium SwiftShader Safety:** NEVER crash under `--disable-webgpu` / SwiftShader; handle `gl === null` with a graceful 2D Canvas / CSS editorial fallback, verify `gl.getShaderParameter(sh, gl.COMPILE_STATUS)` and `gl.getProgramParameter(prog, gl.LINK_STATUS)` so **`0` WebGL errors** and **`0` blank canvases** occur.
3. **Visual, Typography & Accessibility Geometry (Verified at `1440×900` AND `390×844 dsf=2`):**
   - **APCA Perceptual Contrast:** body text `L_c >= 60.0`, H1 `L_c >= 45.0` (verified on actual rendered pixels over backgrounds/shaders — add subtle local OKLCH gradient scrims behind text over dynamic shaders!).
   - **Typographic Scale:** `H1 / body >= 2.8×` on editorial/hero drops (`>= 1.8×` on Drop 10 T1 console), body measure `45–75ch`, loaded local `@fontsource*` font verified via `document.fonts`.
   - **Mobile & Layout Hygiene:** **`0px` horizontal overflow** at `1440×900` AND `390×844`, **`CLS < 0.05`**, **`0` bounding-box text overlaps**, safe `dvh`/`svh` heights, touch targets `>= 44×44px`.
   - **Real Smooth Motion + Scroll Responsiveness + Reduced Motion:** Real non-zero `delta_time > 0` on every T1/T2/T3 drop (smooth non-linear easing/shader/scroll motion, **zero strobe flicker**), smooth scroll-act visual progression across scroll positions, AND under `prefers-reduced-motion: reduce` the hero & all primary content MUST render immediately visible (`opacity: 1`, never trapped invisible).
4. **768-dim DINOv2 Diversity & Anti-Slop Firewall:**
   - Every drop MUST be genuinely visually distinct across all 18 drops (**`intra_cosine <= 0.88`**) and strictly anti-slop (**`slop_cosine <= 0.84`** vs 25 Light + 25 Dark Tailwind/Inter slop centroids).

---

## 6. NUCLEAR EXECUTION & SELF-VERIFICATION PROTOCOL (HARD EVIDENCE BEFORE DONE)

Execute cleanly and autonomously without stalling:
1. **Work in focused batches** (e.g., 3 drops per batch: author complete modular files + `meta.json` → verify immediately before moving to the next batch) so zero errors compound across drops.
2. **Run real verification gates** (with `PYTHONDONTWRITEBYTECODE=1`) against every drop:
   - `/Users/billyribeiro/forge-design-27b/verifiers/design_hygiene_gate.py`
   - `/Users/billyribeiro/forge-design-27b/verifiers/leakage_firewall.py`
   - `sandbox_v2` `svelte-check`, `oxlint --deny-warnings`, and `vite build`
   - `/Users/billyribeiro/forge-design-27b/verifiers/visual_kinematics_verifier.py` and `diversity_firewall.py` (when headless Chromium / verifier harness is available in this environment)
3. **Fix every single warning, contrast miss, leak, overflow, or compile error immediately** — never leave an unverified or failing drop behind.
4. **Final Hard-Evidence Delivery Table:** Print a crisp **18-row summary table** showing: `Drop # & Path | Mode | Tier | Domain | Scroll & Motion Tech | Fonts | Hygiene | Check/Lint/Build | Visual/Leak Status`.
5. **HARD ISOLATION:** NEVER mutate any file outside `/Users/billyribeiro/forge-design-27b/inbox_studio_drops/`.
