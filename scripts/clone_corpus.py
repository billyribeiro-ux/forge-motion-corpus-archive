#!/usr/bin/env python3
"""
Phase 1 Resilient Parallel Cloner for Forge Motion Corpus.
Clones all approved repositories from manifests/DISCOVERY_MANIFEST.json into
raw/<bucket>/<owner>__<repo> using GIT_LFS_SKIP_SMUDGE=1 --depth 1 --single-branch
(and --filter=blob:none --sparse for large canonical monorepos).
Records exact commit SHA, disk footprint, file count, and post-clone LICENSE check
in manifests/DOWNLOAD_LEDGER.json.
"""
import json
import os
import shutil
import subprocess
import time
from collections import Counter
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

ROOT = Path("/Users/billyribeiro/forge-motion-corpus")
MANIFESTS = ROOT / "manifests"

ENV = os.environ.copy()
ENV["GIT_LFS_SKIP_SMUDGE"] = "1"
ENV["GIT_TERMINAL_PROMPT"] = "0"


def run_git(args: list[str], cwd: Path | None = None, timeout: int = 180):
    return subprocess.run(
        ["git"] + args,
        cwd=str(cwd) if cwd else None,
        env=ENV,
        capture_output=True,
        text=True,
        timeout=timeout,
    )


def dir_stats(path: Path):
    # Disk usage via du -sk
    r = subprocess.run(["du", "-sk", str(path)], capture_output=True, text=True)
    disk_kb = int(r.stdout.split()[0]) if r.returncode == 0 and r.stdout.strip() else 0

    file_count = 0
    license_files = []
    for root_dir, dirs, files in os.walk(path):
        if ".git" in dirs:
            dirs.remove(".git")
        for f in files:
            file_count += 1
            fl = f.lower()
            if "license" in fl or "licence" in fl or "copying" in fl or "unlicense" in fl:
                rel = os.path.relpath(os.path.join(root_dir, f), path)
                if len(license_files) < 5:
                    license_files.append(rel)
    return disk_kb, file_count, license_files


def clone_one(entry: dict):
    target = ROOT / entry["target_dir"]
    target.parent.mkdir(parents=True, exist_ok=True)
    url = entry["clone_url"]
    mode = entry["clone_mode"]
    t0 = time.time()

    try:
        already_cloned = (target / ".git").is_dir()
        if not already_cloned:
            if target.exists():
                shutil.rmtree(target)
            if mode == "sparse":
                r = run_git(
                    ["clone", "--depth", "1", "--single-branch", "--filter=blob:none", "--sparse", url, str(target)],
                    timeout=240,
                )
                if r.returncode != 0:
                    return {**entry, "clone_status": "FAILED", "error": r.stderr.strip()[-400:], "elapsed_sec": round(time.time() - t0, 2)}
                # In cone mode, root files (LICENSE, package.json) are included automatically.
                # Pass only directory paths (filter out root files like LICENSE / package.json).
                dirs = [p for p in entry.get("sparse_paths", []) if not p.startswith("LICENSE") and p != "package.json"]
                if dirs:
                    r2 = run_git(["sparse-checkout", "set"] + dirs, cwd=target, timeout=180)
                    if r2.returncode != 0:
                        return {**entry, "clone_status": "FAILED", "error": f"sparse-checkout failed: {r2.stderr.strip()[-300:]}", "elapsed_sec": round(time.time() - t0, 2)}
            else:
                r = run_git(
                    ["clone", "--depth", "1", "--single-branch", url, str(target)],
                    timeout=180,
                )
                if r.returncode != 0:
                    return {**entry, "clone_status": "FAILED", "error": r.stderr.strip()[-400:], "elapsed_sec": round(time.time() - t0, 2)}

        sha_res = run_git(["rev-parse", "HEAD"], cwd=target, timeout=20)
        sha = sha_res.stdout.strip() if sha_res.returncode == 0 else None
        disk_kb, file_count, lic_files = dir_stats(target)
        return {
            "full_name": entry["full_name"],
            "bucket": entry["bucket"],
            "tier": entry["tier"],
            "framework_hint": entry["framework_hint"],
            "verified_spdx_id": entry["verified_spdx_id"],
            "clone_mode": mode,
            "sparse_paths": entry.get("sparse_paths", []),
            "target_dir": entry["target_dir"],
            "clone_status": "CLONED",
            "commit_sha": sha,
            "disk_kb": disk_kb,
            "file_count": file_count,
            "license_files_found": lic_files,
            "elapsed_sec": round(time.time() - t0, 2),
        }
    except Exception as e:
        return {
            "full_name": entry["full_name"],
            "bucket": entry["bucket"],
            "tier": entry["tier"],
            "framework_hint": entry["framework_hint"],
            "verified_spdx_id": entry["verified_spdx_id"],
            "clone_mode": mode,
            "target_dir": entry["target_dir"],
            "clone_status": "FAILED",
            "error": str(e),
            "elapsed_sec": round(time.time() - t0, 2),
        }


def main():
    manifest = json.loads((MANIFESTS / "DISCOVERY_MANIFEST.json").read_text())
    repos = manifest["repositories"]
    print(f"Starting parallel clone of {len(repos)} approved repos (max_workers=10)...")
    t_start = time.time()

    results = []
    done = 0
    with ThreadPoolExecutor(max_workers=10) as ex:
        futs = {ex.submit(clone_one, r): r for r in repos}
        for fut in as_completed(futs):
            res = fut.result()
            results.append(res)
            done += 1
            if res["clone_status"] != "CLONED" or done % 20 == 0 or done == len(repos):
                status = res["clone_status"]
                extra = f"{res.get('disk_kb', 0)} KB, {res.get('file_count', 0)} files" if status == "CLONED" else res.get("error", "")[:100]
                print(f"  [{done}/{len(repos)}] {status} {res['full_name']} ({extra})", flush=True)

    results.sort(key=lambda x: (x["bucket"], x["full_name"].lower()))
    cloned = [r for r in results if r["clone_status"] == "CLONED"]
    failed = [r for r in results if r["clone_status"] != "CLONED"]
    total_disk_kb = sum(r.get("disk_kb", 0) for r in cloned)
    total_files = sum(r.get("file_count", 0) for r in cloned)

    ledger = {
        "schema_version": "1.0",
        "baseline_anchor": "2026-11-29",
        "total_attempted": len(repos),
        "total_cloned": len(cloned),
        "total_failed": len(failed),
        "total_disk_kb": total_disk_kb,
        "total_disk_mb": round(total_disk_kb / 1024, 2),
        "total_disk_gb": round(total_disk_kb / (1024 * 1024), 3),
        "total_files": total_files,
        "elapsed_sec": round(time.time() - t_start, 2),
        "counts_by_bucket": dict(sorted(Counter(r["bucket"] for r in cloned).items())),
        "entries": results,
    }
    out_path = MANIFESTS / "DOWNLOAD_LEDGER.json"
    out_path.write_text(json.dumps(ledger, indent=2))
    print(f"\nDONE in {ledger['elapsed_sec']}s! Cloned: {len(cloned)}/{len(repos)}, Failed: {len(failed)}, Total Disk: {ledger['total_disk_mb']} MB ({ledger['total_disk_gb']} GB), Total Files: {total_files}")
    if failed:
        print("FAILED REPOS:")
        for f in failed:
            print(" ", f["full_name"], "->", f.get("error"))


if __name__ == "__main__":
    main()
