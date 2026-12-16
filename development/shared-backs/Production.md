# Production kits

[Download models](https://obartra.github.io/instax-mini-frames/downloads/) · [Pair by design](Matrix.md) · [Print and assembly guide](https://obartra.github.io/instax-mini-frames/guide/)

Use the front, mat where supplied, and back from the same kit. Older Kumiko and Rococo downloads contain different interfaces. The standard back has a triangular locator.

All 57 frames use **▲ standard**. Print it or use the [casting pilot](https://obartra.github.io/instax-mini-frames/casting/). Keep the decorative mat for Rococo.

**Greco-Roman.** Download both parts again if you have an older G03, G04, G06, G07 or G08. The new sockets match Arched Pediment and include the triangular locator. Colosseum Arcade retains its extended plinth. Corinthian Arch has wider outside column profiles and a 0.95 mm deeper bottom step. Rosette Cornice gains up to 0.48 mm at each outer foot to support the socket walls. The photo openings stay in place. Standard adds 2.8 mm of rear depth on these five frames and shows more at steep angles.

**Space Age.** Use the [filament guide](space-age/Palette.md). All 15 fronts start at 0.18 mm and continue at 0.08 mm. R03 retains its four bands. R14 changes once after layer 166.

**Kumiko.** Keep the two parts of the front at their shared origin. Print the base first, then the raised lattice. Use 82 top layers. K2, K6 and K8 load from the bottom in display orientation. The others load from the left.

**Rococo.** Keep the decorative mat. All eight kits include a rear alignment drawing at actual size. Check the 50 mm scale, align the wide rim with the entry and bond the flared face to the carving. Segmental Arch loads from the top, Portrait Oval from the bottom and the other six from the left. Canted Octagon now loads from the left with its wide film margin on the left. Its alignment sheet places the mat 0.50 mm below the original sheet center. [Mat dimensions and photo registration](Rococo.md)

## Reproduce the published site

From the repository root, use the Python version and dependencies in [the Pages workflow](../../.github/workflows/pages.yml). Run the following commands in order.

```sh
python tools/build_pages.py
python tools/production_kits.py
```

The first command validates the source catalog and prepares the static site. The second rebuilds five Greco-Roman pairs and 31 revised kits, their collection ZIPs, images and deployed catalog in `dist`. The immutable source ledger retains the original model hashes and archive URLs for reproducibility. The production catalog is `dist/downloads/catalog.json`. The [production assignments](Matrix.md) use the same resolution function as the build.

The browser combines the individual Rococo and Space Age ZIPs when downloading a full collection to avoid storing a second copy of these large files. The 31 Space Age, Kumiko and Rococo kits contain 3MF geometry and instructions. Select a printer, plate and filament in the slicer. Older printer projects and settings belong only to the earlier matched pairs.
