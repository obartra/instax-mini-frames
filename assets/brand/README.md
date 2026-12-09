# Brand assets

## Instax Mini Frames logo

![Instax Mini Frames logo](instax-mini-frames.svg)

The editable SVG wordmark combines a photograph, a lattice strip, an ornamental
curve and a rounded orange surround for the three collections. It is an
illustrative brand mark, not a model preview. It uses no external fonts or
embedded raster files and follows the project’s CC0 dedication. The website is
[Instax Mini Frames](https://obartra.github.io/instax-mini-frames/).

## Rococo project icon

![Segmental Arch rendered with a simulated coastal photo](project-icon.png)

The icon uses the **actual current Segmental Arch printable mesh**, with a
simulated coastal photograph placed inside the real aperture. Its gold ornament
and warm-white mat are illustrative color choices. The model geometry is unchanged.

The photograph was created with the built-in image-generation tool on
November 17, 2026. It depicts an imagined coastal scene, rather than a documented
place or a contributor’s personal photo. The frame was rendered from CAD; it was
not generated as part of that photograph.

- [Original simulated photo](simulated-coastal-photo.png)
- [Exact prompt, asset hash and model provenance](generation-record.json)
- [CAD rendering script](../../source/render_project_icon.py)

With the [CAD dependencies](../../source/requirements.txt) installed, rebuild from
the repository root:

```sh
python source/render_project_icon.py
```

The saved photo is a cached input, so rebuilding the icon requires no image
inference. It is resized and quantized for the renderer’s photo material.
The script checks that the native frame project remains unchanged.

These image assets and this documentation follow the project’s
[CC0 dedication](../../LICENSES/CC0-1.0.txt), to the extent rights exist and can
be waived. The rendering code is [MIT](../../LICENSES/MIT.txt).
