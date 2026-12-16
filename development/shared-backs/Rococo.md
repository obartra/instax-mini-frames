# Rococo on standard

[Back counts](Variants.md) · [All pairs](Matrix.md) · [Measurements](Rococo.json) · [Original controls](Visibility.md)

Seven unchanged fronts fit one standard back through one common bonded insert. This removes seven proposed back geometries at the cost of one extra shared part, a second bond and 5.1 mm of extra depth behind the front (8.7 instead of 3.6 mm). The insert doubles as a mat. Some of its inner rim is visible, so match the front color. No existing download changes.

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
- Canted Octagon exposed 197 exterior pixels head-on when centered. Both long-axis orientations left at least 52 pixels (about 0.52 mm²) across ±9 mm translations at 0.1 mm pitch. Keep CO-R3 with its mat. This screen covers this insert only. The earlier X4 and direct Acanthus failures stand. Neither provided qualification for these assemblies.

## Reproduce

Use the [native setup](Native.md#replay) with SciPy, Pillow and embreex. Supply all eight released Universal ZIPs, the verified native standard job and a fresh external output directory. Keep native jobs, renders and G-code outside Git.

```sh
python tools/back_registry.py --releases /tmp/rococo
python tools/rococo_insert.py /tmp/insert --standard /tmp/jobs/standard --studio bambu-studio
python tools/rococo_views.py /tmp/insert /tmp/rococo
```

The portable insert is `Rococo.3mf`. Its native project is `Insert/input.3mf`. The P2S 0.4 mm job has 27 layers without supports (0.20 then 0.08 mm), five roof layers per socket, and maximum vertex error below 0.000002 mm. It uses the unchanged standard job. The seven original front meshes were hash-checked and rendered, not resliced. The exact model XML and native project digests are pinned separately.

## Less visible material

The new comparison counts the first visible surface at each point. A white film margin, a dark back and an insert count equally. Improving this score requires revealing more of the picture or reducing the exposed outline of the assembly. Changing the color of the obstruction earns no credit.

The table uses the [measured assemblies](Rococo.json) with the current insert. Straight-on cells cover 0.10 × 0.10 mm. The 15° column reports the largest sum across four cardinal directions at 0.18 mm pitch. Each direction sums the mutually exclusive film border, backing and insert counts before comparing directions. Values are projected areas, rounded to 0.1 mm².

| Front | Head-on (mm²) | At 15° (mm²) | Original opening lost |
|---|---:|---:|---:|
| Acanthus Gallery | 120.4 | 136.1 | 6.09% |
| Botanical Garland | 0.0 | 30.3 | 0.01% |
| Cushion Cartouche | 54.3 | 68.3 | 2.73% |
| Floral Corners | 61.0 | 84.2 | 3.29% |
| Landscape Oval | 46.7 | 58.3 | 2.78% |
| Portrait Oval | 50.4 | 60.4 | 2.67% |
| Segmental Arch | 69.9 | 84.3 | 3.13% |

### One shared insert for seven fronts

Keep the four sockets. The standard pegs extend 1.60 mm above the seat and the unchanged fronts have flat undersides. Removing the entire insert removes the socket interface. Integrating that interface into each front would require seven revised models. Botanical Garland shows no insert head-on. Acanthus Gallery has the most to gain from opening the inner rim.

Two trial cuts preserve the socket regions and the 2.3 mm height. In the coordinates of [the insert recipe](../../tools/rococo_insert.py), both cuts use Y ±22.70 mm through Z 0.62 and flare outward by 1.80 mm per side between Z 0.60 and 2.40. Both produced a single connected solid with one opening, zero measured overlap with the standard back and zero intersection with the full sheet sweep.

| Image registration | X limits at the film (mm) | Opening (mm) | Plastic removed (mm³) | Top surface removed (mm²) |
|---|---|---|---:|---:|
| 4–7 mm | −23.70 to 34.70 | 58.4 × 45.4 | 337.8 | 152.9 |
| 7 mm only | −23.70 to 37.70 | 61.4 × 45.4 | 659.7 | 299.3 |

Prefer the first cut for mixed prints. Its 0.30 mm head-on inset covers 0.15 mm sheet play plus a 0.40 mm recess at 15° in the planar model. The second cut would expose up to 2.70 mm of white margin with a centered 4 mm offset. Removed surface is an upper bound on lost bonding area. Neither figure predicts how much extra picture each decorated front will reveal. Recheck projected areas and contact by quadrant with the release fronts before adopting either cut.

### Canted Octagon

Keep the fitted back. The standard insert showed through the ornament at every tested shift. The earlier no-mat R2 screen found 1,001 border hits at 0.20 mm pitch, about 40 mm². The R3 back extends the pegs by 0.52 mm for the mat, so removing only the mat changes seating.

A wider cut in the existing mat keeps its outer shape, holes and 0.52 mm thickness. Moving the opening from 58.4 × 42.4 to 61.4 × 45.4 mm about (131, 128) leaves one connected ring and reduces volume from 1,331.4 to 1,169.5 mm³. It clears the right-entry sweep. The narrower rim beside the entry is 7.1 mm wide. This is a candidate for 7 mm registration only. Its projected appearance still needs comparison with the unchanged front. No Rococo download or registered fit was changed by these trials.
