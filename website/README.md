# Instax Mini Frames website

The static site for the Rococo, Kumiko, Space Age, Brutalist and Greco-Roman collections.

Build it with `python3 tools/build_pages.py`, then serve `dist/` with any static web server. The build needs only Python's standard library. GitHub Actions checks and deploys the same source on each push to main.

## Voice and spelling

Use American English (en-US) for website copy, print instructions, documentation, generated labels, metadata, and alt text: color, gray, favorite, center, organize, and millimeter. Preserve individual design names and other proper names. Keep copy concise, practical, and warm. Describe the Mediterranean Balconies collection as inspired by the balconies of Sitges.

## Layout

| Where | What |
| --- | --- |
| `index.html` | Home page |
| `rococo/`, `kumiko/`, `space-age/`, `brutalist/`, `greco-roman/` | One gallery per collection, each with its `frames.json`, renders and page script |
| `guide/` | Assembly and care |
| `downloads/` | Download page, `catalog.json` and the per-design ZIPs |
| `media/` | Cover images, door artwork and the sharing image |
| `shared.css`, `shared.js`, `fridge.css` | Styles and behavior common to every page |

## Look

Every page is a fridge door. `fridge.css` loads last and supplies the door finishes, magnet tiles and paper notes. Each collection has its own door: red wallpaper for Rococo, brushed steel for Kumiko, turquoise for Space Age, slate blue for Brutalist, and whitewash with blue and bougainvillea for Greco-Roman. The typeface is a self-hosted Bricolage Grotesque subset in `fonts/` (SIL Open Font License).

Gallery grids use transparent copies of the renders, saved next to the originals with a `-cut.webp` suffix on the same canvas so the photo outlines still line up. The frame dialog shows the original renders. When a render changes, regenerate its cutout and keep the render and its outline together.

## Downloads

`downloads/catalog.json` is the download index and must match `catalog/collections.json`. Every ZIP has the same layout and the same `README.txt`, written from the template in `tools/pack_notes.py`.

- `python3 tools/normalize_downloads.py` applies that layout and those notes to every ZIP. Run it after adding or changing a download. CI runs it with `--check`.
- The build assembles each collection ZIP into `dist/` from the per-design ZIPs, so collection ZIPs are not stored.
- Large Rococo packages are release assets. The others are served by the site.

## Collections

**Rococo and Kumiko** offer Bambu Studio projects, STL and universal 3MF, and settings for 16 Bambu printers. Each front comes with its matching back.

**Space Age** uses whole-layer color changes. Most frames use the ▲ standard back; Wave Receiver and Ripple Capsule share another, and Orbit Transom has its own deeper back. It is listed in the catalog with `availability: pending` and no file URLs, so the download page shows "Downloads in preparation." `catalog/space-age.json` and `catalog/space-age-renders.json` record the frames, backs, cameras and photo placement, and `python3 tools/verify_space_age_assets.py` checks them.

**Brutalist** prints in one color. Every frame uses the same one-piece ▲ standard back. `catalog/brutalist.json` records the models and each front's pose.

- `python3 tools/verify_brutalist_assets.py` checks the models, the photo outlines and that every download carries the same back.
- `python3 tools/package_brutalist_bambu.py` wraps the universal 3MF meshes as unsliced Bambu projects and writes the settings packs.
- `python3 tools/render_brutalist_animation.py OUT_DIR [START END [FRAME_ID]]` renders the loading animation with Blender's Python module. Frame 0 is the front view used for the cover images.

**Greco-Roman** prints in one color and comes as STL and universal 3MF, without Bambu projects. The fronts are dense meshes, so Git stores only the 3MF models and the build writes the STL copies into the published ZIPs with `tools/stl_from_3mf.py`. `catalog/greco-roman.json` records the models, backs and poses, and `python3 tools/verify_grecoroman_assets.py` checks them.

## License

Designs and documentation are CC0. Source code is MIT. See [LICENSING.md](../LICENSING.md).
