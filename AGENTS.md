# Agent & Contributor Guide (`instax-mini-frames`)

## Quick start (run before every push)
```bash
python3 tools/ci_check.py
```
This runs the exact `Verify collection` CI suite in parallel (~25 s locally):
1. **Fail-fast static gates (< 1 s):** `tools/check_repository_hygiene.py`, `tools/check_dead_code.py` (orphan modules, unused imports, JS syntax via `node --check`, workflow static checks), `compileall`, `tools/verify_shared_backs.py`, `tools/export_kumiko_shared_fronts.py`.
2. **Isolated mutation test:** `tests/test_shared_backs.py` (temporarily mutates `standard/Back.3mf` in `try/finally`).
3. **Parallel read-only verifiers & unit tests:** `tools/build_pages.py --check-only`, `tools/normalize_downloads.py --check`, `tools/export_shared_fronts.py`, and all remaining `tests/test_*.py` modules.

## Repository layout & source of truth
- **`development/shared-backs/standard/Back.3mf` & `Back.stl`** — Canonical 3D-printed Standard PLA back (simplified hollow perimeter beam, 4 chunky 180°-symmetric alignment nubs, 0.40 mm recessed glue troughs + 0.85 mm inner dam, 3 flush 6 × 3 mm magnet pockets, exact float64 ASCII STL). All 57 designs share this back (with one common insert mat on Rococo).
- **`website/casting/Gravity-Casting-Kit.zip` & `website/casting/Back-Flat.3mf`** — Molded resin back tooling (`Solid-Flat/` dual-cavity trays: `01-Solid-Cavity-Aligned` for all 57 printed fronts, `01-Solid-Cavity-Flat` for flat-screeded cast fronts, sharing `02-Solid-Lid`).
- **`tools/casting_molds.py` & `catalog/casting-molds.json`** — Printable silicone mold boxes, direct TPU 95A molds, and flat-backed masters (shallow lightweight-cement profile for Brutalist; plaster/Jesmonite for Greco-Roman).
- **`catalog/`** — Frozen asset manifests and compatibility ledger (`catalog/back-registry.json`, `catalog/collections.json`, per-family JSONs).
  - **Invariant:** `catalog/collections.json` and `website/downloads/catalog.json` must stay byte-identical.
- **`website/`** — Source static site, gallery media, and per-design download ZIPs. Never commit `dist/`.

## Two-stage build & CI dependency contract
1. **`Verify collection` (`.github/workflows/verify.yml`) — stdlib + Pillow only:**
   - Every verifier called by `tools/ci_check.py` and `tools/build_pages.py` MUST remain Python standard library only (unit tests may use `Pillow`).
   - Do not add `numpy`, `manifold3d`, `libigl`, `shapely`, or `trimesh` imports at top level in verifier scripts.
2. **`Publish GitHub Pages` (`.github/workflows/pages.yml`) — full CAD/render pipeline:**
   - Stage 1: `tools/build_pages.py` copies `website/` → `dist/`, expands missing STLs, and assembles local collection ZIPs (cached via `PAGES_ARCHIVE_CACHE`).
   - Stage 2: `tools/production_kits.py` runs `arcade.package` (Greco-Roman G03/04/06/07/08), `production_models.generate` (Kumiko, Rococo, Space Age), `production_views.gallery`, and `shared_palette.publish_palette` (also cached via `PAGES_ARCHIVE_CACHE` + `ROCOCO_RELEASE_CACHE`).
   - Stage 3: `tools/check_rococo_kits.py`, `node tools/check_filament_recipes.cjs`, and `development/frame-studio/publish.sh`.
   - **Hard limit:** Total staged `dist/` must stay under `1,000,000,000` bytes (GitHub Pages 1 GB limit).

## Hygiene & dead-code rules (enforced in CI)
- **No stray or scratch files in the repo:** Keep temporary scripts/renders outside the repository. `tools/check_repository_hygiene.py` rejects interim files and unreferenced `website/` assets.
- **No orphan tools or unused imports:** `tools/check_dead_code.py` fails CI if any `tools/*.py` is unreachable from workflows, tests, `catalog/*.json`, `development/`, or the explicit `CLI_TOOLS` set, or if any `tools/*.py` / `tests/*.py` has unused top-level imports.
- **Keep `tools/mesh_io.py` as the shared CAD/3MF/Embree helper module** rather than duplicating 3MF readers or creating cross-study import chains.
- **Workflow lint:** Never use `${{ runner.* }}` inside job-level `env:` (only step-level `env:` or `with:`), and never leave `head.ref ==` branch-pinned workflow guards.
