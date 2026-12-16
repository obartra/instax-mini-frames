# Rococo on standard

[Back counts](Variants.md) · [All pairs](Matrix.md) · [Measurements](Rococo.json) · [Original controls](Visibility.md)

Eight unchanged fronts fit one standard back through one common bonded insert. This replaces eight dedicated back geometries at the cost of one extra shared part, a second bond and 8.7 mm of total depth behind the front. The insert doubles as a mat. Some of its inner rim is visible, so match the front color. No existing download changes.

| Front | Entry | Opening | Land (mm²) | Back at 6° | Back at 15° |
|---|---|---:|---:|---:|---:|
| Acanthus Gallery | left | 93.91% | 1885.28 | 3 | 3 |
| Botanical Garland | left | 99.99% | 2426.17 | 3 | 3 |
| Cushion Cartouche | left | 97.27% | 1960.60 | 3 | 3 |
| Floral Corners | left | 96.71% | 2439.14 | 3 | 3 |
| Landscape Oval | left | 97.22% | 2421.53 | 0 | 2 |
| Portrait Oval | bottom | 97.33% | 2388.31 | 0 | 0 |
| Segmental Arch | top | 96.87% | 2164.54 | 0 | 0 |

Opening measures how much of the original central opening remains head-on. Land estimates flat contact between insert and front. The last columns count directions with any visible backing out of eight. There were no head-on backing pixels. Partial side views through the ornament remain possible.

The table records the original seven. See [Canted Octagon](#canted-octagon-on-standard) for the eighth.

## Assembly

1. Use the released Universal front identified by its SHA-256 in the [registry](../../catalog/back-registry.json). Use the standard back and one insert, without the old matching back. Do not trim the sheet.
2. Look from the front. Point the wide rim toward the indicated loading edge. The sheet's wide white margin belongs there too. **Segmental Arch now loads from the top** and requires the wide margin at the top for upright display. Plan the photo orientation accordingly. A print with the wide margin at the opposite end will show border.
3. Dry-fit using the registered pose. The local entry is −X. For each insert or back point, add `shift_xy` in local coordinates, rotate by `turns` quarter turns counterclockwise and add the original registered sheet center. The new sheet is centered at local zero. Work with the raw meshes before print-bed placement. The insert spans Z 0 to 2.3. The standard base sits at −6.4 and the front underside at +2.3 mm.
4. Bond the flared opening face to the front's flat underside. Align all four blind sockets with the back, seat fully and keep adhesive away from the openings, track and springs. The assembled sheet slides straight in and out. A fixture should locate the insert during bonding. No adhesive thickness or strength has been qualified.

## Checks and limits

- The exact fronts have minimum Z zero before placement. They cannot enter the channel or overlap the insert at the specified pose. The complete assembly has at least 351 mm² of potential flat contact in each quadrant. This measures available area, not bond strength.
- With the stationary insert, the source and native back pass the [standard motion checks](Consolidation.md) with three seated magnets and a continuous 86.3 × 54.3 × 1.2 mm room. Spring travel of 0.25 mm still interferes, 0.30 clears and 0.35 gives 0.05 mm nominal clearance. Rigid seating checks use 0, 0.05 and 0.10 mm uniform separation. Spring force, return, snap retention, warping and glue squeeze-out are outside this model.
- The film-side section at Z 0.01 covers the whole border of an 86 × 54 mm sheet for longitudinal image offsets from 4 to 7 mm. The overlap of the 62 × 46 mm image regions spans X −24 to 35, Y ±23. Expanding the sheet and shrinking this region by 0.54 mm leaves an opaque ring in both meshes. With total per-axis film-to-insert error ≤0.15 mm, the maximum displacement through 15° is 0.15 + (1.20 + 0.10 + 0.01) tan(15°) ≈ 0.501 mm, including the full room and uniform standoff. Through 40° the bound is 0.536 mm only for effective recession ≤0.45 mm, including any standoff. These bounds assume a parallel sheet without rotation.
- Separately, at 0.1 mm pitch, none of 25 front-to-insert translations (±0.2 mm each axis in 0.1 mm steps) revealed stock outside the central aperture head-on. The nominal renders use 7 mm offset and film top −0.30 mm. Each row counts border, back, insert and image pixels. The first ten follow the [atlas](../../tools/visibility_atlas.py) through the 60° low view. Then come the remaining 6° and 15° azimuths in ascending order at 45° intervals. Head-on pitch is 0.10 mm and tilted pitch 0.18 mm. Rear and exploded views are illustrative.
- Canted Octagon exposed 197 exterior pixels head-on when centered. Both long-axis orientations left at least 52 pixels (about 0.52 mm²) across ±9 mm translations at 0.1 mm pitch. The new registration below supersedes this control. This screen covers this insert only. The earlier X4 and direct Acanthus failures stand. Neither provided qualification for these assemblies.

## Reproduce

Use the [native setup](Native.md#replay) with SciPy, Pillow and embreex. Supply all eight released Universal ZIPs, the verified native standard job and a fresh external output directory. Keep native jobs, renders and G-code outside Git.

```sh
python tools/back_registry.py --releases /tmp/rococo
python tools/rococo_insert.py /tmp/insert --standard /tmp/jobs/standard --studio bambu-studio
python tools/rococo_views.py /tmp/insert /tmp/rococo
```

The portable insert is `Rococo.3mf`. Its native project is `Insert/input.3mf`. The P2S 0.4 mm job has 27 layers without supports (0.20 then 0.08 mm), five roof layers per socket, and maximum vertex error below 0.000002 mm. It uses the unchanged standard job. The seven original front meshes were hash-checked and rendered, not resliced. The exact model XML and native project digests are pinned separately.

## Decorative mat and visibility

The mat belongs to the design. Keep the approved opening and count only exposed film border or mechanical backing as unwanted material. At the registered poses all seven assemblies have zero head-on border pixels and zero head-on backing pixels. The mat stays visible where it frames the photograph. The adhesive joint faces away from the film path.

### Canted Octagon on standard

Use the same decorative mat as the other seven designs. It seats 0.50 mm lower than the original center, without rotation. The whole sheet now enters from the left with its wide margin at the left. The shared carrier and mat add 8.70 mm behind the carving, compared with 4.12 mm for the earlier CO-R3 assembly. The original carving is unchanged.

The production build uses the released mesh to check the photo opening, hidden bonding area in every quadrant and visible exterior mat. A small amount of the decorative mat shows through an outer gap. The mechanical back and film border must remain hidden head-on.
