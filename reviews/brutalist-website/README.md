# Brutalist website review

Adds eight one-color architectural frames to the current fridge-door website, based on `origin/main` at `702a8ee`. Branch: `codex/brutalist-website-review`. This is a draft PR for review; production deployment remains tied to main.

## Design approach

Keep the shared typography, magnet labels, paper notes, gallery controls and download flow. Give Brutalist a slate-blue enamel door and neutral gray actual-model previews. A four-frame homepage grouping and two-by-two collection doors give all four collections equal prominence. The README banner and sharing image also show all four.

Each design includes front, angled, opposite-angle, low-side, rear and exploded views. Photo-outline coordinates remain registered to the unchanged render canvas. Only decorative homepage/README thumbnails trim empty alpha.

## Review priorities

- Check the homepage, collection navigation and four collection doors on desktop and phone.
- Compare all eight gallery entries, inspect the one-piece back and exploded view, and toggle the full-sheet outline.
- Check the collection filter: Brutalist shows eight designs and one collection ZIP. Other collections and the Bambu-printer selector must keep working.
- Brutalist intentionally supplies portable STL/universal 3MF only. Its native Bambu-project and printer-settings fields are null. No missing-format buttons should appear.
- Read the shared guide and format instructions as an external visitor. Confirm that single-color fronts and integral backs are explained consistently.

## Validation

`python3 tools/build_pages.py` passes: 24 pages, 33 designs, 27 matching pairs, 16 printer profiles and 447 local ZIP archives. The build checks local links, metadata, archives and the Brutalist model/image identities.

`python3 tools/verify_brutalist_assets.py` verifies eight pairs, 16 STL and 16 universal 3MF models, 48 view hashes and registered outlines, and the collection ZIP. `catalog/brutalist.json` records the model/archive identities and prior independent digital review hashes.

Both changed JavaScript files pass `node --check`; Python tools compile and `git diff --check` passes. A repeated import produces byte-identical website, catalog and brand assets: see [repeatability evidence](IMPORT-REPEATABILITY.json).

[Browser checks](BROWSER-CHECKS.json) record real painted-card counts, responsive widths and printer-setting links. The independent reviewer found six integration issues; all were corrected and independently closed in [the critique](INDEPENDENT-CRITIQUE.md).

The web build uses Python standard library only. To inspect locally:

```sh
python3 tools/build_pages.py
python3 -m http.server 8876 --directory dist
```

Open `http://localhost:8876/`, `/brutalist/`, and `/downloads/?collection=brutalist`. Pull-request CI uploads `website-preview` and `website-review-evidence` artifacts.

## Screenshots

Desktop captures use 1440 × 1000; phone captures use 390 × 844. Full-page files retain those widths.

| View | Desktop | Phone |
| --- | --- | --- |
| Shared homepage | [Viewport](screenshots/home-desktop.jpg) · [Full page](screenshots/home-desktop-full.jpg) | [Viewport](screenshots/home-mobile.jpg) · [Full page](screenshots/home-mobile-full.jpg) |
| Brutalist collection | [Hero](screenshots/brutalist-desktop.jpg) · [Full page](screenshots/brutalist-desktop-full.jpg) | [Hero](screenshots/brutalist-mobile.jpg) · [Grid](screenshots/brutalist-grid-mobile.jpg) · [Full page](screenshots/brutalist-mobile-full.jpg) |
| Photo outline and parts | [Angled outline](screenshots/brutalist-outline-desktop.jpg) · [Exploded](screenshots/brutalist-exploded-desktop.jpg) | [Back detail](screenshots/brutalist-back-mobile.jpg) |
| Filtered downloads | [Viewport](screenshots/downloads-desktop.jpg) · [Full page](screenshots/downloads-desktop-full.jpg) | [Full page](screenshots/downloads-mobile-full.jpg) |

## Scope

The approved fronts and matching integral backs are imported without geometry edits. The public assets are frozen exports; CAD and rendering dependencies are not needed to build the site. This review does not extend digital-fit evidence into physical fit or native print qualification. No production site deployment or printing is part of this PR.
