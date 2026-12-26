#!/usr/bin/env python3
"""
Phase 1 Discovery Script for Forge Motion Corpus.
Queries GitHub API via `gh api` to discover and verify canonical libraries
and elite creative-coding / motion showcases across buckets 00-09.
"""
import json
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

ROOT = Path("/Users/billyribeiro/forge-motion-corpus")
MANIFESTS = ROOT / "manifests"

# Canonical & seed repositories per bucket: (owner/repo, tier, expected_framework, notes)
SEED_REPOS = {
    "00_studio_showcases": [
        # Darkroom Engineering / Studio Freight
        ("darkroomengineering/satus", "showcase", "react_r3f", "Darkroom Engineering Next.js + Lenis + Tempus + WebGL starter/framework"),
        ("darkroomengineering/hamo", "canonical", "react_r3f", "Darkroom Engineering performance React hooks for motion/DOM"),
        ("darkroomengineering/orchestra", "showcase", "vanilla_ts", "Darkroom Engineering debug & grid tooling"),
        ("darkroomengineering/string-tune", "showcase", "vanilla_ts", "Darkroom Engineering motion/scroll utilities"),
        # Codrops elite demos (will also discover top Codrops org repos dynamically)
        ("codrops/WebGLScrollSync", "showcase", "vanilla_ts", "Codrops DOM-to-WebGL scroll synchronization"),
        ("codrops/KineticTypographyIntro", "showcase", "vanilla_ts", "Codrops kinetic typography intro"),
        ("codrops/InfiniteCircularGallery", "showcase", "vanilla_ts", "Codrops OGL infinite circular gallery"),
        ("codrops/GridToFullscreenAnimations", "showcase", "vanilla_ts", "Codrops WebGL grid-to-fullscreen transition"),
        ("codrops/DistortionHoverEffect", "showcase", "vanilla_ts", "Codrops WebGL displacement hover effect"),
        ("codrops/ScrollTriggerDemos", "showcase", "vanilla_ts", "Codrops ScrollTrigger demos"),
        # pmndrs & Awwwards creative coding
        ("pmndrs/uikit", "showcase", "react_r3f", "pmndrs 3D UI kit for Three.js/R3F"),
        ("pmndrs/drei", "canonical", "react_r3f", "pmndrs helpers, shaders, materials, camera rigs for R3F"),
        ("pmndrs/react-three-fiber", "canonical", "react_r3f", "React renderer for Three.js"),
        ("brunosimon/folio-2019", "showcase", "vanilla_ts", "Bruno Simon interactive 3D WebGL portfolio"),
        ("brunosimon/my-room-in-3d", "showcase", "vanilla_ts", "Bruno Simon 3D room baked lighting & shaders"),
        ("bizarro/awwwards-2020", "showcase", "vanilla_ts", "Luis Henrique Bizarro WebGL Awwwards case study"),
    ],
    "01_motion_engines": [
        ("greensock/GSAP", "canonical", "vanilla_ts", "GSAP core + ScrollTrigger/Flip/Observer/Draggable (verify license)"),
        ("motiondivision/motion", "canonical", "vanilla_ts", "Motion (formerly Framer Motion) & motion-dom"),
        ("juliangarnier/anime", "canonical", "vanilla_ts", "Anime.js v4 animation engine"),
        ("theatre-js/theatre", "canonical", "vanilla_ts", "Theatre.js motion design & timeline animation studio"),
        ("Popmotion/popmotion", "canonical", "vanilla_ts", "Popmotion functional animation library"),
        ("mojs/mojs", "canonical", "vanilla_ts", "Mo.js motion graphics toolbelt for the web"),
        ("formkit/auto-animate", "canonical", "vanilla_ts", "AutoAnimate zero-config drop-in transition utility"),
        ("pmndrs/react-spring", "showcase", "react_r3f", "Spring-physics based animation library"),
        ("sveltejs/svelte", "canonical", "svelte5", "Svelte 5 core motion/transitions/springs (sparse)"),
        ("motiondivision/motion-examples", "showcase", "react_r3f", "Official Motion examples"),
    ],
    "02_scroll_transitions": [
        ("darkroomengineering/lenis", "canonical", "vanilla_ts", "Lenis smooth scroll"),
        ("darkroomengineering/tempus", "canonical", "vanilla_ts", "Tempus unified RAF scheduler"),
        ("locomotivemtl/locomotive-scroll", "canonical", "vanilla_ts", "Locomotive Scroll v5"),
        ("barbajs/barba", "canonical", "vanilla_ts", "Barba.js fluid page transitions"),
        ("swup/swup", "canonical", "vanilla_ts", "Swup versatile page transition library"),
        ("unseenco/taxi", "canonical", "vanilla_ts", "Taxi.js lightweight page transitions"),
        ("bramus/scroll-driven-animations-demos", "showcase", "vanilla_ts", "Bramus CSS Scroll-Driven Animations showcase"),
        ("GoogleChromeLabs/view-transitions-demos", "showcase", "vanilla_ts", "Chrome View Transitions API demos"),
        ("bramus/view-transitions-demos", "showcase", "vanilla_ts", "Bramus View Transitions API demos"),
        ("argyleink/transition.css", "showcase", "vanilla_ts", "CSS clip-path & keyframe transitions"),
    ],
    "03_3d_webgl_webgpu": [
        ("mrdoob/three.js", "canonical", "vanilla_ts", "Three.js core + WebGL/WebGPU/TSL examples (sparse)"),
        ("threlte/threlte", "canonical", "svelte5", "Threlte Svelte 5 3D framework + extras/rapier/theatre/flex"),
        ("oframe/ogl", "canonical", "vanilla_ts", "OGL minimal WebGL library + rich shader examples"),
        ("BabylonJS/Babylon.js", "canonical", "vanilla_ts", "Babylon.js 3D WebGL/WebGPU engine (sparse)"),
        ("playcanvas/engine", "canonical", "vanilla_ts", "PlayCanvas WebGL/WebGPU engine (sparse)"),
        ("splinetool/react-spline", "canonical", "react_r3f", "Spline Runtime integration & examples"),
        ("splinetool/spline-runtime", "canonical", "vanilla_ts", "Spline Runtime"),
        ("martinlaxenaire/curtainsjs", "canonical", "vanilla_ts", "Curtains.js DOM-to-WebGL planes"),
        ("regl-project/regl", "canonical", "vanilla_ts", "Regl functional WebGL"),
        ("greggman/twgl.js", "canonical", "vanilla_ts", "TWGL tiny WebGL helper library"),
        ("metafizzy/zdog", "canonical", "vanilla_ts", "Zdog pseudo-3D engine for canvas & SVG"),
        ("shader-park/shader-park-core", "canonical", "glsl_wgsl", "Shader Park procedural 3D SDF shaders"),
        ("webgpu/webgpu-samples", "showcase", "glsl_wgsl", "Official WebGPU WGSL compute & render samples"),
    ],
    "04_shaders_postfx": [
        ("pmndrs/postprocessing", "canonical", "glsl_wgsl", "Postprocessing library for Three.js"),
        ("gkjohnson/three-mesh-bvh", "canonical", "vanilla_ts", "BVH spatial acceleration & raycasting for Three.js"),
        ("FarazzShaikh/THREE-CustomShaderMaterial", "canonical", "glsl_wgsl", "Extend Three.js standard materials with custom shaders"),
        ("protectwise/troika", "canonical", "vanilla_ts", "Troika SDF text (troika-three-text) & WebGL framework"),
        ("patriciogonzalezvivo/lygia", "canonical", "glsl_wgsl", "LYGIA multi-language shader library (GLSL/WGSL)"),
        ("pmndrs/maath", "canonical", "vanilla_ts", "Maath 3D math, damping, easing, geometry helpers"),
        ("yomotsu/camera-controls", "canonical", "vanilla_ts", "Damped camera controls for Three.js"),
        ("gkjohnson/three-gpu-pathtracer", "canonical", "glsl_wgsl", "GPU path tracing for Three.js"),
        ("PavelDoGreat/WebGL-Fluid-Simulation", "showcase", "glsl_wgsl", "Navier-Stokes WebGL fluid simulation"),
        ("pmndrs/lamina", "showcase", "glsl_wgsl", "Layer-based shader material system"),
        ("pmndrs/three-stdlib", "showcase", "vanilla_ts", "Three.js stdlib loaders, shaders, postprocessing"),
        ("takram-design-engineering/three-geospatial", "showcase", "glsl_wgsl", "Atmospheric scattering, clouds & geospatial shaders for Three.js"),
    ],
    "05_dataviz_maps": [
        ("d3/d3", "canonical", "vanilla_ts", "D3.js core"),
        ("d3/d3-force", "canonical", "vanilla_ts", "D3 force-directed graph physics"),
        ("d3/d3-transition", "canonical", "vanilla_ts", "D3 animated transitions"),
        ("d3/d3-geo", "canonical", "vanilla_ts", "D3 geographic projections"),
        ("mhkeller/layercake", "canonical", "svelte5", "LayerCake Svelte graphics/dataviz framework"),
        ("visgl/deck.gl", "canonical", "vanilla_ts", "Deck.gl WebGL2/WebGPU data visualization (sparse)"),
        ("apache/echarts", "canonical", "vanilla_ts", "Apache ECharts (sparse)"),
        ("ecomfe/echarts-gl", "canonical", "vanilla_ts", "ECharts GL 3D visualizations"),
        ("observablehq/plot", "canonical", "vanilla_ts", "Observable Plot"),
        ("jacomyal/sigma.js", "canonical", "vanilla_ts", "Sigma.js WebGL graph rendering"),
        ("cytoscape/cytoscape.js", "canonical", "vanilla_ts", "Cytoscape.js graph theory & visualization"),
        ("chartjs/Chart.js", "canonical", "vanilla_ts", "Chart.js"),
        ("leeoniya/uPlot", "canonical", "vanilla_ts", "uPlot high-performance time-series charts"),
        ("maplibre/maplibre-gl-js", "canonical", "vanilla_ts", "MapLibre GL JS 3D vector maps (sparse)"),
        ("vasturiano/3d-force-graph", "showcase", "vanilla_ts", "3D Force-Directed Graph in Three.js/WebGL"),
        ("vasturiano/globe.gl", "showcase", "vanilla_ts", "WebGL 3D Globe data visualization"),
        ("vasturiano/force-graph", "showcase", "vanilla_ts", "2D Canvas Force-Directed Graph"),
    ],
    "06_2d_canvas_creative": [
        ("pixijs/pixijs", "canonical", "vanilla_ts", "PixiJS v8 2D WebGL/WebGPU renderer"),
        ("pixijs/filters", "canonical", "glsl_wgsl", "PixiJS shader filters collection"),
        ("processing/p5.js", "canonical", "vanilla_ts", "p5.js (verify license — likely LGPL)"),
        ("paperjs/paper.js", "canonical", "vanilla_ts", "Paper.js vector graphics scripting"),
        ("jonobr1/two.js", "canonical", "vanilla_ts", "Two.js 2D drawing API (SVG/Canvas/WebGL)"),
        ("konvajs/konva", "canonical", "vanilla_ts", "Konva.js 2D canvas framework"),
        ("rough-stuff/rough", "canonical", "vanilla_ts", "Rough.js hand-drawn sketchy graphics"),
        ("tsparticles/tsparticles", "canonical", "vanilla_ts", "tsParticles particle engine (sparse if huge)"),
        ("mattdesl/canvas-sketch", "showcase", "vanilla_ts", "Matt DesLauriers generative art canvas-sketch + examples"),
        ("ptsjs/pts", "showcase", "vanilla_ts", "Pts.js creative coding & visualization math/canvas"),
    ],
    "07_physics_math": [
        ("dimforge/rapier.js", "canonical", "vanilla_ts", "Rapier WASM 2D/3D physics engine"),
        ("liabru/matter-js", "canonical", "vanilla_ts", "Matter.js 2D rigid body physics"),
        ("pmndrs/cannon-es", "canonical", "vanilla_ts", "Cannon-es 3D physics engine"),
        ("piqnt/planck.js", "canonical", "vanilla_ts", "Planck.js 2D Box2D JS physics"),
        ("jwagner/simplex-noise.js", "canonical", "vanilla_ts", "Fast simplex noise in JS/TS"),
        ("subprotocol/verlet-js", "showcase", "vanilla_ts", "Verlet integration cloth, constraints, physics"),
        ("pmndrs/react-three-rapier", "showcase", "react_r3f", "Rapier physics integration & demos for Three.js"),
        ("jrouwe/JoltPhysics.js", "showcase", "vanilla_ts", "Jolt Physics WASM JS bindings & examples"),
        ("kripken/ammo.js", "showcase", "vanilla_ts", "Ammo.js Bullet physics port (verify license)"),
        ("d3/d3-ease", "showcase", "vanilla_ts", "D3 easing functions"),
    ],
    "08_vector_rive_svg_type": [
        ("rive-app/rive-wasm", "canonical", "vanilla_ts", "Rive WASM web runtime & state machine examples"),
        ("LottieFiles/dotlottie-web", "canonical", "vanilla_ts", "dotLottie Web player & runtime"),
        ("airbnb/lottie-web", "canonical", "vanilla_ts", "Lottie Web SVG/Canvas/HTML renderer"),
        ("veltman/flubber", "canonical", "vanilla_ts", "Flubber smooth 2D SVG shape morphing"),
        ("maxwellito/vivus", "canonical", "vanilla_ts", "Vivus SVG stroke drawing animation"),
        ("lukePeavey/SplitType", "canonical", "vanilla_ts", "SplitType text splitting for kinetic typography"),
        ("bradley/Blotter", "canonical", "glsl_wgsl", "Blotter.js GLSL text distortion effects"),
        ("opentypejs/opentype.js", "showcase", "vanilla_ts", "OpenType font path parser for kinetic SVG/WebGL type"),
        ("codrops/SVGFiltersText", "showcase", "vanilla_ts", "Codrops SVG filter text distortion"),
        ("codrops/KineticTypography", "showcase", "vanilla_ts", "Codrops kinetic typography demos"),
    ],
    "09_audio_reactive": [
        ("Tonejs/Tone.js", "canonical", "vanilla_ts", "Tone.js Web Audio synthesis & scheduling"),
        ("goldfire/howler.js", "canonical", "vanilla_ts", "Howler.js Web Audio playback library"),
        ("jberg/butterchurn", "showcase", "glsl_wgsl", "Butterchurn WebGL2 Milkdrop audio visualizer"),
        ("hvianna/audioMotion-analyzer", "showcase", "vanilla_ts", "High-resolution real-time FFT audio spectrum analyzer"),
        ("michaelbromley/soundcloud-visualizer", "showcase", "vanilla_ts", "Canvas FFT audio visualizer"),
        ("samiare/AudioVisualizer", "showcase", "glsl_wgsl", "WebGL audio reactive visualizer"),
    ],
}

# Dynamic GitHub search queries to discover additional elite showcases per bucket
SEARCH_QUERIES = [
    # 00_studio_showcases
    ("00_studio_showcases", "org:codrops stars:>150 sort:updated", 15, "Codrops top demos"),
    ("00_studio_showcases", "org:darkroomengineering stars:>50 sort:stars", 10, "Darkroom Engineering repos"),
    ("00_studio_showcases", "user:akella stars:>100 sort:stars", 10, "Yuri Artiukh (akella) creative WebGL/shader repos"),
    ("00_studio_showcases", "org:lusionltd stars:>30 sort:stars", 5, "Lusion Ltd WebGL repos"),
    ("00_studio_showcases", "awwwards webgl threejs stars:>200", 8, "Awwwards-tier WebGL showcases"),
    # 01_motion_engines
    ("01_motion_engines", "gsap scrolltrigger showcase OR demo stars:>100", 8, "GSAP ScrollTrigger showcases"),
    ("01_motion_engines", "animejs OR theatrejs demo OR showcase stars:>50", 6, "Anime.js / Theatre.js showcases"),
    # 02_scroll_transitions
    ("02_scroll_transitions", "lenis scroll animation webgl OR gsap stars:>80", 8, "Lenis + WebGL/GSAP scroll choreography"),
    ("02_scroll_transitions", "view-transitions OR scroll-driven-animations demo stars:>100", 8, "View Transitions & CSS Scroll-Driven demos"),
    # 03_3d_webgl_webgpu
    ("03_3d_webgl_webgpu", "threlte svelte 3d stars:>30", 6, "Threlte Svelte 5 3D showcases"),
    ("03_3d_webgl_webgpu", "webgpu threejs TSL stars:>80", 8, "WebGPU & Three.js TSL showcases"),
    # 04_shaders_postfx
    ("04_shaders_postfx", "webgl fluid OR gpgpu OR raymarching shader stars:>300", 12, "Elite GLSL/WGSL fluid, GPGPU & raymarching"),
    ("04_shaders_postfx", "threejs shader FBO particles curl noise stars:>80", 10, "Three.js FBO/GPGPU curl noise particles"),
    ("04_shaders_postfx", "wgsl shader webgpu fluid OR particles OR raymarching stars:>100", 8, "WGSL WebGPU compute shaders"),
    # 05_dataviz_maps
    ("05_dataviz_maps", "d3 force OR geo canvas visualization stars:>200", 8, "Interactive D3 force/geo/canvas showcases"),
    ("05_dataviz_maps", "maplibre 3d OR deckgl visualization stars:>100", 6, "MapLibre 3D / Deck.gl showcases"),
    # 06_2d_canvas_creative
    ("06_2d_canvas_creative", "generative art canvas javascript OR typescript stars:>300", 10, "Generative 2D canvas creative coding"),
    ("06_2d_canvas_creative", "pixijs v8 OR pixijs shader demo stars:>50", 6, "PixiJS creative demos"),
    # 07_physics_math
    ("07_physics_math", "verlet cloth OR rope OR softbody javascript stars:>150", 8, "Verlet cloth/rope/spring physics"),
    ("07_physics_math", "physics simulation webgl OR canvas javascript stars:>300", 8, "High-craft JS/WebGL physics simulations"),
    # 08_vector_rive_svg_type
    ("08_vector_rive_svg_type", "kinetic typography OR variable font webgl OR svg stars:>80", 8, "Kinetic typography & variable font showcases"),
    ("08_vector_rive_svg_type", "feDisplacementMap OR feTurbulence svg distortion stars:>50", 6, "SVG filter distortion showcases"),
    ("08_vector_rive_svg_type", "rive animation web OR svelte OR react example stars:>40", 6, "Rive state machine web examples"),
    # 09_audio_reactive
    ("09_audio_reactive", "audio visualizer webgl OR threejs OR shader stars:>150", 12, "Web Audio FFT + WebGL/shader visualizers"),
    ("09_audio_reactive", "tonejs visualizer OR generative music stars:>100", 6, "Tone.js generative audio-visual"),
]


def gh_api_json(endpoint: str):
    try:
        res = subprocess.run(
            ["gh", "api", endpoint],
            capture_output=True,
            text=True,
            timeout=25,
        )
        if res.returncode != 0:
            return None, res.stderr.strip()
        return json.loads(res.stdout), None
    except Exception as e:
        return None, str(e)


def fetch_repo(full_name: str):
    data, err = gh_api_json(f"repos/{full_name}")
    if not data or "full_name" not in data:
        return None, err or "not found"
    return data, None


def search_repos(query: str, per_page: int = 10):
    import urllib.parse
    q = urllib.parse.quote(query)
    data, err = gh_api_json(f"search/repositories?q={q}&per_page={per_page}")
    if not data or "items" not in data:
        return [], err
    return data["items"], None


def extract_meta(item: dict, bucket: str, tier: str, framework: str, notes: str):
    lic = item.get("license") or {}
    return {
        "full_name": item["full_name"],
        "bucket": bucket,
        "tier": tier,
        "framework_hint": framework,
        "notes": notes,
        "html_url": item["html_url"],
        "clone_url": item["clone_url"],
        "description": item.get("description") or "",
        "spdx_id": lic.get("spdx_id") if lic else None,
        "license_name": lic.get("name") if lic else None,
        "stargazers_count": item.get("stargazers_count", 0),
        "pushed_at": item.get("pushed_at"),
        "size_kb": item.get("size", 0),
        "default_branch": item.get("default_branch", "main"),
        "language": item.get("language"),
        "topics": item.get("topics", []),
        "archived": item.get("archived", False),
        "fork": item.get("fork", False),
    }


def main():
    candidates = {}  # full_name.lower() -> meta
    missing_seeds = []

    print("[1/2] Fetching canonical & seed repos in parallel...")
    seed_tasks = []
    for bucket, entries in SEED_REPOS.items():
        for full_name, tier, fw, notes in entries:
            seed_tasks.append((bucket, full_name, tier, fw, notes))

    with ThreadPoolExecutor(max_workers=16) as ex:
        futs = {ex.submit(fetch_repo, fn): (b, fn, t, fw, n) for b, fn, t, fw, n in seed_tasks}
        for fut in as_completed(futs):
            b, fn, t, fw, n = futs[fut]
            data, err = fut.result()
            if data:
                key = data["full_name"].lower()
                candidates[key] = extract_meta(data, b, t, fw, n)
            else:
                missing_seeds.append({"bucket": b, "full_name": fn, "error": err})

    print(f"  -> Fetched {len(candidates)} seed repos, {len(missing_seeds)} not found.")

    print("[2/2] Running dynamic GitHub search queries...")
    search_errors = []
    with ThreadPoolExecutor(max_workers=8) as ex:
        futs = {ex.submit(search_repos, q, limit): (b, q, note) for b, q, limit, note in SEARCH_QUERIES}
        for fut in as_completed(futs):
            b, q, note = futs[fut]
            items, err = fut.result()
            if err:
                search_errors.append({"bucket": b, "query": q, "error": err})
            for item in items:
                key = item["full_name"].lower()
                if key not in candidates:
                    # Guess framework hint from topics/language/description
                    desc = (item.get("description") or "").lower()
                    topics = [t.lower() for t in item.get("topics", [])]
                    lang = (item.get("language") or "").lower()
                    if "svelte" in desc or "svelte" in topics or lang == "svelte":
                        fw = "svelte5"
                    elif "react" in desc or "r3f" in desc or "react-three-fiber" in topics:
                        fw = "react_r3f"
                    elif "vue" in desc or lang == "vue":
                        fw = "vue"
                    elif lang in ("glsl", "wgsl") or "shader" in topics or "glsl" in topics or "wgsl" in topics:
                        fw = "glsl_wgsl"
                    else:
                        fw = "vanilla_ts"
                    candidates[key] = extract_meta(item, b, "showcase", fw, f"Discovered via: {note}")

    print(f"  -> Total unique candidates discovered: {len(candidates)}")

    out = {
        "total_candidates": len(candidates),
        "missing_seeds": missing_seeds,
        "search_errors": search_errors,
        "candidates": sorted(candidates.values(), key=lambda x: (x["bucket"], 0 if x["tier"] == "canonical" else 1, -x["stargazers_count"])),
    }
    out_path = MANIFESTS / "RAW_DISCOVERY_POOL.json"
    out_path.write_text(json.dumps(out, indent=2))
    print(f"Wrote {out_path}")

    # Summary by bucket
    from collections import Counter
    counts = Counter(c["bucket"] for c in out["candidates"])
    for b in sorted(counts):
        print(f"  {b}: {counts[b]} candidates")
    if missing_seeds:
        print("Missing seeds:", json.dumps(missing_seeds, indent=2))


if __name__ == "__main__":
    main()
