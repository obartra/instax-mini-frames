# Catalan balconies

The photo sits behind the open doorway. A portrait front takes the [shared B2 back](../shared-backs/B2/Back.3mf). The film enters from below the balcony with its wide white margin at the bottom.

Start with the [hinge plate](hinge/README.md). Use the same PLA for the test and the shutters.

[Llibret negre](02-llibret-negre/README.md) has folding shutters, a pierced rosette and a railing with a leafy centre panel.

## Rebuild

Run these commands in this directory with Python 3.12. The CAD uses CadQuery and OpenCascade. The last booleans use the original B2 meshes. The render command needs Blender 4.3.2 on the path.

```sh
python3.12 -m venv /tmp/balcony-cad
. /tmp/balcony-cad/bin/activate
python -m pip install -r requirements.txt
python shutters.py
python build.py --bore 2.05
python check.py
python render.py
```

The example reproduces the 2.05 mm end rails and anchors. Set the bore to the diameter selected on the hinge plate. Regenerate the whole set together.

Each STL and universal 3MF sits on its print face. In each assembly record, multiply a column vector in millimetres by `print_to_frame` to place the part with the shutters closed. The axes point right, up and towards the viewer. The rear face of the wall is at zero. Filament pins start at the origin and extend along local Z before the `end_to_frame` transform.

The check reads both mesh formats, tests the B2 sockets against the installed back and a plain front, and sweeps a sheet from below with the four retaining springs in the loaded pose. It checks the border mask, socket roofs and solid intersections. It then measures distances between moving triangle meshes at each degree of the opening sequence. The mechanism has two free pivots per side. Follow the folding sequence in the assembly note.

## Slice

Use Bambu Studio 2.9.2.65 and the repository's P2S 0.4 mm Generic PLA settings. With `BAMBU_STUDIO` set to the executable path, run the following command to write temporary projects, previews and G-code outside the checkout.

```sh
python slice.py "$BAMBU_STUDIO" /tmp/balcony-slices hinge/Hinge-test.3mf 02-llibret-negre/*.3mf
```

The time and material figures use one part per plate, including machine preparation. Add the manual colour changes in the assembly note when printing the slab and rosette. The estimates exclude the time and purge material for those changes.
