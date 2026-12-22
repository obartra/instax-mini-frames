#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Fast parallel CI & pre-push verification runner.

Runs fast static/hygiene/dead-code checks first (< 1 s fail-fast), runs the one
in-place mutation test (`test_shared_backs.py`) in isolation so it can never
race with readers, and then fans out all remaining read-only verifiers and unit
test modules across CPU cores.
"""
import argparse
from concurrent.futures import ThreadPoolExecutor, as_completed
import os
from pathlib import Path
import subprocess
import sys
import time

ROOT = Path(__file__).resolve().parents[1]

# Test modules that temporarily mutate tracked repo files inside try/finally
# and must therefore run isolated from concurrent read-only checks.
ISOLATED_TESTS = frozenset({"test_shared_backs.py"})


def _run(label: str, cmd: list[str]) -> tuple[str, int, float, str]:
    t0 = time.monotonic()
    proc = subprocess.run(
        cmd,
        cwd=ROOT,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        text=True,
    )
    return label, proc.returncode, time.monotonic() - t0, proc.stdout


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--source-repo",
        type=Path,
        help="Optional checkout of the immutable baseline for verify_shared_front_regeneration.py",
    )
    parser.add_argument(
        "--jobs",
        type=int,
        default=min(8, os.cpu_count() or 4),
        help="Max concurrent verification tasks",
    )
    args = parser.parse_args()

    py = sys.executable
    t_start = time.monotonic()

    # Phase 1: Sub-second fail-fast static checks
    fast_checks = [
        ("hygiene", [py, "tools/check_repository_hygiene.py"]),
        ("dead-code", [py, "tools/check_dead_code.py"]),
        ("syntax", [py, "-m", "compileall", "-q", "tools", "development/mediterranean-balconies"]),
        ("shared-backs", [py, "tools/verify_shared_backs.py"]),
        ("kumiko-fronts", [py, "tools/export_kumiko_shared_fronts.py"]),
    ]

    all_tests = sorted(p.name for p in (ROOT / "tests").glob("test_*.py"))
    isolated_checks = [
        (f"test:{name[:-3]}", [py, "-m", "unittest", f"tests.{name[:-3]}"])
        for name in all_tests
        if name in ISOLATED_TESTS
    ]

    # Phase 2: All independent read-only verifiers + parallel unit test modules
    parallel_checks = [
        ("pages-check", [py, "tools/build_pages.py", "--check-only"]),
        ("download-notes", [py, "tools/normalize_downloads.py", "--check"]),
        ("brutalist-fronts", [py, "tools/export_shared_fronts.py"]),
    ]
    if args.source_repo is not None:
        parallel_checks.append(
            (
                "front-regeneration",
                [py, "tools/verify_shared_front_regeneration.py", "--source-repo", str(args.source_repo)],
            )
        )
    for name in all_tests:
        if name not in ISOLATED_TESTS:
            parallel_checks.append(
                (f"test:{name[:-3]}", [py, "-m", "unittest", f"tests.{name[:-3]}"])
            )

    failures: list[tuple[str, str]] = []

    def run_phase(tasks: list[tuple[str, list[str]]], max_workers: int) -> bool:
        if not tasks:
            return True
        ok = True
        with ThreadPoolExecutor(max_workers=max(1, min(max_workers, len(tasks)))) as pool:
            futures = {pool.submit(_run, label, cmd): label for label, cmd in tasks}
            for fut in as_completed(futures):
                label, rc, elapsed, out = fut.result()
                status = "PASS" if rc == 0 else "FAIL"
                print(f"[{status}] {label:34s} ({elapsed:5.1f}s)", flush=True)
                if rc != 0:
                    ok = False
                    failures.append((label, out))
        return ok

    for tasks, workers in (
        (fast_checks, args.jobs),
        (isolated_checks, 1),
        (parallel_checks, args.jobs),
    ):
        if not run_phase(tasks, workers):
            for label, out in failures:
                print(f"\n=== FAIL: {label} ===\n{out}", file=sys.stderr)
            return 1

    print(f"\nALL {len(fast_checks) + len(isolated_checks) + len(parallel_checks)} CHECKS PASSED in {time.monotonic() - t_start:.1f}s")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
