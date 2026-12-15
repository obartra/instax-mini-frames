# Native P2S pair checks

[Back names and counts](Variants.md) · [52 design pairings](Matrix.md) · [Measurements](Native.json)

Bambu Studio 02.09.02.62 sliced 26 fronts and three backs on the P2S 0.4 mm profile. Each project contains one part and retains its print orientation. Use the revised fronts with their assigned backs. No canonical meshes or download assignments changed.

| Fronts | Matching back | Checks |
|---|---|---|
| Kumiko K1–K8 | standard | 82 layers each, cream then cedar, four blind sockets each |
| Space Age R01, R02, R04–R06, R08–R13, R15–R18 | standard | native seating, loading, 60 socket roofs |
| R07 and R14 | Wave & Ripple offset | two entry directions, 8 socket roofs |
| R03 | Orbit Transom deep fit | four offset sockets, 351 front layers, 242 back layers |

## What changed during validation

- **Standard.** One triangle collapsed during import. All 32 original source contacts lie on the rear plane. For the native export only, redundant coplanar facets are retriangulated using original vertices. The solid difference in each direction and the volume difference measure zero. The revised export has 9,898 faces, one shell and unchanged genus. The canonical 3MF and its hash stay fixed.
- **Orbit Transom.** Eight pairs of vertices became identical in binary32. The exporter shares their indices and removes only the 16 resulting repeated-index faces. Every surviving binary32 triangle matches exactly. The source solid difference is below 10⁻⁹ mm³. Studio reported floating regions without support.
- **Wave & Ripple.** The unsupported control flagged a floating cantilever. With supports, Studio rounded the X and Y stops inward by up to 0.00000134 mm. Both door sweeps found two extra stationary contacts in addition to the four springs. Moving the local coordinate origin and canceling the translation at placement preserves dimensions and prevents inward rounding. Both sweeps now detect four spring contacts at rest and none at full travel. Use the registered assembly matrices with source coordinates, never plate coordinates.
- **Fill paths.** Studio logged floating filler errors on K1, K2, K5–K8 and R10 even with empty plate warnings. All Kumiko plates now use 82 solid top layers over the same 82-layer height. R10 uses 20 top layers. The detector remains enabled. The corrected slices have no such diagnostics.
- **Placement.** The 211.4 mm wide R03 exceeds the general packager's compact-bed bound. The native path targets only the 256 mm P2S bed. All model path coordinates were checked against this bed for the Space Age jobs.

## Evidence and limits

All 29 jobs returned success and empty plate warnings. The 21 Space Age parts have one native shell each, no collapsed faces or self-contact pairs and unchanged indexed facets relative to the prepared inputs. The largest vertex difference after undoing native centering is below 0.00001 mm. Installed intersection volumes and all four [motion measurements](space-age/README.md#digital-checks) were zero at the recorded precision for each of the 18 pairs. The motion model imposes 0.30 mm movement on the indexed bulb patches. See the [front precision controls](space-age/Precision.md) for border samples and section comparisons.

Each of 72 Space Age socket centers has at least four model paths on distinct layers within 0.4 mm of its axis in the roof region. Support paths are excluded. For Kumiko, all 32 sockets have a minimum centerline radius above 1.40 mm below Z 1.9 mm and roof paths at 1.96, 2.04, 2.12, 2.20 and 2.28 mm. The three backs have minimum magnet path radii above 3.32 mm through Z 3 mm. Both standard retaining rails have paths within 0.02 mm at 51 positions on 15 layers. Centerlines do not measure the deposited bead or passive spring force.

All jobs retain the stock end sequence. The CLI flags T65535 during G-code analysis. It occurs exactly once after the last layer in the AMS unload block between M620 S65535 and M621 S65535. The only material selections are two T0 commands at startup and one T1 change on two-color fronts. The other logged errors concern the headless preview display. The checks inspect command order without executing firmware.

## Replay

From the repository root, use new external directories, the [geometry dependencies](space-age/README.md#digital-checks), SciPy and Shapely 2.2.0. The executable below is the Studio CLI. The outputs include temporary machine paths and should stay outside Git.

```sh
python tools/space_age_precision.py /tmp/sa --compare
python tools/consolidate_pairs.py /tmp/pairs
python tools/kumiko_native.py /tmp/pairs /tmp/colors
python tools/space_age_native.py /tmp/sa /tmp/jobs bambu-studio --kumiko /tmp/colors
python tools/check_native_pairs.py /tmp/jobs /tmp/sa
python tools/back_overview.py
```

The project digest hashes the concatenated uncompressed entries of each unsliced input in lexical filename order. This binds the settings and meshes while ignoring archive timestamps. Native job folders must preserve the input, command log, result JSON, native 3MF and G-code. Changes to the input, slice profiles or Studio version require a fresh replay.
