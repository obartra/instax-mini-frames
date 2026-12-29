# Mediterranean balconies

The photo is the view through the doorway. Each wall fits the [standard back](../shared-backs/standard/Back.3mf) in portrait or landscape orientation. Load C12 and C13 from the left with the wide margin on the left. The other eleven load from below with the wide margin at the bottom.

C09–C13 use the supplied final meshes and assembly records. The procedural generator and Blender render commands below cover C01–C08. Run `python3 tools/balcony_downloads.py` from the repository root to package all thirteen kits.

The hinge folder contains legacy fit samples. Use the axial-entry instructions included with each current kit.

| Design | Detail | Projection from wall | Overall depth |
| --- | --- | ---: | ---: |
| [Persianes marrons](01-persianes-marrons/README.md) | single shutters | [33.1 mm](01-persianes-marrons/Side.jpg) | 42.9 mm |
| [Llibret negre](02-llibret-negre/README.md) | folding shutters | [33.1 mm](02-llibret-negre/Side.jpg) | 42.9 mm |
| [Tendal groc](03-tendal-groc/README.md) | striped awning | [20.87 mm](03-tendal-groc/Side.jpg) | 30.67 mm |
| [Balustres i rajola](04-balustres-i-rajola/README.md) | single shutters | [33.1 mm](04-balustres-i-rajola/Side.jpg) | 42.9 mm |
| [Blau i fusta](05-blau-i-fusta/README.md) | folding shutters | [33.1 mm](05-blau-i-fusta/Side.jpg) | 42.9 mm |
| [Modernista](06-modernista/README.md) | shell lintel | [20.24 mm](06-modernista/Side.jpg) | 30.04 mm |
| [Persiana de corda](07-persiana-de-corda/README.md) | rolled blind | [15.1 mm](07-persiana-de-corda/Side.jpg) | 24.9 mm |
| [Arc i sanefa](08-arc-i-sanefa/README.md) | single shutters | [14.25 mm](08-arc-i-sanefa/Side.jpg) | 24.05 mm |
| [Balustrada de pedra](09-balustrada-de-pedra/README.md) | fixed relief | [18.02 mm](09-balustrada-de-pedra/Side.jpg) | 27.82 mm |
| [Ràfec de teula](10-rafec-de-teula/README.md) | single shutters | [33.70 mm](10-rafec-de-teula/Side.jpg) | 43.50 mm |
| [Balcó semicircular](11-balco-semicircular/README.md) | single shutters | [50.30 mm](11-balco-semicircular/Side.jpg) | 60.10 mm |
| [Balcó corregut](12-balco-corregut/README.md) | folding shutters | [41.00 mm](12-balco-corregut/Side.jpg) | 50.80 mm |
| [Coronament doble](13-coronament-doble/README.md) | folding shutters | [41.00 mm](13-coronament-doble/Side.jpg) | 50.80 mm |

Projection is measured from the flat wall face in the side view. Overall depth includes the back. Leave room in front of the arch on Arc i sanefa while the leaves swing through 90°. On the railed designs the slab extends beyond the shutter sweep.

## Shared colors

The collection uses eight shared PLA colors: warm white, stone gray, black, cobalt blue, warm yellow, honey wood, terracotta, and dark brown. Warm-white facades: Persianes marrons, Balustres i rajola, and Blau i fusta. Warm-yellow facades: Llibret negre, Modernista, and Arc i sanefa. Stone-gray facades: Tendal groc and Persiana de corda. The shared deeper cobalt is used for the painted arch and ceramic relief. Honey wood is shared by the shutters and the rolled blind on Persiana de corda.

Arc i sanefa uses a fuller alternating leaf/curl repeat with a fluted urn, retraced from the reference. The current exploded views show the consolidated parts. The front and side views illustrate the original architectural details.

## Print settings

Use either the STL or the universal 3MF for each part. Keep the supplied print orientation. Use PLA, a 0.4 mm nozzle, a 0.20 mm first layer and no supports or raft. Use a 5 mm outer brim for the upright Tendal groc awning; other parts need no brim. The estimates use Bambu Studio 2.9.2.65, a P2S and Generic PLA. Each line includes one start and finish. Allow extra time and material for color changes.

| Part | Layer | Walls | Infill | Top and bottom shells | Elephant foot compensation |
| --- | ---: | ---: | --- | --- | ---: |
| Wall | 0.12 mm | 3 | 100% zigzag | 6 and 4 | 0 mm |
| Back | 0.20 mm | 2 | 15% gyroid | 9 and 7 | 0.15 mm |
| Loose parts and hinge test | 0.12 mm | 3 | 15% gyroid | 5 and 5 | 0.15 mm |

The color notes count the first layer as layer 1. On the loose parts and wall the change heights are 1.40 mm after layer 11, 2.12 mm after layer 17, 3.08 mm after layer 25 and 3.44 mm after layer 28. C01 combines both cornice courses with changes after layers 25, 55 and 81. C02 switches from black to yellow after layer 8 on the pierced rosette. Change filament before printing the next layer. The meshes carry no printer settings.

C01 through C07 print their railings upright on a continuous U-shaped land. Check adhesion at both ends and inspect the short bridges under the handrail. C06 and C07 have integral floors. The other five floors print separately to preserve their color boundaries. Dry-fit before gluing. Slicer validation is digital only.

## Shutters

The wall includes the four jamb supports and the folding tips include their end retainers. Use smooth 0.90 mm steel pins in the 1.20 mm channels. Assemble the folds off the wall first. Fit the jamb pins before fitting the trim, separate slab or rail. Each kit explains where to secure the ends. Run `python check_pin_access.py` with NumPy and manifold3d to check all nine shuttered assemblies.

The jamb swing is 160°. On folding shutters the inner hinge turns through 180°. On C12 and C13, stop at 90°, fold the tips fully, then swing to 160°. Reverse that sequence to close. Follow the individual kit instructions for C02 and C05. The two hinges move independently, so folding early can drive the inner leaf against the wall. The pivots have no linked stop.

## Build and check

Run in this directory with Python 3.12. The CAD uses CadQuery and OpenCascade. Manifold applies the original socket, guide and mark meshes. The vector paths in [scrolls.svg](scrolls.svg) and [tile-art.svg](tile-art.svg) are in the source tree.

```sh
python3.12 -m venv /tmp/balcony-cad
. /tmp/balcony-cad/bin/activate
python -m pip install -r requirements.txt
python shutters.py
python build.py --bore 1.20
python check.py --play
```

Append design numbers to build or check a subset. Bore choices are 1.10, 1.20, 1.30 and 1.40 mm. The build replaces generated meshes in each selected folder.

The assembly records use millimetres. Multiply a homogeneous column vector by `print_to_frame` to place the printed part with the shutters closed. The axes point right, up and towards the viewer. The rear of the wall is at zero. Pins extend along local positive Z from the origin before the `end_to_frame` transform. Installed back coordinates map to `(-y, x, z)`.

The check reads both mesh formats, checks closed shells and tests for intersections at rest. It compares the wall and a plain control plate with the installed back. It checks the socket roofs, guide, mark, border mask and bottom film path with the springs in their loaded position. It measures moving clearances in one-degree steps. Folding tests include a straight swing, a full fold at 160°, a combined swing and fold, and the front display pose. A separate ten-degree grid probes independent hinge angles. The optional `--play` pass shifts the leaves to both axial limits with pins cut 0.05 mm short.

## Website review and release

The draft branch includes the complete gallery, homepage and navigation, thirteen universal 3MF/STL kits with assembly and BOM records, and the catalog and back registry entries. The existing public site is unchanged. Keep the pull request in draft and do not merge or deploy until Os approves.

[Review build 5](https://github.com/obartra/instax-mini-frames/actions/runs/49620124798) rebuilt the eight assemblies, checked geometry and clearances, and generated the views and kits. [Freeze and validation run](https://github.com/obartra/instax-mini-frames/actions/runs/49624403386) checked the exact generated tree, passed repository hygiene, download normalization, the site build and all 90 unit tests, then committed the generated assets. Bambu Studio sliced all 103 inputs and their input hashes matched; mobile (390 px) and desktop (1280 px) browser checks decoded all 37 gallery images, checked navigation and filtering, and opened all eight download archives at each width.

The seven revised Arc i sanefa frieze tiles each slice to 24 layers, with the colour change after layer 17 at 2.12 mm and seven subsequent relief layers ending at 2.96 mm. Positive XY extrusion is present in every relief layer. The revised per-part estimates come from the same slicer artifact.

To reproduce the website candidate, run `python prepare_site.py` in this directory with the CAD environment and Blender installed, then from the repository root run `python tools/balcony_downloads.py` and `python tools/build_pages.py`. Regeneration changes tracked assets; inspect the diff before committing.

## Render and slice

Put Blender 4.3.2 on the path. The images use the printed triangles and the repository sample photo. The front view opens folding pairs to 130° with a 7° fold. The side and three-quarter views show them folded back.

```sh
python render.py 2 --views Front
python render.py 2 --res 800 --samples 12 --views Three-quarter Side Exploded Closed
```

Use the design number in place of 2. Omit Closed on designs without hinged leaves. With no view selection the renderer makes the complete set.

Use the path to the Bambu Studio executable as the first argument. Keep the slice output outside the checkout. Open each `view.3mf` in Preview to inspect the layers. Each folder also contains the time and filament estimate for its input mesh.

```sh
python slice.py /path/to/bambu-studio /tmp/balcony-slices ../shared-backs/standard/Back.3mf hinge/*.3mf [0-9][0-9]-*/*.3mf
```
