#!/usr/bin/env python3
"""
Phase 2 — Gates 3, 4, 5 (9B Defect Mining), and 6 (SHA-256 Deduplication)
Deep source-code forensic analyzer across all raw/ repositories.
"""
import os
import re
import json
import math
import hashlib
import pathlib
from collections import defaultdict

ROOT = pathlib.Path("/Users/billyribeiro/forge-motion-corpus")
RAW_DIR = ROOT / "raw"
GATE1_PATH = ROOT / "scripts" / "gate1_findings.json"
OUT_ANALYSIS = ROOT / "scripts" / "phase2_analysis.json"

SKIP_DIRS = {
    ".git", ".github", ".vscode", "node_modules", "dist", "build",
    ".next", ".svelte-kit", ".nuxt", "coverage", "__pycache__", ".cache", "vendor"
}

SOURCE_EXTS = {
    ".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".svelte", ".vue", ".astro",
    ".glsl", ".vert", ".frag", ".wgsl", ".vs", ".fs", ".css", ".scss", ".html"
}
SHADER_EXTS = {".glsl", ".vert", ".frag", ".wgsl", ".vs", ".fs"}

# --- Gate 3 Pattern Libraries ---
P_SHADER_GPU_MATH = {
    "fbo_pingpong": re.compile(r"WebGLRenderTarget|createFramebuffer|framebufferTexture2D|ping.?pong|double.?fbo|renderTarget|FBO\b", re.I),
    "gpgpu_compute": re.compile(r"GPUComputationRenderer|@compute|createComputePipeline|workgroup_size|storageBuffer|computeShader", re.I),
    "sdf_raymarch": re.compile(r"raymarch|sdSphere|sdBox|smin\s*\(|signed.?distance|calcNormal|march\s*\(|sdf\b", re.I),
    "noise_procedural": re.compile(r"curlNoise|snoise|cnoise|fbm\s*\(|simplex|perlin|worley|voronoi|domain.?warp|permute\s*\(", re.I),
    "postprocessing": re.compile(r"EffectComposer|ShaderPass|UnrealBloom|RenderPass|PostProcess|chromatic.?aberration|vignette|bloomPass|bloomPrefilter|sunrays", re.I),
    "tsl_webgpu": re.compile(r"three/tsl|WebGPURenderer|MeshStandardNodeMaterial|Fn\s*\(|WGSL|navigator\.gpu|GPUDevice", re.I),
    "pbr_shader_ext": re.compile(r"onBeforeCompile|CustomShaderMaterial|ShaderMaterial|RawShaderMaterial|gl_FragColor|gl_Position|fragmentShader|vertexShader|createShader|compileShader|texImage2D", re.I),
    "physics_math": re.compile(r"Quaternion|Matrix4|CatmullRom|Verlet|RungeKutta|RK4|BVH|AABB|RigidBody|Impulse|Jacobian|Navier|advection|vorticity|divergence|pressure|quadtree|spherical|projection|delaunay|bezier", re.I),
    "audio_dsp": re.compile(r"AnalyserNode|getByteFrequencyData|getFloatFrequencyData|AudioWorklet|BiquadFilter|FFT|fftSize|OscillatorNode|AudioContext", re.I),
}

P_SCROLL_CAM_CHOREO = {
    "smooth_scroll": re.compile(r"\bLenis\b|Tempus|LocomotiveScroll|smoothScroll|lerpScroll|scrollVelocity|virtualScroll", re.I),
    "scroll_trigger": re.compile(r"ScrollTrigger|scrollTimeline|ViewTimeline|animation-timeline|scroll-timeline|IntersectionObserver", re.I),
    "camera_rails": re.compile(r"CatmullRomCurve3|CameraControls|OrbitControls|PerspectiveCamera|camera\.lookAt|camera\.position|dolly|truck|fov", re.I),
    "flip_morph": re.compile(r"Flip\.getState|Flip\.from|startViewTransition|view-transition-name|barba\.init|Swup|Taxi", re.I),
    "timeline_spring": re.compile(r"gsap\.timeline|createTimeline|spring\s*\(|stiffness|damping|keyframe|stagger|cubic-bezier|d3\.transition|easeCubic", re.I),
    "dataviz_transition": re.compile(r"forceSimulation|d3\.geo|zoomBehavior|DeckGL|MapLibre|echarts|cytoscape|sigma|LayerCake", re.I),
}

P_DOM_WEBGL_VEC_TYPE = {
    "dom_webgl_sync": re.compile(r"getBoundingClientRect|Curtains|WebGLPlane|domToWebGL|syncScroll|plane\.updatePosition", re.I),
    "msdf_3d_text": re.compile(r"troika|msdf|TextGeometry|opentype|glyph|bezierCurveTo|fontSize.*sdf|BitmapText", re.I),
    "split_kinetic_type": re.compile(r"SplitText|Splitting|char|chars|words|lines|font-variation-settings|variable.?font|kinetic", re.I),
    "rive_lottie": re.compile(r"Rive\b|StateMachineInput|dotLottie|lottie\.loadAnimation|rive-wasm|bodymovin", re.I),
    "svg_morph_filters": re.compile(r"feTurbulence|feDisplacementMap|feColorMatrix|feGaussianBlur|flubber|interpolate\s*\(.*svg|stroke-dashoffset|getTotalLength|SVGPathElement", re.I),
    "canvas_2d_craft": re.compile(r"getContext\s*\(\s*['\"]2d['\"]|PIXI\.|PaperScope|Konva\.|RoughCanvas|Two\.|CanvasRenderingContext2D", re.I),
}

P_HYGIENE = {
    "gpu_dispose": re.compile(r"\.dispose\s*\("),
    "raf_cancel": re.compile(r"cancelAnimationFrame\s*\("),
    "observer_cleanup": re.compile(r"ResizeObserver|\.disconnect\s*\(|removeEventListener\s*\("),
    "scrolltrigger_cleanup": re.compile(r"ScrollTrigger\.getAll|\.kill\s*\(|gsap\.context|\.revert\s*\("),
    "dpr_clamp": re.compile(r"Math\.min\s*\(\s*(?:window\.)?devicePixelRatio|clamp\s*\(.*devicePixelRatio"),
    "context_loss": re.compile(r"webglcontextlost|webglcontextrestored|WEBGL_lose_context"),
    "reduced_motion": re.compile(r"prefers-reduced-motion"),
    "svelte5_cleanup": re.compile(r"\$effect\s*\(|onDestroy\s*\("),
}

# --- Gate 4 Framework Signals ---
P_REACT = re.compile(r"from\s+['\"]react['\"]|from\s+['\"]@react-three/|from\s+['\"]next/|from\s+['\"]react-dom['\"]")
P_VUE = re.compile(r"from\s+['\"]vue['\"]|from\s+['\"]nuxt|<script\s+setup")
P_SVELTE = re.compile(r"from\s+['\"]svelte|from\s+['\"]@threlte/|\$state\s*\(|\$derived\s*\(|\$effect\s*\(|\$props\s*\(")
P_SVELTE5_RUNES = re.compile(r"\$state\b|\$derived\b|\$effect\b|\$props\b|\$bindable\b")
P_SVELTE4_LEGACY = re.compile(r"export\s+let\s+\w+|createEventDispatcher|\$:\s+")
P_TAILWIND = re.compile(r"tailwindcss|@tailwind\s|tailwind\.config")

# --- Gate 5 Defect Detectors (for Forge 9B) ---
D_RAF_CALL = re.compile(r"\brequestAnimationFrame\s*\(")
D_GPU_ALLOC = re.compile(r"new\s+(?:THREE\.)?(?:WebGLRenderTarget|BufferGeometry|ShaderMaterial|RawShaderMaterial|CanvasTexture|DataTexture|WebGLRenderer)\s*\(")
D_ST_CREATE = re.compile(r"ScrollTrigger\.create\s*\(|scrollTrigger\s*:\s*\{")
D_UNCLAMPED_DPR = re.compile(r"setPixelRatio\s*\(\s*(?:window\.)?devicePixelRatio\s*\)|\.width\s*=\s*[^;\n]*\*\s*(?:window\.)?devicePixelRatio\b")
D_GBCR = re.compile(r"\.getBoundingClientRect\s*\(")
D_SCROLL_CB = re.compile(r"addEventListener\s*\(\s*['\"]scroll['\"]|onScroll|scroll\s*=>|\.on\s*\(\s*['\"]scroll['\"]")
D_WEBGL_CTX = re.compile(r"new\s+(?:THREE\.)?WebGLRenderer\s*\(|getContext\s*\(\s*['\"]webgl2?['\"]")
D_RESIZE_ADD = re.compile(r"addEventListener\s*\(\s*['\"]resize['\"]")
D_RESIZE_REM = re.compile(r"removeEventListener\s*\(\s*['\"]resize['\"]")


def is_minified(path: pathlib.Path) -> bool:
    name = path.name.lower()
    return (
        name.endswith(".min.js") or name.endswith(".min.css") or
        name.endswith(".bundle.js") or name.endswith(".map") or
        ".min." in name
    )


def is_test_or_fixture(rel: str) -> bool:
    rl = rel.lower()
    parts = set(rl.split("/"))
    return bool(parts & {"test", "tests", "__tests__", "spec", "specs", "fixtures", "benchmark", "benchmarks", "e2e"})


def normalize_for_hash(text: str) -> str:
    # Strip comments and whitespace for near-duplicate detection
    t = re.sub(r"//.*", "", text)
    t = re.sub(r"/\*.*?\*/", "", t, flags=re.S)
    t = re.sub(r"\s+", " ", t).strip()
    return t


def analyze_repo(bucket: str, repo_dir: pathlib.Path, g1: dict) -> dict:
    repo_name = repo_dir.name
    src_files = []
    shader_files = []
    total_loc = 0
    shader_loc = 0
    ts_files = 0
    svelte_files = 0
    react_files = 0
    vue_files = 0
    tailwind_hits = 0
    svelte5_runes_hits = 0
    svelte4_legacy_hits = 0

    dim_hits = {
        "shader": defaultdict(int),
        "scroll": defaultdict(int),
        "dom_vec": defaultdict(int),
        "hygiene": defaultdict(int),
    }

    # For dedup: hashes of substantial source/shader files (> 400 chars normalized)
    file_hashes = {}
    shader_hashes = set()

    # For Forge 9B defect mining
    defects = []

    # Check package.json dependencies for framework classification
    pkg_deps = set()
    root_pkg = repo_dir / "package.json"
    if root_pkg.exists():
        try:
            p = json.loads(root_pkg.read_text(encoding="utf-8", errors="ignore"))
            for k in ("dependencies", "devDependencies", "peerDependencies"):
                if isinstance(p.get(k), dict):
                    pkg_deps.update(p[k].keys())
        except Exception:
            pass

    key_files = []

    for root, dirs, files in os.walk(repo_dir):
        dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
        for fname in files:
            fpath = pathlib.Path(root) / fname
            if is_minified(fpath):
                continue
            ext = fpath.suffix.lower()
            if ext not in SOURCE_EXTS:
                continue
            rel = str(fpath.relative_to(repo_dir))
            if is_test_or_fixture(rel):
                continue
            try:
                fsize = fpath.stat().st_size
            except OSError:
                continue
            if fsize > 600_000 or fsize == 0:
                continue
            try:
                text = fpath.read_text(encoding="utf-8", errors="ignore")
            except Exception:
                continue

            lines = text.splitlines()
            loc = len(lines)
            # Skip single-line minified files
            if loc > 0 and (len(text) / loc) > 400:
                continue

            src_files.append((rel, loc, ext))
            total_loc += loc
            if ext in {".ts", ".tsx"}:
                ts_files += 1
            if ext == ".svelte":
                svelte_files += 1
            if ext in SHADER_EXTS:
                shader_files.append((rel, loc))
                shader_loc += loc

            # Framework signals
            if ext in {".tsx", ".jsx"} or P_REACT.search(text):
                react_files += 1
            if ext == ".vue" or P_VUE.search(text):
                vue_files += 1
            if P_TAILWIND.search(text):
                tailwind_hits += 1
            if ext == ".svelte" or ext.endswith(".svelte.ts"):
                if P_SVELTE5_RUNES.search(text):
                    svelte5_runes_hits += 1
                if P_SVELTE4_LEGACY.search(text):
                    svelte4_legacy_hits += 1

            # Pattern matching across 4 dimensions
            for k, rx in P_SHADER_GPU_MATH.items():
                if rx.search(text):
                    dim_hits["shader"][k] += 1
            for k, rx in P_SCROLL_CAM_CHOREO.items():
                if rx.search(text):
                    dim_hits["scroll"][k] += 1
            for k, rx in P_DOM_WEBGL_VEC_TYPE.items():
                if rx.search(text):
                    dim_hits["dom_vec"][k] += 1
            for k, rx in P_HYGIENE.items():
                if rx.search(text):
                    dim_hits["hygiene"][k] += 1

            # Dedup hashing for substantial files
            norm = normalize_for_hash(text)
            if len(norm) >= 400:
                h = hashlib.sha256(norm.encode("utf-8")).hexdigest()[:16]
                file_hashes[rel] = h
                if ext in SHADER_EXTS or "gl_FragColor" in text or "gl_Position" in text or "@fragment" in text:
                    shader_hashes.add(h)

            # Collect key shader/entry files
            if ext in SHADER_EXTS or (loc >= 60 and any(w in rel.lower() for w in ("shader", "webgl", "scene", "fluid", "particle", "scroll", "camera", "physics", "audio", "morph", "transition"))):
                key_files.append((loc, rel))

            # --- Forge 9B Defect Harvesting (only on authored JS/TS/Svelte/Vue files) ---
            if ext in {".ts", ".tsx", ".js", ".jsx", ".mjs", ".svelte", ".vue"} and len(defects) < 12:
                # 1. Leaked RAF loop
                m_raf = D_RAF_CALL.search(text)
                if m_raf and "cancelAnimationFrame" not in text:
                    ln = text[:m_raf.start()].count("\n") + 1
                    defects.append({
                        "defect_type": "LEAKED_RAF_LOOP",
                        "severity": "HIGH",
                        "file": rel,
                        "line": ln,
                        "snippet": lines[ln - 1].strip()[:140],
                        "remediation": "Store the RAF handle and call cancelAnimationFrame(rafId) inside Svelte 5 $effect cleanup or dispose()."
                    })

                # 2. Missing GPU dispose()
                m_gpu = D_GPU_ALLOC.search(text)
                if m_gpu and ".dispose(" not in text:
                    ln = text[:m_gpu.start()].count("\n") + 1
                    defects.append({
                        "defect_type": "MISSING_GPU_DISPOSE",
                        "severity": "HIGH",
                        "file": rel,
                        "line": ln,
                        "snippet": lines[ln - 1].strip()[:140],
                        "remediation": "Explicitly call geometry.dispose(), material.dispose(), renderTarget.dispose(), and renderer.dispose() on unmount."
                    })

                # 3. Unkilled ScrollTrigger
                m_st = D_ST_CREATE.search(text)
                if m_st and not any(w in text for w in (".kill(", ".revert(", "gsap.context(")):
                    ln = text[:m_st.start()].count("\n") + 1
                    defects.append({
                        "defect_type": "UNKILLED_SCROLLTRIGGER",
                        "severity": "HIGH",
                        "file": rel,
                        "line": ln,
                        "snippet": lines[ln - 1].strip()[:140],
                        "remediation": "Wrap ScrollTrigger creations in gsap.context(() => { ... }, root) and return () => ctx.revert() in Svelte 5 $effect."
                    })

                # 4. Unclamped devicePixelRatio
                m_dpr = D_UNCLAMPED_DPR.search(text)
                if m_dpr and "Math.min" not in lines[text[:m_dpr.start()].count("\n")]:
                    ln = text[:m_dpr.start()].count("\n") + 1
                    defects.append({
                        "defect_type": "UNCLAMPED_DPR",
                        "severity": "MEDIUM",
                        "file": rel,
                        "line": ln,
                        "snippet": lines[ln - 1].strip()[:140],
                        "remediation": "Clamp DPR via Math.min(window.devicePixelRatio || 1, 2) to prevent 9x-16x fragment shader overdraw on 3x/4x displays."
                    })

                # 5. Layout-thrashing getBoundingClientRect inside scroll handler
                m_gbcr = D_GBCR.search(text)
                if m_gbcr and D_SCROLL_CB.search(text):
                    ln = text[:m_gbcr.start()].count("\n") + 1
                    # Check if getBoundingClientRect appears near a scroll callback or RAF
                    window_ctx = "\n".join(lines[max(0, ln - 12):min(len(lines), ln + 5)])
                    if re.search(r"scroll|requestAnimationFrame|tick|render|update", window_ctx, re.I):
                        defects.append({
                            "defect_type": "SCROLL_LAYOUT_THRASH",
                            "severity": "HIGH",
                            "file": rel,
                            "line": ln,
                            "snippet": lines[ln - 1].strip()[:140],
                            "remediation": "Cache DOM bounding rects on ResizeObserver/resize and compute scroll offsets arithmetically instead of calling getBoundingClientRect() per frame."
                        })

                # 6. Missing webglcontextlost handler
                m_wgl = D_WEBGL_CTX.search(text)
                if m_wgl and "webglcontextlost" not in text:
                    ln = text[:m_wgl.start()].count("\n") + 1
                    defects.append({
                        "defect_type": "MISSING_CONTEXT_LOSS_HANDLER",
                        "severity": "MEDIUM",
                        "file": rel,
                        "line": ln,
                        "snippet": lines[ln - 1].strip()[:140],
                        "remediation": "Attach webglcontextlost (event.preventDefault()) and webglcontextrestored listeners on the canvas and tear down on unmount."
                    })

                # 7. Uncleaned resize listener
                m_res = D_RESIZE_ADD.search(text)
                if m_res and not D_RESIZE_REM.search(text):
                    ln = text[:m_res.start()].count("\n") + 1
                    defects.append({
                        "defect_type": "UNCLEANED_RESIZE_LISTENER",
                        "severity": "MEDIUM",
                        "file": rel,
                        "line": ln,
                        "snippet": lines[ln - 1].strip()[:140],
                        "remediation": "Remove window resize listener on cleanup or use ResizeObserver with observer.disconnect()."
                    })

    # Repo-level defect: missing prefers-reduced-motion in motion/animation repos
    has_reduced_motion = dim_hits["hygiene"]["reduced_motion"] > 0
    if not has_reduced_motion and src_files and (dim_hits["scroll"] or dim_hits["shader"] or dim_hits["dom_vec"]):
        # Pick primary entry file
        primary_f = sorted(src_files, key=lambda x: x[1], reverse=True)[0][0]
        defects.append({
            "defect_type": "MISSING_REDUCED_MOTION",
            "severity": "MEDIUM",
            "file": primary_f,
            "line": 1,
            "snippet": f"(repo-wide check across {len(src_files)} source files: 0 occurrences of prefers-reduced-motion)",
            "remediation": "Gate continuous motion, parallax, and auto-playing timelines with window.matchMedia('(prefers-reduced-motion: reduce)')."
        })

    # --- Compute 5 Dimension Scores (0-20 each) ---
    # 1. Shader / GPU / Math Depth (0-20)
    s_cats = len(dim_hits["shader"])
    s_files_bonus = min(6, len(shader_files) // 2 + (3 if shader_loc >= 150 else (2 if shader_loc >= 40 else 0)))
    s_density = min(6, int(math.log1p(sum(dim_hits["shader"].values())) * 1.8))
    score_shader = min(20, s_cats * 2 + s_files_bonus + s_density)
    if s_cats == 0 and len(shader_files) == 0:
        score_shader = 0

    # 2. Scroll / Camera / Choreography Depth (0-20)
    c_cats = len(dim_hits["scroll"])
    c_density = min(8, int(math.log1p(sum(dim_hits["scroll"].values())) * 2.2))
    score_scroll = min(20, c_cats * 3 + c_density)
    if c_cats == 0:
        score_scroll = 0

    # 3. DOM-to-WebGL / Vector / Typography Craft (0-20)
    d_cats = len(dim_hits["dom_vec"])
    d_density = min(8, int(math.log1p(sum(dim_hits["dom_vec"].values())) * 2.2))
    score_dom_vec = min(20, d_cats * 3 + d_density)
    if d_cats == 0:
        score_dom_vec = 0

    # 4. Production Engineering Hygiene (0-20)
    # Defect-aware scoring: start from clean baseline (8 pts for pure stateless libs, 4 pts for stateful runtime code),
    # reward explicit defensive practices, penalize observed runtime defect classes.
    defect_types_found = {d["defect_type"] for d in defects}
    runtime_defects = defect_types_found - {"MISSING_REDUCED_MOTION"}
    h_cats = len(dim_hits["hygiene"])
    h_ts_bonus = 3 if ts_files >= 3 else (1 if ts_files >= 1 else 0)
    h_density = min(5, int(math.log1p(sum(dim_hits["hygiene"].values())) * 1.5))
    if not runtime_defects and total_loc >= 350:
        # Clean stateless/math/shader/library code with zero observed runtime leaks
        base_hygiene = 10
    else:
        base_hygiene = max(0, 6 - len(runtime_defects) * 2)
    score_hygiene = min(20, base_hygiene + h_cats * 2 + h_ts_bonus + h_density)
    if total_loc < 120:
        score_hygiene = min(score_hygiene, 6)

    # 5. Originality & Signal-to-Noise (0-20)
    num_src = len(src_files)
    if total_loc >= 5000 and num_src >= 15:
        loc_pts = 12
    elif total_loc >= 1500 and num_src >= 4:
        loc_pts = 10
    elif total_loc >= 800 and num_src >= 2:
        loc_pts = 8
    elif total_loc >= 350:
        loc_pts = 6
    elif total_loc >= 150:
        loc_pts = 3
    else:
        loc_pts = 1

    domain_max = max(score_shader, score_scroll, score_dom_vec)
    craft_pts = 8 if domain_max >= 14 else (6 if domain_max >= 10 else (4 if domain_max >= 6 else 1))
    score_originality = min(20, loc_pts + craft_pts)

    # Specialist depth normalization: if a focused single-domain engine (e.g. pure GLSL Navier-Stokes
    # fluid solver, pure SVG morphing engine, or pure smooth-scroll/physics engine) achieves >= 14/20
    # in its primary domain AND >= 16/20 in originality, grant up to +12 specialist craft credit
    # (capped at 100) so pure domain engines aren't discarded solely for lacking orthogonal domains.
    raw_sum = score_shader + score_scroll + score_dom_vec + score_hygiene + score_originality
    zero_domains = sum(1 for x in (score_shader, score_scroll, score_dom_vec) if x <= 4)
    specialist_bonus = 0
    if domain_max >= 14 and score_originality >= 16 and zero_domains >= 1:
        specialist_bonus = min(14, zero_domains * 7)
    total_score = min(100, raw_sum + specialist_bonus)

    # --- Gate 4: Framework & Contamination Firewall Tagging ---
    has_react = ("react" in pkg_deps or "@react-three/fiber" in pkg_deps or "next" in pkg_deps or react_files >= 2)
    has_vue = ("vue" in pkg_deps or "nuxt" in pkg_deps or vue_files >= 2)
    has_svelte = ("svelte" in pkg_deps or "@threlte/core" in pkg_deps or svelte_files >= 2 or repo_name in ("sveltejs__svelte", "threlte__threlte", "mhkeller__layercake", "flo-bit__room"))
    has_tailwind = ("tailwindcss" in pkg_deps or tailwind_hits > 0)

    # Check if a core framework-agnostic library just happens to have a docs/website in React/Vue
    # Core libraries in buckets 01-09 whose main src/ is pure TS/JS/GLSL shouldn't be mislabeled as React just because docs/ uses Next/React
    src_only_react = 0
    src_only_total = 0
    for rel, loc, ext in src_files:
        top = rel.split("/")[0].lower()
        if top in {"docs", "website", "site", "playground", "examples", "demo", "demos", "stories", "storybook"}:
            continue
        src_only_total += 1
        if ext in {".tsx", ".jsx"}:
            src_only_react += 1

    # Determine tag
    if has_svelte and not has_react and not has_vue:
        fw_tag = "NATIVE_SVELTE5"
        fw_directive = "DIRECT_SVELTE5_REFERENCE"
        if has_tailwind:
            fw_directive = "NATIVE_SVELTE5_STRIP_TAILWIND_TO_NATIVE_CSS"
        elif svelte4_legacy_hits > svelte5_runes_hits and repo_name != "sveltejs__svelte":
            fw_directive = "SVELTE_UPGRADE_TO_SVELTE5_RUNES"
    elif (has_react or has_vue) and (
        repo_name.startswith(("pmndrs__react", "pmndrs__drei", "pmndrs__uikit", "splinetool__", "rive-app__rive-react", "gre__gl-react", "unkleho__reactronica", "darkroomengineering__satus", "darkroomengineering__hamo", "darkroomengineering__aniso", "darkroomengineering__spargo"))
        or (src_only_total > 0 and (src_only_react / max(1, src_only_total)) >= 0.25)
        or (react_files >= max(2, len(src_files) * 0.35))
        or (vue_files >= max(2, len(src_files) * 0.35))
    ):
        fw_tag = "TRANSLATE_ONLY_REACT_OR_VUE"
        fw_directive = "EXTRACT SHADERS/MATH/TIMING ONLY — MUST RE-AUTHOR IN SVELTE 5 RUNES + NATIVE MODERN CSS"
    else:
        fw_tag = "FRAMEWORK_AGNOSTIC_TS_GLSL"
        fw_directive = "PURE_TS_GLSL_PRIMITIVE_WRAP_IN_SVELTE5_RUNES"

    # --- Tier Classification ---
    # Note: Gate 3 rule:
    # KEEP_GOLD (Score >= 70) — EXCEPT high-depth React/R3F/Vue repos are KEEP_EXTRACT_ONLY!
    # KEEP_EXTRACT_ONLY (Score 50-69, or high-depth React/R3F/Vue repos)
    # REJECT_LOW_DEPTH (Score < 50)
    if total_score < 50:
        tier = "REJECT_LOW_DEPTH"
    elif fw_tag == "TRANSLATE_ONLY_REACT_OR_VUE":
        tier = "KEEP_EXTRACT_ONLY"
    elif total_score >= 70:
        tier = "KEEP_GOLD"
    else:
        tier = "KEEP_EXTRACT_ONLY"

    key_files.sort(reverse=True)
    top_key_files = [rel for _, rel in key_files[:8]]
    if not top_key_files:
        top_key_files = [rel for rel, _, _ in sorted(src_files, key=lambda x: x[1], reverse=True)[:5]]

    return {
        "bucket": bucket,
        "repo": repo_name,
        "verified_spdx": g1["verified_spdx"],
        "spdx_allowed": g1["spdx_allowed"],
        "metrics": {
            "source_files": len(src_files),
            "total_loc": total_loc,
            "shader_files": len(shader_files),
            "shader_loc": shader_loc,
            "ts_files": ts_files,
            "svelte_files": svelte_files,
            "react_files": react_files,
            "vue_files": vue_files,
            "tailwind_hits": tailwind_hits,
            "svelte5_runes_hits": svelte5_runes_hits,
            "svelte4_legacy_hits": svelte4_legacy_hits,
        },
        "scores": {
            "shader_gpu_math": score_shader,
            "scroll_camera_choreo": score_scroll,
            "dom_webgl_vec_type": score_dom_vec,
            "production_hygiene": score_hygiene,
            "originality_signal": score_originality,
            "total": total_score,
        },
        "signals": {
            "shader": dict(dim_hits["shader"]),
            "scroll": dict(dim_hits["scroll"]),
            "dom_vec": dict(dim_hits["dom_vec"]),
            "hygiene": dict(dim_hits["hygiene"]),
        },
        "framework_tag": fw_tag,
        "framework_directive": fw_directive,
        "tier": tier,
        "key_files": top_key_files,
        "defects": defects,
        "file_hashes_count": len(file_hashes),
        "file_hashes": list(set(file_hashes.values())),
        "shader_hashes": list(shader_hashes),
    }


def main():
    g1_list = json.loads(GATE1_PATH.read_text(encoding="utf-8"))
    g1_map = {(r["bucket"], r["repo"]): r for r in g1_list}

    # Fix D3 / Observable ISC classification verified on disk
    for k, r in g1_map.items():
        if r["repo"] in ("d3__d3", "d3__d3-force", "d3__d3-transition", "observablehq__plot"):
            r["verified_spdx"] = "ISC"
            r["spdx_allowed"] = True

    results = []
    for bucket_dir in sorted(RAW_DIR.iterdir()):
        if not bucket_dir.is_dir():
            continue
        for repo_dir in sorted(bucket_dir.iterdir()):
            if not repo_dir.is_dir():
                continue
            g1 = g1_map[(bucket_dir.name, repo_dir.name)]
            results.append(analyze_repo(bucket_dir.name, repo_dir, g1))

    # --- Gate 6: Pairwise SHA-256 Deduplication ---
    dup_pairs = []
    for i in range(len(results)):
        h_i = set(results[i]["file_hashes"])
        if len(h_i) < 2:
            continue
        for j in range(i + 1, len(results)):
            h_j = set(results[j]["file_hashes"])
            if len(h_j) < 2:
                continue
            inter = h_i & h_j
            if not inter:
                continue
            overlap_small = len(inter) / min(len(h_i), len(h_j))
            jaccard = len(inter) / len(h_i | h_j)
            if overlap_small >= 0.45 or len(inter) >= 8:
                dup_pairs.append({
                    "repo_a": f"{results[i]['bucket']}/{results[i]['repo']}",
                    "repo_b": f"{results[j]['bucket']}/{results[j]['repo']}",
                    "shared_hashes": len(inter),
                    "overlap_smaller": round(overlap_small, 3),
                    "jaccard": round(jaccard, 3),
                    "score_a": results[i]["scores"]["total"],
                    "score_b": results[j]["scores"]["total"],
                })

    # Strip raw file_hashes list before saving compact summary
    for r in results:
        r.pop("file_hashes", None)
        r.pop("shader_hashes", None)

    out = {"repos": results, "duplicate_pairs": dup_pairs}
    OUT_ANALYSIS.write_text(json.dumps(out, indent=2), encoding="utf-8")

    # Print executive summary
    tiers = defaultdict(int)
    fws = defaultdict(int)
    for r in results:
        if not r["spdx_allowed"]:
            tiers["QUARANTINE_LICENSE"] += 1
        else:
            tiers[r["tier"]] += 1
        fws[r["framework_tag"]] += 1

    print("=== TIER DISTRIBUTION ===")
    for k, v in sorted(tiers.items()):
        print(f"  {k}: {v}")

    print("\n=== FRAMEWORK TAG DISTRIBUTION ===")
    for k, v in sorted(fws.items()):
        print(f"  {k}: {v}")

    print("\n=== REJECT_LOW_DEPTH (< 50) ===")
    for r in sorted(results, key=lambda x: x["scores"]["total"]):
        if r["spdx_allowed"] and r["tier"] == "REJECT_LOW_DEPTH":
            print(f"  [{r['scores']['total']:2d}] {r['bucket']}/{r['repo']} (loc={r['metrics']['total_loc']}, files={r['metrics']['source_files']}, scores={r['scores']})")

    print("\n=== BORDERLINE 50-69 (KEEP_EXTRACT_ONLY, non-React) ===")
    for r in sorted(results, key=lambda x: x["scores"]["total"]):
        if r["spdx_allowed"] and r["tier"] == "KEEP_EXTRACT_ONLY" and r["framework_tag"] != "TRANSLATE_ONLY_REACT_OR_VUE":
            print(f"  [{r['scores']['total']:2d}] {r['bucket']}/{r['repo']} ({r['framework_tag']}, loc={r['metrics']['total_loc']}, scores={r['scores']})")

    print("\n=== TOP 25 KEEP_GOLD ===")
    gold = [r for r in results if r["spdx_allowed"] and r["tier"] == "KEEP_GOLD"]
    gold.sort(key=lambda x: x["scores"]["total"], reverse=True)
    for r in gold[:25]:
        print(f"  [{r['scores']['total']:2d}] {r['bucket']}/{r['repo']} ({r['framework_tag']}, loc={r['metrics']['total_loc']})")

    print(f"\n=== DUPLICATE / NEAR-DUPLICATE PAIRS ({len(dup_pairs)}) ===")
    for dp in dup_pairs:
        print(f"  {dp['repo_a']} <-> {dp['repo_b']} | shared={dp['shared_hashes']} overlap={dp['overlap_smaller']} jaccard={dp['jaccard']}")

    total_defects = sum(len(r["defects"]) for r in results if r["spdx_allowed"])
    print(f"\n=== TOTAL HARVESTED 9B DEFECTS: {total_defects} ===")


if __name__ == "__main__":
    main()
