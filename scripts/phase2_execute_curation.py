#!/usr/bin/env python3
"""
Phase 2 — Execution Engine:
  - Moves rejected repos from raw/ to quarantine/<reason>/ (zero silent deletions)
  - Copies passing repos into curated/<bucket>/<owner>__<repo>/ with Gate 2 bloat/IP/secret stripping
  - Generates:
      manifests/QUARANTINE_LEDGER.json
      manifests/CORPUS_INDEX.json
      manifests/FORGE_9B_MOTION_DEFECT_BANK.json
      manifests/DUAL_MODEL_EXTRACTION_PLAN.json
"""
import os
import re
import json
import shutil
import pathlib
from collections import defaultdict

ROOT = pathlib.Path("/Users/billyribeiro/forge-motion-corpus")
RAW_DIR = ROOT / "raw"
CURATED_DIR = ROOT / "curated"
QUARANTINE_DIR = ROOT / "quarantine"
MANIFESTS_DIR = ROOT / "manifests"
ANALYSIS_PATH = ROOT / "scripts" / "phase2_analysis.json"
GATE1_PATH = ROOT / "scripts" / "gate1_findings.json"

STRIP_DIRS = {
    ".git", ".github", ".vscode", "node_modules", "dist", "build",
    ".next", ".svelte-kit", ".nuxt", "coverage", "__pycache__", ".cache"
}
STRIP_EXACT_FILES = {
    ".ds_store", "package-lock.json", "yarn.lock", "pnpm-lock.yaml",
    "bun.lockb", "bun.lock", ".env", ".env.local", ".env.production",
    ".env.development", "license-fatcow.txt"
}
ALWAYS_STRIP_EXTS = {
    ".mp4", ".mov", ".webm", ".avi", ".mkv", ".psd", ".blend",
    ".wav", ".mp3", ".ogg", ".flac", ".m4a",
    ".otf", ".ttf", ".woff", ".woff2", ".eot",  # 100% strip binary fonts (commercial IP firewall)
    ".map", ".pem", ".key", ".p12", ".pfx"
}
SIZE_CAPPED_EXTS = {
    ".glb", ".gltf", ".fbx", ".obj", ".hdr", ".exr",
    ".png", ".jpg", ".jpeg", ".webp", ".gif", ".avif", ".tiff", ".bmp", ".bin"
}
SIZE_CAP_BYTES = 250 * 1024  # 250 KB

MAPBOX_TOKEN_RE = re.compile(r"\bpk\.eyJ[A-Za-z0-9\-_.]+\b")


def is_minified_artifact(fname: str) -> bool:
    fl = fname.lower()
    return (
        fl.endswith(".min.js") or fl.endswith(".min.css") or
        fl.endswith(".bundle.js") or fl.endswith(".bundle.css") or
        ".min." in fl
    )


def dir_size_bytes(path: pathlib.Path) -> int:
    total = 0
    for root, _, files in os.walk(path):
        for f in files:
            try:
                total += (pathlib.Path(root) / f).stat().st_size
            except OSError:
                pass
    return total


def copy_hygienic(src_repo: pathlib.Path, dst_repo: pathlib.Path, repo_name: str) -> dict:
    if dst_repo.exists():
        shutil.rmtree(dst_repo)
    dst_repo.mkdir(parents=True, exist_ok=True)

    stripped_binaries = []
    stripped_fonts = []
    stripped_bloat_count = 0
    redacted_files = []
    kept_files = 0
    kept_bytes = 0

    for root, dirs, files in os.walk(src_repo):
        rel_root = pathlib.Path(root).relative_to(src_repo)
        # Filter stripped directories in-place
        kept_dirs = []
        for d in dirs:
            if d in STRIP_DIRS:
                stripped_bloat_count += 1
                continue
            # Strip FatCow restricted icon folder in myphysicslab
            if repo_name == "myphysicslab__myphysicslab" and str(rel_root) == "src" and d == "images":
                stripped_binaries.append({"path": "src/images/", "reason": "THIRD_PARTY_FATCOW_ICONS_STRIPPED"})
                continue
            kept_dirs.append(d)
        dirs[:] = kept_dirs

        for fname in files:
            src_f = pathlib.Path(root) / fname
            if src_f.is_symlink():
                continue
            rel_path = str(src_f.relative_to(src_repo))
            fl = fname.lower()
            ext = src_f.suffix.lower()

            if fl in STRIP_EXACT_FILES or is_minified_artifact(fname):
                stripped_bloat_count += 1
                continue

            if fl.startswith(".env.") and not fl.endswith((".example", ".sample", ".template")):
                stripped_bloat_count += 1
                continue

            try:
                fsize = src_f.stat().st_size
            except OSError:
                continue

            if ext in {".otf", ".ttf", ".woff", ".woff2", ".eot"}:
                stripped_fonts.append({"path": rel_path, "size_kb": round(fsize / 1024, 1)})
                continue

            if ext in ALWAYS_STRIP_EXTS:
                stripped_binaries.append({"path": rel_path, "ext": ext, "size_kb": round(fsize / 1024, 1), "reason": "ALWAYS_STRIP_MEDIA_OR_ARTIFACT"})
                continue

            if ext in SIZE_CAPPED_EXTS and fsize > SIZE_CAP_BYTES:
                stripped_binaries.append({"path": rel_path, "ext": ext, "size_kb": round(fsize / 1024, 1), "reason": "BINARY_GT_250KB"})
                continue

            dst_f = dst_repo / rel_path
            dst_f.parent.mkdir(parents=True, exist_ok=True)

            # Redact hardcoded Mapbox public tokens in wind-layer
            if repo_name == "sakitam-fdd__wind-layer" and ext in {".ts", ".js", ".vue", ".html", ".md", ".json"} and fsize < 500_000:
                txt = src_f.read_text(encoding="utf-8", errors="ignore")
                new_txt, n = MAPBOX_TOKEN_RE.subn("REDACTED_MAPBOX_TOKEN", txt)
                if n > 0:
                    dst_f.write_text(new_txt, encoding="utf-8")
                    redacted_files.append({"path": rel_path, "tokens_redacted": n})
                    kept_files += 1
                    kept_bytes += len(new_txt.encode("utf-8"))
                    continue

            shutil.copy2(src_f, dst_f)
            kept_files += 1
            kept_bytes += fsize

    if stripped_binaries or stripped_fonts or redacted_files:
        manifest = {
            "repo": repo_name,
            "stripped_binaries_count": len(stripped_binaries),
            "stripped_fonts_count": len(stripped_fonts),
            "stripped_bloat_items": stripped_bloat_count,
            "redacted_files": redacted_files,
            "stripped_binaries": stripped_binaries,
            "stripped_fonts": stripped_fonts,
            "replacement_policy": "Replace stripped media/3D/font binaries with procedural WebGL/Canvas generators, system/Google open fonts, or verified CC0 assets during synthesis."
        }
        (dst_repo / "STRIPPED_ASSETS_MANIFEST.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")

    return {
        "kept_files": kept_files,
        "kept_bytes": kept_bytes,
        "stripped_binaries_count": len(stripped_binaries),
        "stripped_fonts_count": len(stripped_fonts),
        "stripped_bloat_items": stripped_bloat_count,
        "redacted_files_count": len(redacted_files),
    }


def assign_27b_lane(r: dict) -> str:
    b = r["bucket"]
    fw = r["framework_tag"]
    name = r["repo"]
    if fw == "NATIVE_SVELTE5" or name in ("threlte__threlte", "flo-bit__room"):
        return "LANE_1_SVELTE5_THRELTE_NATIVE"
    if b == "09_audio_reactive":
        return "LANE_8_AUDIO_REACTIVE_DSP_SHADERS"
    if b == "05_dataviz_maps":
        return "LANE_4_HIGH_FPS_DATAVIZ_MAPS"
    if b == "07_physics_math":
        return "LANE_5_PHYSICS_SIMULATION_MATH"
    if b == "08_vector_rive_svg_type":
        return "LANE_7_VECTOR_RIVE_LOTTIE_KINETIC_TYPE"
    if b == "06_2d_canvas_creative":
        return "LANE_7_VECTOR_RIVE_LOTTIE_KINETIC_TYPE"
    if b == "04_shaders_postfx":
        return "LANE_6_GPU_SHADERS_FBO_PATHTRACING"
    if b == "03_3d_webgl_webgpu":
        if "curtains" in name.lower():
            return "LANE_2_DOM_TO_WEBGL_SYNC_SCROLL"
        return "LANE_6_GPU_SHADERS_FBO_PATHTRACING"
    if b in ("01_motion_engines", "02_scroll_transitions"):
        return "LANE_3_SCROLL_TRANSITIONS_CHOREOGRAPHY"
    if b == "00_studio_showcases":
        if any(k in name.lower() for k in ("scroll", "slide", "sketch", "hamo", "satus")):
            return "LANE_3_SCROLL_TRANSITIONS_CHOREOGRAPHY"
        return "LANE_2_DOM_TO_WEBGL_SYNC_SCROLL"
    return "LANE_3_SCROLL_TRANSITIONS_CHOREOGRAPHY"


def main():
    analysis = json.loads(ANALYSIS_PATH.read_text(encoding="utf-8"))
    repos = analysis["repos"]

    # Fix rive-app__rive-wasm tag (pure TS/WASM engine with 2 Svelte 4 examples)
    for r in repos:
        if r["repo"] == "rive-app__rive-wasm":
            r["framework_tag"] = "FRAMEWORK_AGNOSTIC_TS_GLSL"
            r["framework_directive"] = "PURE_TS_GLSL_PRIMITIVE_WRAP_IN_SVELTE5_RUNES"

    # Measure raw before size
    raw_before_bytes = dir_size_bytes(RAW_DIR)

    CURATED_DIR.mkdir(parents=True, exist_ok=True)
    (QUARANTINE_DIR / "license_violation").mkdir(parents=True, exist_ok=True)
    (QUARANTINE_DIR / "low_depth").mkdir(parents=True, exist_ok=True)

    quarantine_ledger = []
    corpus_index = []
    defect_bank = []
    lane_map = defaultdict(list)

    curated_total_bytes = 0
    curated_total_files = 0
    total_stripped_binaries = 0
    total_stripped_fonts = 0

    for r in repos:
        bucket = r["bucket"]
        repo_name = r["repo"]
        src_path = RAW_DIR / bucket / repo_name

        # Collect 9B defects regardless of keep/quarantine (with provenance!)
        status_label = "quarantine/license_violation" if not r["spdx_allowed"] else (
            "quarantine/low_depth" if r["tier"] == "REJECT_LOW_DEPTH" else "curated"
        )
        for d in r["defects"]:
            defect_bank.append({
                "bucket": bucket,
                "repo": repo_name,
                "corpus_status": status_label,
                "tier": r["tier"] if r["spdx_allowed"] else "QUARANTINE_LICENSE",
                "framework_tag": r["framework_tag"],
                **d
            })

        # Case 1: Gate 1 License Violation -> Move to quarantine/license_violation/
        if not r["spdx_allowed"]:
            q_dst = QUARANTINE_DIR / "license_violation" / f"{bucket}__{repo_name}"
            if src_path.exists():
                if q_dst.exists():
                    shutil.rmtree(q_dst)
                shutil.move(str(src_path), str(q_dst))
            quarantine_ledger.append({
                "bucket": bucket,
                "repo": repo_name,
                "reason_category": "license_violation",
                "hard_reason": f"Non-permissive copyleft license detected on disk ({r['verified_spdx']}: packages/studio/LICENSE & packages/app/LICENSE are AGPL-3.0-only; also contains .env files).",
                "verified_spdx": r["verified_spdx"],
                "original_path": f"raw/{bucket}/{repo_name}",
                "quarantine_path": f"quarantine/license_violation/{bucket}__{repo_name}",
                "scores": r["scores"],
            })
            continue

        # Case 2: Gate 3 Low Depth (< 50) -> Move to quarantine/low_depth/
        if r["tier"] == "REJECT_LOW_DEPTH":
            q_dst = QUARANTINE_DIR / "low_depth" / f"{bucket}__{repo_name}"
            if src_path.exists():
                if q_dst.exists():
                    shutil.rmtree(q_dst)
                shutil.move(str(src_path), str(q_dst))
            quarantine_ledger.append({
                "bucket": bucket,
                "repo": repo_name,
                "reason_category": "low_depth",
                "hard_reason": f"Failed Gate 3 Technique Depth threshold (score {r['scores']['total']}/100 < 50; source_files={r['metrics']['source_files']}, loc={r['metrics']['total_loc']}).",
                "verified_spdx": r["verified_spdx"],
                "original_path": f"raw/{bucket}/{repo_name}",
                "quarantine_path": f"quarantine/low_depth/{bucket}__{repo_name}",
                "scores": r["scores"],
            })
            continue

        # Case 3: Passing repo -> Gate 2 Hygienic Copy into curated/
        dst_path = CURATED_DIR / bucket / repo_name
        copy_stats = copy_hygienic(src_path, dst_path, repo_name)
        curated_total_bytes += copy_stats["kept_bytes"]
        curated_total_files += copy_stats["kept_files"]
        total_stripped_binaries += copy_stats["stripped_binaries_count"]
        total_stripped_fonts += copy_stats["stripped_fonts_count"]

        lane = assign_27b_lane(r)
        techniques = (
            list(r["signals"]["shader"].keys()) +
            list(r["signals"]["scroll"].keys()) +
            list(r["signals"]["dom_vec"].keys())
        )

        entry = {
            "bucket": bucket,
            "repo": repo_name,
            "curated_path": f"curated/{bucket}/{repo_name}",
            "verified_spdx": r["verified_spdx"],
            "tier": r["tier"],
            "framework_tag": r["framework_tag"],
            "framework_directive": r["framework_directive"],
            "distillation_lane_27b": lane,
            "scores": r["scores"],
            "metrics": r["metrics"],
            "curated_stats": {
                "files": copy_stats["kept_files"],
                "disk_kb": round(copy_stats["kept_bytes"] / 1024, 1),
                "stripped_binaries": copy_stats["stripped_binaries_count"],
                "stripped_fonts": copy_stats["stripped_fonts_count"],
                "stripped_bloat_items": copy_stats["stripped_bloat_items"],
                "redacted_files": copy_stats["redacted_files_count"],
            },
            "techniques": sorted(set(techniques)),
            "key_files": r["key_files"],
            "defect_count_9b": len(r["defects"]),
        }
        corpus_index.append(entry)
        lane_map[lane].append({
            "repo": f"{bucket}/{repo_name}",
            "tier": r["tier"],
            "score": r["scores"]["total"],
            "framework_tag": r["framework_tag"],
            "framework_directive": r["framework_directive"],
            "key_files": r["key_files"][:4],
        })

    # Sort corpus_index by score descending
    corpus_index.sort(key=lambda x: (-x["scores"]["total"], x["bucket"], x["repo"]))

    # Write QUARANTINE_LEDGER.json
    q_ledger_obj = {
        "baseline_anchor": "2026-11-29",
        "total_quarantined": len(quarantine_ledger),
        "by_reason": {
            "license_violation": sum(1 for x in quarantine_ledger if x["reason_category"] == "license_violation"),
            "low_depth": sum(1 for x in quarantine_ledger if x["reason_category"] == "low_depth"),
            "duplicate": 0,
        },
        "entries": quarantine_ledger,
    }
    (MANIFESTS_DIR / "QUARANTINE_LEDGER.json").write_text(json.dumps(q_ledger_obj, indent=2), encoding="utf-8")

    # Write CORPUS_INDEX.json
    c_index_obj = {
        "baseline_anchor": "2026-11-29",
        "total_curated": len(corpus_index),
        "keep_gold_count": sum(1 for x in corpus_index if x["tier"] == "KEEP_GOLD"),
        "keep_extract_only_count": sum(1 for x in corpus_index if x["tier"] == "KEEP_EXTRACT_ONLY"),
        "framework_distribution": {
            "NATIVE_SVELTE5": sum(1 for x in corpus_index if x["framework_tag"] == "NATIVE_SVELTE5"),
            "FRAMEWORK_AGNOSTIC_TS_GLSL": sum(1 for x in corpus_index if x["framework_tag"] == "FRAMEWORK_AGNOSTIC_TS_GLSL"),
            "TRANSLATE_ONLY_REACT_OR_VUE": sum(1 for x in corpus_index if x["framework_tag"] == "TRANSLATE_ONLY_REACT_OR_VUE"),
        },
        "disk_summary": {
            "raw_before_mb": round(raw_before_bytes / (1024 * 1024), 2),
            "curated_after_mb": round(curated_total_bytes / (1024 * 1024), 2),
            "reduction_pct": round((1 - curated_total_bytes / max(1, raw_before_bytes)) * 100, 1),
            "curated_total_files": curated_total_files,
            "stripped_binaries_total": total_stripped_binaries,
            "stripped_fonts_total": total_stripped_fonts,
        },
        "duplicate_pairs_detected": analysis["duplicate_pairs"],
        "repos": corpus_index,
    }
    (MANIFESTS_DIR / "CORPUS_INDEX.json").write_text(json.dumps(c_index_obj, indent=2), encoding="utf-8")

    # Write FORGE_9B_MOTION_DEFECT_BANK.json
    defect_counts = defaultdict(int)
    for d in defect_bank:
        defect_counts[d["defect_type"]] += 1

    defect_bank_obj = {
        "baseline_anchor": "2026-11-29",
        "purpose": "Real-world motion, shader, scroll, and GPU lifecycle defects harvested with exact file/line evidence for Forge 9B Hostile Auditor training.",
        "total_defects": len(defect_bank),
        "by_defect_type": dict(sorted(defect_counts.items(), key=lambda x: -x[1])),
        "defects": defect_bank,
    }
    (MANIFESTS_DIR / "FORGE_9B_MOTION_DEFECT_BANK.json").write_text(json.dumps(defect_bank_obj, indent=2), encoding="utf-8")

    # Write DUAL_MODEL_EXTRACTION_PLAN.json
    lane_descriptions = {
        "LANE_1_SVELTE5_THRELTE_NATIVE": {
            "target_stack": "Svelte 5 Runes ($state/$derived/$effect) + Threlte 8 + LayerCake + Native Modern CSS",
            "extraction_rule": "Direct native reference. Strip any Tailwind classes in docs/examples to native CSS custom properties & @layer.",
        },
        "LANE_2_DOM_TO_WEBGL_SYNC_SCROLL": {
            "target_stack": "Svelte 5 Runes + Three.js/Curtains/Raw WebGL + Cached ResizeObserver Plane Sync + Lenis",
            "extraction_rule": "Extract plane-tracking math, scroll velocity shader uniforms, and FBO transitions; re-author React/R3F wrappers strictly in Svelte 5 runes.",
        },
        "LANE_3_SCROLL_TRANSITIONS_CHOREOGRAPHY": {
            "target_stack": "Svelte 5 Runes + Lenis + Tempus + GSAP ScrollTrigger/Flip/Motion + View Transitions + Native CSS",
            "extraction_rule": "Extract timeline curves, spring math, Lenis/Tempus RAF loops, and Flip/ViewTransition state handoffs with mandatory ctx.revert() and prefers-reduced-motion.",
        },
        "LANE_4_HIGH_FPS_DATAVIZ_MAPS": {
            "target_stack": "Svelte 5 Runes + D3/LayerCake/Deck.gl/MapLibre/uPlot/Sigma/ECharts Canvas/WebGL",
            "extraction_rule": "Extract high-FPS Canvas/WebGL rendering pipelines, spatial indices, wind-particle shaders, and fluid transitions; never copy React wrappers.",
        },
        "LANE_5_PHYSICS_SIMULATION_MATH": {
            "target_stack": "Svelte 5 Runes + Rapier WASM / Crashcat / Matter.js / Cannon-es / Verlet",
            "extraction_rule": "Extract fixed-timestep physics loops, collision/joint constraints, and deterministic stepping decoupled from variable display refresh rates.",
        },
        "LANE_6_GPU_SHADERS_FBO_PATHTRACING": {
            "target_stack": "Svelte 5 Runes + Three.js WebGPU/TSL + GLSL/WGSL + CustomShaderMaterial + BVH/Pathtracer",
            "extraction_rule": "Extract GLSL/WGSL/TSL shaders, FBO ping-pong solvers, BVH raycasting, SDF/noise primitives, and postprocessing passes with strict GPU .dispose() and DPR<=2 clamping.",
        },
        "LANE_7_VECTOR_RIVE_LOTTIE_KINETIC_TYPE": {
            "target_stack": "Svelte 5 Runes + Rive WASM / dotLottie / Flubber / OpenType / PixiJS v8 / Paper.js",
            "extraction_rule": "Extract state-machine bindings, SVG path morphing, MSDF/glyph geometry, and Canvas 2D generative systems with proper unmount cleanup.",
        },
        "LANE_8_AUDIO_REACTIVE_DSP_SHADERS": {
            "target_stack": "Svelte 5 Runes + Tone.js + Web Audio AnalyserNode FFT + GLSL Uniform Coupling",
            "extraction_rule": "Extract FFT band smoothing, beat detection, Milkdrop/Butterchurn shader presets, and AudioContext resume/teardown hygiene.",
        },
    }

    builder_lanes = []
    for lane_id, meta in lane_descriptions.items():
        items = sorted(lane_map.get(lane_id, []), key=lambda x: -x["score"])
        builder_lanes.append({
            "lane_id": lane_id,
            "target_stack": meta["target_stack"],
            "extraction_rule": meta["extraction_rule"],
            "repo_count": len(items),
            "gold_count": sum(1 for x in items if x["tier"] == "KEEP_GOLD"),
            "extract_only_count": sum(1 for x in items if x["tier"] == "KEEP_EXTRACT_ONLY"),
            "repos": items,
        })

    dual_plan = {
        "baseline_anchor": "2026-11-29",
        "forge_27b_v1_1_authoring_bank": {
            "zero_contamination_rule": "Zero React JSX/hooks, zero Tailwind utility classes, zero Svelte 4 legacy syntax (export let / $: / createEventDispatcher). All TRANSLATE_ONLY_REACT_OR_VUE repos are strictly shader/math/timing extraction sources.",
            "total_source_repos": len(corpus_index),
            "lanes": builder_lanes,
            "restraint_and_divpo_pairs": [
                {
                    "pair_id": "DIVPO_01_SCROLL_RESTRAINT",
                    "chosen": "Lenis + Tempus single RAF loop with cached ResizeObserver bounds, DPR<=2, prefers-reduced-motion fallback, and subtle editorial scroll velocity skew.",
                    "rejected": "Multiple competing RAF loops, per-frame getBoundingClientRect() layout thrashing, unclamped DPR on 3x screens, and gratuitous 3D spin on every card."
                },
                {
                    "pair_id": "DIVPO_02_GPU_LIFECYCLE",
                    "chosen": "Svelte 5 $effect creating WebGLRenderer/Threlte scene with webglcontextlost handler and deterministic teardown calling geometry/material/renderTarget/renderer.dispose().",
                    "rejected": "Orphaned WebGLRenderer and WebGLRenderTarget allocations on route change causing silent VRAM exhaustion and browser context limit crashes."
                },
                {
                    "pair_id": "DIVPO_03_SHADER_HYGIENE",
                    "chosen": "Pure TSL/GLSL procedural noise & SDF shader with clamped resolution, uniform-driven easing, and accessible DOM fallback.",
                    "rejected": "40MB unoptimized .glb + commercial .woff2 font + uncleaned ScrollTrigger + zero keyboard/reduced-motion support."
                },
                {
                    "pair_id": "DIVPO_04_DATAVIZ_PERFORMANCE",
                    "chosen": "LayerCake / Canvas / WebGL instanced data visualization sustaining 60fps for 50k+ points with clean ResizeObserver disconnect.",
                    "rejected": "50k individual SVG DOM nodes mutated inside scroll listeners causing main-thread jank."
                }
            ]
        },
        "forge_9b_hostile_auditor_bank": {
            "defect_bank_path": "manifests/FORGE_9B_MOTION_DEFECT_BANK.json",
            "total_harvested_instances": len(defect_bank),
            "audit_taxonomy": [
                {"defect_type": k, "count": v}
                for k, v in sorted(defect_counts.items(), key=lambda x: -x[1])
            ],
            "training_objective": "Train Forge 9B to emit exact file:line hostile critiques identifying GPU memory leaks, RAF leaks, unkilled ScrollTriggers, unclamped DPR, scroll layout thrashing, missing webglcontextlost handlers, uncleaned resize listeners, and missing prefers-reduced-motion guards — plus emit minimal Svelte 5 $effect remediation patches."
        }
    }
    (MANIFESTS_DIR / "DUAL_MODEL_EXTRACTION_PLAN.json").write_text(json.dumps(dual_plan, indent=2), encoding="utf-8")

    print("=== PHASE 2 EXECUTION COMPLETE ===")
    print(f"Raw before: {round(raw_before_bytes / (1024*1024), 2)} MB")
    print(f"Curated after: {round(curated_total_bytes / (1024*1024), 2)} MB ({c_index_obj['disk_summary']['reduction_pct']}% reduction)")
    print(f"Curated repos: {len(corpus_index)} (KEEP_GOLD={c_index_obj['keep_gold_count']}, KEEP_EXTRACT_ONLY={c_index_obj['keep_extract_only_count']})")
    print(f"Quarantined repos: {len(quarantine_ledger)} (license={q_ledger_obj['by_reason']['license_violation']}, low_depth={q_ledger_obj['by_reason']['low_depth']})")
    print(f"Stripped binaries: {total_stripped_binaries} | Stripped commercial/binary fonts: {total_stripped_fonts}")
    print(f"Harvested 9B defects: {len(defect_bank)}")


if __name__ == "__main__":
    main()
