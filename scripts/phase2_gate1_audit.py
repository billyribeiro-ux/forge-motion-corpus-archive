#!/usr/bin/env python3
"""
Phase 2 — Gate 1: Hard License, IP & Secret Firewall Audit
Zero-trust on-disk verification of every repository in raw/.
"""
import os
import re
import json
import pathlib
from collections import defaultdict

ROOT = pathlib.Path("/Users/billyribeiro/forge-motion-corpus")
RAW_DIR = ROOT / "raw"
OUT_JSON = ROOT / "scripts" / "gate1_findings.json"

ALLOWED_SPDX = {
    "MIT", "Apache-2.0", "BSD-2-Clause", "BSD-3-Clause",
    "ISC", "MPL-2.0", "CC0-1.0", "Unlicense", "0BSD"
}

CODE_EXTS = {
    ".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".svelte",
    ".glsl", ".vert", ".frag", ".wgsl", ".css", ".scss", ".html", ".vue"
}

FONT_EXTS = {".otf", ".ttf", ".woff", ".woff2", ".eot"}
MEDIA_EXTS = {".glb", ".gltf", ".fbx", ".hdr", ".exr", ".mp4", ".mov", ".webm", ".mp3", ".wav", ".psd", ".blend"}

SECRET_PATTERNS = [
    ("AWS_ACCESS_KEY", re.compile(r"\bAKIA[0-9A-Z]{16}\b")),
    ("GITHUB_TOKEN", re.compile(r"\b(?:ghp_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{82})\b")),
    ("GOOGLE_API_KEY", re.compile(r"\bAIza[0-9A-Za-z\-_]{35}\b")),
    ("STRIPE_LIVE_KEY", re.compile(r"\bsk_live_[0-9a-zA-Z]{24,}\b")),
    ("OPENAI_KEY", re.compile(r"\bsk-(?:proj-)?[A-Za-z0-9\-_]{32,}\b")),
    ("SLACK_TOKEN", re.compile(r"\bxox[baprs]-[0-9A-Za-z\-]{10,}\b")),
    ("MAPBOX_SECRET", re.compile(r"\bsk\.eyJ[A-Za-z0-9\-_]{30,}\b")),
    ("MAPBOX_PUBLIC", re.compile(r"\bpk\.eyJ[A-Za-z0-9\-_]{30,}\b")),
    ("PRIVATE_KEY_BLOCK", re.compile(r"-----BEGIN (?:RSA |EC |DSA |OPENSSH )?PRIVATE KEY-----")),
]

HEADER_COPYLEFT_RE = re.compile(
    r"(GNU General Public License|GNU Lesser General Public License|GNU Affero General Public License|"
    r"\bGPL[- ]?v?[23]\b|\bAGPL[- ]?v?[23]\b|\bLGPL[- ]?v?[23]\b|"
    r"Club GreenSock|greensock\.com/club|This is a special trial version|"
    r"Prosperity Public License|Commons Clause|CC-BY-NC)",
    re.IGNORECASE
)

SKIP_DIRS = {".git", "node_modules", ".next", ".svelte-kit"}


def classify_license_text(text: str) -> str:
    t = text.strip()
    tl = t.lower()
    if not t:
        return "EMPTY"
    # Check copyleft / disallowed first
    if "gnu affero general public license" in tl:
        return "AGPL"
    if "gnu lesser general public license" in tl or "gnu library general public license" in tl:
        return "LGPL"
    if "gnu general public license" in tl and "exception" not in tl[:600]:
        return "GPL"
    if "prosperity public license" in tl:
        return "PROSPERITY_NONCOMMERCIAL"
    if "creative commons attribution-noncommercial" in tl or "cc-by-nc" in tl:
        return "CC-BY-NC"
    if "greensock" in tl and ("standard 'no charge'" in tl or "club" in tl or "commercial license" in tl):
        return "GREENSOCK_PROPRIETARY"
    if "zlib" in tl and "altered source versions must be plainly marked" in tl:
        return "Zlib"

    # Check allowed permissive licenses
    if "permission is hereby granted, free of charge" in tl or ("the mit license" in tl and "without restriction" in tl):
        return "MIT"
    if "apache license" in tl and ("version 2.0" in tl or "version 2," in tl):
        return "Apache-2.0"
    if "mozilla public license" in tl and "2.0" in tl:
        return "MPL-2.0"
    if "cc0 1.0 universal" in tl or "creative commons zero" in tl or "public domain dedication" in tl:
        return "CC0-1.0"
    if "this is free and unencumbered software released into the public domain" in tl:
        return "Unlicense"
    if "permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted" in tl:
        if "provided that the above copyright notice" in tl:
            return "ISC"
        return "0BSD"
    if "redistribution and use in source and binary forms" in tl:
        if "neither the name of" in tl or "nor the names of its contributors" in tl:
            return "BSD-3-Clause"
        return "BSD-2-Clause"
    if "mit license" in tl and len(t) < 2500:
        return "MIT"
    if "all rights reserved" in tl and "permission is hereby granted" not in tl and "redistribution" not in tl:
        return "ALL_RIGHTS_RESERVED"
    return "UNKNOWN"


def normalize_pkg_license(val) -> str:
    if isinstance(val, dict):
        val = val.get("type", "")
    if isinstance(val, list):
        val = " OR ".join(str(x.get("type", x) if isinstance(x, dict) else x) for x in val)
    if not val:
        return ""
    s = str(val).strip()
    mapping = {
        "MIT": "MIT",
        "mit": "MIT",
        "Apache-2.0": "Apache-2.0",
        "Apache 2.0": "Apache-2.0",
        "APACHE-2.0": "Apache-2.0",
        "BSD-3-Clause": "BSD-3-Clause",
        "BSD-2-Clause": "BSD-2-Clause",
        "BSD": "BSD-3-Clause",
        "ISC": "ISC",
        "MPL-2.0": "MPL-2.0",
        "CC0-1.0": "CC0-1.0",
        "Unlicense": "Unlicense",
        "0BSD": "0BSD",
    }
    return mapping.get(s, s)


def audit_repo(bucket: str, repo_dir: pathlib.Path) -> dict:
    repo_name = repo_dir.name
    license_files = []
    pkg_licenses = []
    header_flags = []
    env_files = []
    secret_hits = []
    fonts = []
    media_files = []
    gsap_club_hits = []

    for root, dirs, files in os.walk(repo_dir):
        dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
        rel_root = pathlib.Path(root).relative_to(repo_dir)
        depth = len(rel_root.parts)

        for fname in files:
            fpath = pathlib.Path(root) / fname
            rel_path = str(fpath.relative_to(repo_dir))
            fl = fname.lower()
            ext = fpath.suffix.lower()

            # License files (root or depth <= 2)
            if depth <= 2 and (fl.startswith("license") or fl.startswith("copying") or fl == "unlicense"):
                try:
                    txt = fpath.read_text(encoding="utf-8", errors="ignore")
                    detected = classify_license_text(txt)
                    license_files.append({
                        "path": rel_path,
                        "detected": detected,
                        "size": len(txt),
                        "snippet": txt[:200].replace("\n", " ")
                    })
                except Exception as e:
                    license_files.append({"path": rel_path, "detected": f"READ_ERR:{e}"})

            # package.json
            if fname == "package.json" and depth <= 2:
                try:
                    pkg = json.loads(fpath.read_text(encoding="utf-8", errors="ignore"))
                    lic = normalize_pkg_license(pkg.get("license") or pkg.get("licenses"))
                    if lic:
                        pkg_licenses.append({"path": rel_path, "license": lic})
                except Exception:
                    pass

            # .env or private key files
            if fl == ".env" or (fl.startswith(".env.") and not fl.endswith((".example", ".sample", ".template", ".dist"))):
                env_files.append(rel_path)
            if ext in {".pem", ".key", ".p12", ".pfx"} or fl in {"id_rsa", "id_ed25519"}:
                env_files.append(rel_path)

            # Fonts
            if ext in FONT_EXTS:
                fonts.append({"path": rel_path, "size_kb": round(fpath.stat().st_size / 1024, 1)})

            # Heavy/media assets
            if ext in MEDIA_EXTS:
                media_files.append({"path": rel_path, "ext": ext, "size_kb": round(fpath.stat().st_size / 1024, 1)})

            # Skip huge files > 2MB for text scanning
            try:
                fsize = fpath.stat().st_size
            except OSError:
                continue
            if fsize > 2 * 1024 * 1024:
                continue

            if ext in CODE_EXTS or fname in {".env", ".env.local"}:
                try:
                    content = fpath.read_text(encoding="utf-8", errors="ignore")
                except Exception:
                    continue

                # Top-of-file header scan (first 35 lines)
                head = "\n".join(content.splitlines()[:35])
                m = HEADER_COPYLEFT_RE.search(head)
                if m:
                    # Ignore comments merely mentioning GPL in license dual-licensing or docs
                    header_flags.append({
                        "path": rel_path,
                        "match": m.group(0),
                        "context": head[max(0, m.start()-40):min(len(head), m.end()+60)].replace("\n", " ")
                    })

                # Check for bundled GSAP Club plugins (actual vendored files, not imports)
                if any(k in fl for k in ("splittext", "morphsvg", "drawsvg", "scrollsmoother", "inertiaplugin", "gsap-bonus")):
                    if "greensock" in content.lower()[:2000]:
                        gsap_club_hits.append(rel_path)

                # Secret scan (skip lockfiles/tests/fixtures if obvious placeholder)
                for sname, srx in SECRET_PATTERNS:
                    for sm in srx.finditer(content):
                        val = sm.group(0)
                        if "example" in val.lower() or "your_" in val.lower() or "xxxx" in val.lower() or "0000000" in val:
                            continue
                        # Find line number
                        lineno = content[:sm.start()].count("\n") + 1
                        secret_hits.append({
                            "type": sname,
                            "path": rel_path,
                            "line": lineno,
                            "redacted": val[:10] + "..." + val[-4:]
                        })
                        if len(secret_hits) >= 20:
                            break

    # Determine primary verified SPDX
    root_lics = [lf for lf in license_files if "/" not in lf["path"]]
    primary_candidates = root_lics if root_lics else license_files
    verified_spdx = "MISSING"
    if primary_candidates:
        # Prefer allowed SPDX if root has one
        allowed_found = [lf["detected"] for lf in primary_candidates if lf["detected"] in ALLOWED_SPDX]
        disallowed_found = [lf["detected"] for lf in primary_candidates if lf["detected"] not in ALLOWED_SPDX and lf["detected"] != "UNKNOWN"]
        if disallowed_found and not allowed_found:
            verified_spdx = disallowed_found[0]
        elif allowed_found:
            verified_spdx = allowed_found[0]
        else:
            verified_spdx = primary_candidates[0]["detected"]

    return {
        "bucket": bucket,
        "repo": repo_name,
        "verified_spdx": verified_spdx,
        "spdx_allowed": verified_spdx in ALLOWED_SPDX,
        "license_files": license_files,
        "pkg_licenses": pkg_licenses,
        "header_flags_count": len(header_flags),
        "header_flags_sample": header_flags[:10],
        "gsap_club_hits": gsap_club_hits,
        "env_files": env_files,
        "secret_hits_count": len(secret_hits),
        "secret_hits": secret_hits[:10],
        "fonts_count": len(fonts),
        "fonts_sample": fonts[:10],
        "media_count": len(media_files),
        "media_total_kb": round(sum(m["size_kb"] for m in media_files), 1),
    }


def main():
    results = []
    for bucket_dir in sorted(RAW_DIR.iterdir()):
        if not bucket_dir.is_dir():
            continue
        for repo_dir in sorted(bucket_dir.iterdir()):
            if not repo_dir.is_dir():
                continue
            res = audit_repo(bucket_dir.name, repo_dir)
            results.append(res)

    OUT_JSON.write_text(json.dumps(results, indent=2), encoding="utf-8")

    # Summary print
    total = len(results)
    not_allowed = [r for r in results if not r["spdx_allowed"]]
    with_headers = [r for r in results if r["header_flags_count"] > 0]
    with_envs = [r for r in results if r["env_files"]]
    with_secrets = [r for r in results if r["secret_hits_count"] > 0]
    with_gsap_club = [r for r in results if r["gsap_club_hits"]]
    with_fonts = [r for r in results if r["fonts_count"] > 0]

    print(f"Total repos audited: {total}")
    print(f"SPDX NOT ALLOWED / UNKNOWN / MISSING: {len(not_allowed)}")
    for r in not_allowed:
        print(f"  [LIC] {r['bucket']}/{r['repo']} -> {r['verified_spdx']} | files: {[(x['path'], x['detected']) for x in r['license_files']]} | pkg: {r['pkg_licenses'][:2]}")

    print(f"\nHeader copyleft/proprietary flags: {len(with_headers)} repos")
    for r in with_headers:
        print(f"  [HDR] {r['bucket']}/{r['repo']} ({r['header_flags_count']} hits) -> {r['header_flags_sample'][:2]}")

    print(f"\nVendored GSAP Club hits: {len(with_gsap_club)}")
    for r in with_gsap_club:
        print(f"  [GSAP] {r['bucket']}/{r['repo']} -> {r['gsap_club_hits']}")

    print(f"\nEnv / Key files: {len(with_envs)} repos")
    for r in with_envs:
        print(f"  [ENV] {r['bucket']}/{r['repo']} -> {r['env_files']}")

    print(f"\nSecret hits: {len(with_secrets)} repos")
    for r in with_secrets:
        print(f"  [SEC] {r['bucket']}/{r['repo']} ({r['secret_hits_count']} hits) -> {r['secret_hits'][:3]}")

    print(f"\nRepos with font files: {len(with_fonts)}")


if __name__ == "__main__":
    main()
