#!/usr/bin/env python3
"""
Phase 1 Curation & Strict SPDX License Firewall for Forge Motion Corpus.
Merges RAW_DISCOVERY_POOL.json + verified supplemental repos, enforces the
strict 9-SPDX allowlist and size/quality hygiene, and writes:
  - manifests/DISCOVERY_MANIFEST.json
  - manifests/SKIPPED_REJECTED_LOG.json
"""
import json
import subprocess
from collections import Counter, defaultdict
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

ROOT = Path("/Users/billyribeiro/forge-motion-corpus")
MANIFESTS = ROOT / "manifests"

ALLOWED_SPDX = {
    "MIT",
    "Apache-2.0",
    "BSD-2-Clause",
    "BSD-3-Clause",
    "ISC",
    "MPL-2.0",
    "CC0-1.0",
    "Unlicense",
    "0BSD",
}

# Verified supplemental repos discovered in targeted org/search passes
SUPPLEMENTAL_REPOS = [
    ("00_studio_showcases", "darkroomengineering/aniso", "showcase", "vanilla_ts", "Darkroom Engineering ASCII creative tool"),
    ("00_studio_showcases", "darkroomengineering/spargo", "showcase", "glsl_wgsl", "Darkroom Engineering real-time GPU WebGL image dithering"),
    ("00_studio_showcases", "codrops/ScrollBasedLayoutAnimations", "showcase", "vanilla_ts", "Codrops GSAP Flip + ScrollTrigger layout animations"),
    ("00_studio_showcases", "codrops/SlideshowAnimations", "showcase", "vanilla_ts", "Codrops GSAP slideshow choreography"),
    ("00_studio_showcases", "codrops/codrops-sketches", "showcase", "vanilla_ts", "Codrops experimental creative motion sketches"),
    ("00_studio_showcases", "codrops/ScrollAnimationsGrid", "showcase", "vanilla_ts", "Codrops GSAP ScrollTrigger + Lenis image grid choreography"),
    ("01_motion_engines", "codrops/KineticTypePageTransition", "showcase", "vanilla_ts", "Codrops GSAP kinetic typography page transition"),
    ("02_scroll_transitions", "craftedbygc/taxi", "canonical", "vanilla_ts", "Taxi.js (@unseenco/taxi) lightweight PJAX page transitions"),
    ("02_scroll_transitions", "bramus/sda-utilities", "showcase", "vanilla_ts", "Bramus CSS Scroll-Driven Animations utilities"),
    ("02_scroll_transitions", "flackr/scroll-timeline", "showcase", "vanilla_ts", "W3C/Chrome CSS Scroll-Driven Animations polyfill & demos"),
    ("02_scroll_transitions", "codrops/astro-shop-view-transitions", "showcase", "vanilla_ts", "Codrops View Transitions API shop showcase"),
    ("03_3d_webgl_webgpu", "splinetool/r3f-spline", "showcase", "react_r3f", "Spline runtime loader for Three.js / R3F"),
    ("04_shaders_postfx", "stackgl/glsl-noise", "showcase", "glsl_wgsl", "MIT GLSL Ashima simplex/classic/curl noise modules (LYGIA permissive replacement)"),
    ("04_shaders_postfx", "stackgl/glsl-easings", "showcase", "glsl_wgsl", "MIT GLSL easing functions for shaders"),
    ("06_2d_canvas_creative", "williamngan/pts", "showcase", "vanilla_ts", "Pts.js Apache-2.0 creative coding & generative canvas library (p5.js permissive complement)"),
    ("07_physics_math", "darkroomengineering/elastica", "showcase", "react_r3f", "Darkroom Engineering 2D rigid body collision physics engine"),
    ("08_vector_rive_svg_type", "rive-app/rive-react", "canonical", "react_r3f", "Rive React runtime & state machine examples"),
    ("08_vector_rive_svg_type", "codrops/GooeyTextHoverEffect", "showcase", "vanilla_ts", "Codrops SVG feTurbulence/feDisplacementMap gooey text hover"),
    ("08_vector_rive_svg_type", "codrops/ScrollBlurTypography", "showcase", "vanilla_ts", "Codrops scroll-linked blur typography animations"),
    ("08_vector_rive_svg_type", "codrops/CircularTextEffect", "showcase", "vanilla_ts", "Codrops circular SVG kinetic typography"),
    ("08_vector_rive_svg_type", "codrops/OnScrollTypographyAnimations", "showcase", "vanilla_ts", "Codrops GSAP ScrollTrigger on-scroll kinetic typography"),
]

# Forensically verified LICENSE file overrides for GitHub NOASSERTION / monorepo nested LICENSE
VERIFIED_LICENSE_OVERRIDES = {
    "popmotion/popmotion": ("MIT", "Verified MIT in packages/popmotion/LICENSE.md"),
    "pmndrs/uikit": ("MIT", "Verified MIT text in root LICENSE"),
    "maplibre/maplibre-gl-js": ("BSD-3-Clause", "Verified BSD-3-Clause in LICENSE.txt and package.json"),
    "d3/d3-geo": ("ISC", "Verified ISC in root LICENSE and package.json"),
    "paperjs/paper.js": ("MIT", "Verified MIT in root LICENSE.txt and package.json"),
    "konvajs/konva": ("MIT", "Verified MIT in root LICENSE and package.json"),
    "subprotocol/verlet-js": ("MIT", "Verified MIT text in root LICENSE"),
    "bradley/blotter": ("MIT", "Verified MIT in root LICENSE and package.json"),
    "sakitam-fdd/wind-layer": ("MIT", "Verified MIT in root LICENSE and package.json"),
}

# Explicit hard-rejects with verified forensic reasons (even if NOASSERTION or None)
EXPLICIT_LICENSE_REJECTS = {
    "greensock/gsap": ("LICENSE_CUSTOM_PROPRIETARY", "Custom commercial/standard license ('Standard no charge license: https://gsap.com/standard-license'), not an allowed SPDX license"),
    "patriciogonzalezvivo/lygia": ("LICENSE_CUSTOM_PROPRIETARY", "Prosperity Public License 3.0.0 (non-commercial / source-available), not an allowed SPDX license"),
    "pmndrs/postprocessing": ("LICENSE_NOT_IN_ALLOWLIST", "Zlib license is not in the strict 9-SPDX allowlist"),
    "kripken/ammo.js": ("LICENSE_NOT_IN_ALLOWLIST", "Zlib license is not in the strict 9-SPDX allowlist"),
    "processing/p5.js": ("LICENSE_COPYLEFT", "LGPL-2.1 copyleft license is strictly prohibited"),
    "hvianna/audiomotion-analyzer": ("LICENSE_COPYLEFT", "AGPL-3.0 copyleft license is strictly prohibited"),
    "oframe/ogl": ("LICENSE_MISSING_FILE", "No LICENSE file present in repository tree (only package.json license field)"),
    "metafizzy/zdog": ("LICENSE_MISSING_FILE", "No LICENSE file present in repository tree (only package.json license field)"),
    "lukepeavey/splittype": ("LICENSE_MISSING_FILE", "No LICENSE file present in repository tree (only package.json license field)"),
    "brunosimon/my-room-in-3d": ("LICENSE_MISSING_FILE", "Marked UNLICENSED in package.json with no LICENSE file"),
}

# Sparse checkout rules for repos > 350,000 KB (or huge monorepos)
SPARSE_PATHS = {
    "mrdoob/three.js": ["src", "examples", "LICENSE", "package.json"],
    "babylonjs/babylon.js": ["packages/dev/core/src", "packages/dev/materials/src", "packages/dev/postProcesses/src", "LICENSE.md", "package.json"],
    "playcanvas/engine": ["src", "examples/src", "LICENSE", "package.json"],
    "threlte/threlte": ["packages", "apps/docs/src/examples", "LICENSE", "package.json"],
    "motiondivision/motion": ["packages", "LICENSE.md", "package.json"],
    "pmndrs/react-spring": ["packages", "demo/src", "LICENSE", "package.json"],
    "gkjohnson/three-gpu-pathtracer": ["src", "example", "LICENSE", "package.json"],
    "visgl/deck.gl": ["modules", "examples", "LICENSE", "package.json"],
    "maplibre/maplibre-gl-js": ["src", "test/examples", "LICENSE.txt", "package.json"],
    "tsparticles/tsparticles": ["engine/src", "bundles", "plugins", "LICENSE", "package.json"],
    "airbnb/lottie-web": ["player/js", "demo", "LICENSE.md", "package.json"],
    "sveltejs/svelte": ["packages/svelte/src/motion", "packages/svelte/src/transition", "packages/svelte/src/animate", "LICENSE.md", "package.json"],
}

# Known junk / non-web / Android / awesome-list / irrelevant search hits to filter out
EXPLICIT_QUALITY_REJECTS = {
    "lusionltd/oryzo-1": "Joke coaster-model repo, not web motion/WebGL",
    "darkroomengineering/cc-settings": "IDE/agent settings config repo, not motion code",
    "googlecloudplatform/microservices-demo": "Kubernetes microservices demo, off-topic",
    "deepjavalibrary/djl-demo": "Java deep learning demo, off-topic",
    "typicode/demo": "JSON Server placeholder demo, off-topic",
    "hashlips/generative-art-node": "NFT image-layer compositor, not motion/creative-coding engineering",
    "hashlips/generative-art-opensource": "NFT image-layer compositor, not motion/creative-coding engineering",
    "jacbz/lofi": "ML audio generator rather than audio-reactive WebGL/canvas visualizer",
    "crossgl/crosstl": "Shader cross-compiler toolchain, outside creative shader authoring scope",
    "spite/shadereditorextension": "Browser DevTools extension rather than shader technique repo",
}

JUNK_PATTERNS = [
    "awesome-",
    "showcaseview",
    "android",
    "flutter",
    "swift",
    "ios",
    "unity",
    "unreal",
    "tutorial",
    "cheatsheet",
    "roadmap",
    "course",
    "interview",
    "ezaudio",
    "glava",
    "cava",
    "projectm",
    "milkdrop",
]

MAX_SIZE_KB = 350_000
MAX_PER_BUCKET = 18  # Canonical + 5-12 elite showcases


def fetch_repo(full_name: str):
    r = subprocess.run(["gh", "api", f"repos/{full_name}"], capture_output=True, text=True, timeout=25)
    if r.returncode != 0:
        return None
    d = json.loads(r.stdout)
    return d if "full_name" in d else None


def extract_meta(item: dict, bucket: str, tier: str, fw: str, notes: str):
    lic = item.get("license") or {}
    return {
        "full_name": item["full_name"],
        "bucket": bucket,
        "tier": tier,
        "framework_hint": fw,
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


def is_junk(c: dict) -> str | None:
    fn = c["full_name"].lower()
    if fn in EXPLICIT_QUALITY_REJECTS:
        return EXPLICIT_QUALITY_REJECTS[fn]
    desc = (c.get("description") or "").lower()
    lang = (c.get("language") or "").lower()
    # Non-web native-only languages (unless glsl/wgsl/rust-wasm rapier)
    if c["tier"] != "canonical" and lang in ("java", "kotlin", "swift", "objective-c", "c#", "dart", "php", "ruby", "python", "c", "c++"):
        if not any(k in desc for k in ("webgl", "webgpu", "wasm", "glsl", "wgsl", "three.js", "threejs", "canvas", "shader")):
            return f"Non-web primary language ({c['language']}) outside web motion/WebGL scope"
    for pat in JUNK_PATTERNS:
        if pat in fn or (pat in ("awesome-", "tutorial", "course", "cheatsheet") and pat in desc):
            if c["tier"] != "canonical":
                return f"Filtered out non-code/mobile/list/tutorial repo matching '{pat}'"
    if c.get("fork") and c["tier"] != "canonical":
        return "Forked repository excluded in favor of upstream originals"
    return None


def main():
    raw = json.loads((MANIFESTS / "RAW_DISCOVERY_POOL.json").read_text())
    pool = {c["full_name"].lower(): c for c in raw["candidates"]}

    print(f"Loaded {len(pool)} candidates from RAW_DISCOVERY_POOL.json")
    print(f"Fetching {len(SUPPLEMENTAL_REPOS)} supplemental verified repos...")

    with ThreadPoolExecutor(max_workers=12) as ex:
        futs = {ex.submit(fetch_repo, fn): (b, fn, t, fw, n) for b, fn, t, fw, n in SUPPLEMENTAL_REPOS}
        for fut in as_completed(futs):
            b, fn, t, fw, n = futs[fut]
            data = fut.result()
            if data:
                key = data["full_name"].lower()
                pool[key] = extract_meta(data, b, t, fw, n)
            else:
                print(f"  WARN: Supplemental repo not found: {fn}")

    print(f"Total merged candidate pool: {len(pool)}")

    approved_by_bucket = defaultdict(list)
    rejected = []

    for key, c in sorted(pool.items(), key=lambda kv: (kv[1]["bucket"], 0 if kv[1]["tier"] == "canonical" else 1, -kv[1]["stargazers_count"])):
        # 1. Explicit forensic license rejects
        if key in EXPLICIT_LICENSE_REJECTS:
            cat, reason = EXPLICIT_LICENSE_REJECTS[key]
            rejected.append({**c, "rejection_category": cat, "rejection_reason": reason})
            continue

        # 2. License firewall check
        spdx = c["spdx_id"]
        lic_note = None
        if key in VERIFIED_LICENSE_OVERRIDES:
            spdx, lic_note = VERIFIED_LICENSE_OVERRIDES[key]
            c["verified_spdx_id"] = spdx
            c["license_verification_note"] = lic_note
        elif spdx in ALLOWED_SPDX:
            c["verified_spdx_id"] = spdx
            c["license_verification_note"] = f"GitHub API verified SPDX: {spdx}"
        else:
            if spdx is None:
                cat = "LICENSE_MISSING_FILE"
                reason = "No SPDX license file detected by GitHub API (unlicensed / All Rights Reserved)"
            elif any(spdx.startswith(p) for p in ("GPL", "AGPL", "LGPL", "SSPL")):
                cat = "LICENSE_COPYLEFT"
                reason = f"Copyleft license '{spdx}' is strictly prohibited"
            elif spdx == "NOASSERTION":
                cat = "LICENSE_NOASSERTION_UNVERIFIED"
                reason = "GitHub returned NOASSERTION (custom/ambiguous license not in verified permissive allowlist)"
            else:
                cat = "LICENSE_NOT_IN_ALLOWLIST"
                reason = f"License '{spdx}' is not in the strict 9-SPDX allowlist"
            rejected.append({**c, "rejection_category": cat, "rejection_reason": reason})
            continue

        # 3. Quality / domain relevance filter
        junk_reason = is_junk(c)
        if junk_reason:
            rejected.append({**c, "rejection_category": "QUALITY_FILTER", "rejection_reason": junk_reason})
            continue

        # 4. Size firewall check (>350,000 KB requires explicit sparse checkout)
        if key in SPARSE_PATHS:
            c["clone_mode"] = "sparse"
            c["sparse_paths"] = SPARSE_PATHS[key]
        elif c["size_kb"] > MAX_SIZE_KB:
            rejected.append({
                **c,
                "rejection_category": "SIZE_EXCEEDED",
                "rejection_reason": f"Repository size {c['size_kb']} KB exceeds 350,000 KB limit without canonical sparse-checkout rule",
            })
            continue
        else:
            c["clone_mode"] = "shallow"
            c["sparse_paths"] = []

        approved_by_bucket[c["bucket"]].append(c)

    # Cap showcases per bucket to keep corpus elite (~115-135 repos) while keeping 100% of canonicals
    final_approved = []
    for bucket in sorted(approved_by_bucket.keys()):
        items = approved_by_bucket[bucket]
        canonicals = [x for x in items if x["tier"] == "canonical"]
        showcases = [x for x in items if x["tier"] != "canonical"]
        # Sort showcases by stars desc
        showcases.sort(key=lambda x: -x["stargazers_count"])
        keep_showcases = showcases[: max(6, MAX_PER_BUCKET - len(canonicals))]
        dropped = showcases[len(keep_showcases):]
        for d in dropped:
            rejected.append({
                **d,
                "rejection_category": "BUCKET_CAP",
                "rejection_reason": f"Exceeded elite bucket cap ({MAX_PER_BUCKET}); lower star rank than selected showcases",
            })
        bucket_final = canonicals + keep_showcases
        for item in bucket_final:
            owner, repo = item["full_name"].split("/", 1)
            item["target_dir"] = f"raw/{bucket}/{owner}__{repo}"
        final_approved.extend(bucket_final)

    manifest = {
        "schema_version": "1.0",
        "baseline_anchor": "2026-11-29",
        "allowed_spdx": sorted(ALLOWED_SPDX),
        "total_approved": len(final_approved),
        "counts_by_bucket": dict(sorted(Counter(x["bucket"] for x in final_approved).items())),
        "counts_by_spdx": dict(sorted(Counter(x["verified_spdx_id"] for x in final_approved).items())),
        "counts_by_framework": dict(sorted(Counter(x["framework_hint"] for x in final_approved).items())),
        "repositories": final_approved,
    }
    (MANIFESTS / "DISCOVERY_MANIFEST.json").write_text(json.dumps(manifest, indent=2))

    reject_log = {
        "schema_version": "1.0",
        "baseline_anchor": "2026-11-29",
        "total_rejected": len(rejected),
        "counts_by_category": dict(sorted(Counter(x["rejection_category"] for x in rejected).items())),
        "rejected_candidates": rejected,
    }
    (MANIFESTS / "SKIPPED_REJECTED_LOG.json").write_text(json.dumps(reject_log, indent=2))

    print("\n=== CURATION SUMMARY ===")
    print(f"Approved: {len(final_approved)}")
    print(f"Rejected: {len(rejected)}")
    print("\nApproved by bucket:")
    for b, cnt in manifest["counts_by_bucket"].items():
        can = sum(1 for x in final_approved if x["bucket"] == b and x["tier"] == "canonical")
        shw = cnt - can
        print(f"  {b}: {cnt} total ({can} canonical, {shw} showcase)")
    print("\nApproved by SPDX:", manifest["counts_by_spdx"])
    print("Rejected by category:", reject_log["counts_by_category"])


if __name__ == "__main__":
    main()
