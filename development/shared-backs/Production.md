# Production kits

[Download models](https://obartra.github.io/instax-mini-frames/downloads/) · [Pair by design](Matrix.md) · [Print and assembly guide](https://obartra.github.io/instax-mini-frames/guide/)

Use the front, mat where supplied, and back from the same kit. Older Kumiko and Rococo downloads contain different interfaces. The standard back has a triangular locator.

| Back | Count | Fronts |
|---|---:|---|
| ▲ standard | 52 | 10 Brutalist, 15 Space Age, 8 Kumiko, 8 Mediterranean Balconies, G01, G02, G05 and 8 Rococo with mat |
| Greco-Roman | 5 | G03, G04, G06, G07, G08 |

**Colosseum Arcade.** The base is 1.6 mm taller below the arch. The four sockets fit the same Greco-Roman back as Corinthian Arch. Use both parts from the current kit. The photo enters from the left with the wide margin on the right.

**Space Age.** Use the [filament guide](space-age/Palette.md). All 15 fronts start at 0.18 mm and continue at 0.08 mm. R03 retains its four bands. R14 changes once after layer 166.

**Kumiko.** Keep the two parts of the front at their shared origin. Print the base first, then the raised lattice. Use 82 top layers. K2, K6 and K8 load from the bottom in display orientation. The others load from the left.

**Rococo.** Keep the decorative mat. All eight kits include a rear alignment drawing at actual size. Check the 50 mm scale, align the wide rim with the entry and bond the flared face to the carving. Segmental Arch loads from the top, Portrait Oval from the bottom and the other six from the left. Canted Octagon now loads from the left with its wide film margin on the left. Its alignment sheet places the mat 0.50 mm below the original sheet center. [Mat dimensions and photo registration](Rococo.md)

## Reproduce the published site

From the repository root, use the Python version and dependencies in [the Pages workflow](../../.github/workflows/pages.yml). Run the following commands in order.

```sh
python tools/build_pages.py
python tools/production_kits.py
```

The first command validates the source catalog and prepares the static site. The second rebuilds the Greco-Roman Arcade pair and 31 revised kits, their collection ZIPs, images and deployed catalog in `dist`. The immutable source ledger retains the original model hashes and archive URLs for reproducibility. The production catalog is `dist/downloads/catalog.json`. The [production assignments](Matrix.md) use the same resolution function as the build.

The browser combines the individual Rococo and Space Age ZIPs when downloading a full collection to avoid storing a second copy of these large files. The 31 Space Age, Kumiko and Rococo kits contain 3MF geometry and instructions. Select a printer, plate and filament in the slicer. Older printer projects and settings belong only to the earlier matched pairs.
