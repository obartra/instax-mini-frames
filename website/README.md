# Instax Mini Frames website

The static site covers six collections, including Mediterranean Balconies.

Use the [two-step production build](../development/shared-backs/Production.md#reproduce-the-published-site) before serving `dist/`. The first step validates the source site. The second assembles the published kits and renders the updated views.

## Voice and spelling

Use American English (en-US) for website copy, print instructions, documentation, generated labels, metadata, and alt text: color, gray, favorite, center, organize, and millimeter. Preserve individual design names and other proper names. Keep copy concise, practical, and warm. Describe the Mediterranean Balconies collection as inspired by the balconies of Sitges.

## Layout

| Where | What |
| --- | --- |
| `index.html` | Home page |
| `rococo/`, `kumiko/`, `space-age/`, `brutalist/`, `greco-roman/` | One gallery per collection, each with its `frames.json`, renders and page script |
| `guide/` | Assembly and care |
| `casting/` | Optional gravity casting pilot, illustrated guide and tooling archive |
| `downloads/` | Download page, `catalog.json` and the per-design ZIPs |
| `media/` | Cover images, door artwork and the sharing image |
| `shared.css`, `shared.js`, `fridge.css` | Styles and behavior common to every page |

## Look

Every page is a fridge door. `fridge.css` loads last and supplies the door finishes, magnet tiles and paper notes. Each collection has its own door: red wallpaper for Rococo, brushed steel for Kumiko, turquoise for Space Age, slate blue for Brutalist, and whitewash with blue and bougainvillea for Greco-Roman. The typeface is a self-hosted Bricolage Grotesque subset in `fonts/` (SIL Open Font License).

Gallery grids use transparent copies of the renders, saved next to the originals with a `-cut.webp` suffix on the same canvas so the photo outlines still line up. The frame dialog shows the original renders. When a render changes, regenerate its cutout and keep the render and its outline together.

## Downloads

The source download indexes match each other and preserve the original archive identities. Run `python3 tools/normalize_downloads.py --check` to verify their layouts. The Pages build then writes the current model links to `dist/downloads/catalog.json`. The browser builds the Rococo and Space Age collection ZIPs from these links.

## Collections

**Rococo and Kumiko** use matched 3MF kits. Each Rococo kit includes the decorative mat. All eight include an actual-size registration sheet and use the standard back.

**Space Age** uses whole-layer color changes. All 15 fronts use the standard back. The kit notes and website use the same ten-color palette.

**Brutalist** prints in one color. Every frame uses the same one-piece ▲ standard back. `catalog/brutalist.json` records the models and each front's pose.

- `python3 tools/verify_brutalist_assets.py` checks the models, the photo outlines and that every download carries the same back.
- `python3 tools/package_brutalist_bambu.py` wraps the universal 3MF meshes as unsliced Bambu projects and writes the settings packs.
- `python3 tools/render_brutalist_animation.py OUT_DIR [START END [FRAME_ID]]` renders the loading animation with Blender's Python module. Frame 0 is the front view used for the cover images.

**Greco-Roman** prints in one color and comes as STL and universal 3MF, without Bambu projects. The fronts are dense meshes, so Git stores only the 3MF models and the build writes the STL copies into the published ZIPs with `tools/stl_from_3mf.py`. `catalog/greco-roman.json` records the archived input models, backs and poses, and `python3 tools/verify_grecoroman_assets.py` checks them. The production build fits G03, G04, G06, G07 and G08 to standard, updates the individual and collection archives and installs the matched views from `development/shared-backs/architecture`.

## License

Designs and documentation are CC0. Source code is MIT. See [LICENSING.md](../LICENSING.md).
