<p align="center">
  <a href="https://obartra.github.io/instax-mini-frames/">
    <img src="assets/readme/banner.png" alt="Instax Mini Frames: proper frames for fridge photos. A gold Rococo frame, a columned Greco-Roman frame, a pink triangular Space Age frame, a square gray Brutalist frame a Kumiko lattice frame and a miniature Mediterranean balcony stuck to a fridge door." width="100%">
  </a>
</p>

# Instax Mini Frames

**Proper frames for fridge photos.** Free, 3D printable magnetic frames for Instax Mini prints, in six collections. Print one in your colors, slide a photo in and stick it up.

**[Browse the frames](https://obartra.github.io/instax-mini-frames/)** | **[Download models](https://obartra.github.io/instax-mini-frames/downloads/)** | **[Assembly guide](https://obartra.github.io/instax-mini-frames/guide/)**

<p align="center">
  <a href="https://obartra.github.io/instax-mini-frames/rococo/"><img src="assets/readme/rococo.png" width="150" height="150" alt="Gold Rococo frame on a red fridge door"></a>
  <a href="https://obartra.github.io/instax-mini-frames/greco-roman/"><img src="assets/readme/greco-roman.png" width="150" height="150" alt="Columned Greco-Roman frame on a white and blue fridge door"></a>
  <a href="https://obartra.github.io/instax-mini-frames/space-age/"><img src="assets/readme/space-age.png" width="150" height="150" alt="Pink triangular Space Age frame on a turquoise fridge door"></a>
  <a href="https://obartra.github.io/instax-mini-frames/brutalist/"><img src="assets/readme/brutalist.png" width="150" height="150" alt="Gray Brutalist frame on a slate blue fridge door"></a>
  <a href="https://obartra.github.io/instax-mini-frames/kumiko/"><img src="assets/readme/kumiko.png" width="150" height="150" alt="Kumiko lattice frame on a brushed steel fridge door"></a>
  <a href="https://obartra.github.io/instax-mini-frames/mediterranean-balconies/"><img src="assets/readme/mediterranean-balconies.png" width="150" height="150" alt="Mediterranean balcony on a sage-green fridge door"></a>
</p>

- **[Rococo](https://obartra.github.io/instax-mini-frames/rococo/)**: Carved flowers and curves, after French frames of the 1730s and 40s.
- **[Greco-Roman](https://obartra.github.io/instax-mini-frames/greco-roman/)**: Columns, arches and pediments, after classical architecture, in one color.
- **[Space Age](https://obartra.github.io/instax-mini-frames/space-age/)**: Puffy shells, sculpted rims and playful picture windows.
- **[Brutalist](https://obartra.github.io/instax-mini-frames/brutalist/)**: Deep recesses, ribs and slabs, after concrete architecture, in one color.
- **[Kumiko](https://obartra.github.io/instax-mini-frames/kumiko/)**: Geometric lattice in washi and cedar colors.

- **[Mediterranean Balconies](https://obartra.github.io/instax-mini-frames/mediterranean-balconies/)**: Eight miniature façades with shutters, wrought iron and ceramic relief. Multi-part STL and universal 3MF kits.

The galleries show front, angled, back and exploded views. Switch on the photo outline to see what each opening covers. All colors are suggestions.

## What you need

- A front and its matching back, printed separately in PLA
- Three disc magnets, 6 mm across and 3 mm thick
- Glue that suits your filament
- An Instax Mini print, 86 × 54 mm. It goes in untrimmed and the frame covers the white border.

## Downloads

Pick a single frame or a whole collection on the [download page](https://obartra.github.io/instax-mini-frames/downloads/). It labels every package, so you can see which parts are included.

| Your setup | Choose | What you get |
| --- | --- | --- |
| Space Age, Kumiko or Rococo | 3MF kit | Matched models and print notes. Rococo includes the decorative mat |
| Bambu printer where listed | Bambu Studio 3MF | Editable projects with part and color assignments, plus settings for 16 Bambu printer models with a 0.4 mm nozzle |
| Another printer or slicer | STL + universal 3MF | Separate components in millimeters. Import the front components together at their shared origin |
| A whole collection | Collection ZIP | A folder or ZIP for each design, in the listed format |

Choose your own printer, filament and plate, arrange the parts and re-slice.

The [production kits](development/shared-backs/Production.md) use four backs across 57 designs. **▲ standard** fits 51, including every revised Kumiko and Space Age front. Four share the Greco-Roman back. Colosseum Arcade and Canted Octagon each have a dedicated back. Keep older downloads together with their original parts.

## Assembly

1. Let the prints cool, then clear loose strings from the photo entry and channel.
2. Glue the three magnets into the rear pockets and let them cure.
3. Check the empty fit. For Rococo, align and bond the mat to the carving before fitting the back.
4. Glue the mating surfaces only. Keep glue out of the photo channel.
5. Once the glue has cured, slide the photo in from the entry edge shown for your design.

The back stays on for good. To change the photo, slide it out the way it went in. Shaped openings cover part of the picture, so use the photo outline in the gallery to pick a frame that suits it. The [illustrated guide](https://obartra.github.io/instax-mini-frames/guide/) has the details.

## Share your make

The Rococo frames are on [Printables](https://www.printables.com/model/1920140-rococo-instax-mini-magnetic-frames-8-designs) and [MakerWorld](https://makerworld.com/en/models/3636176-rococo-instax-mini-magnetic-frames-8-designs). Photos, color combinations and feedback are welcome there.

Follow the Instax Mini Frames collections on [Printables](https://www.printables.com/@OsBartra_5700018/collections/3996621) and [MakerWorld](https://makerworld.com/en/collections/43668243-instax-mini-frames) as more styles are added.

## Working on the project

| Where | What |
| --- | --- |
| [`website/`](website/) | The site: collection galleries, guide, download page and the per-design download ZIPs |
| [`catalog/`](catalog/) | Model catalog, per-collection records and the printer list |
| [`tools/`](tools/) and [`tests/`](tests/) | Site build, download packaging, checks and README artwork |
| [`development/`](development/) | Shared back models and the inputs used to fit fronts to them |
| [`assets/`](assets/) | README artwork, the social preview and the sample photo used in renders |

Build the site with `python3 tools/build_pages.py`. Its checks cover internal links, model archives, collection membership, metadata and shared assets. The build also assembles each collection ZIP from the per-design ZIPs. Only the current designs are kept here.

## License

Frame designs, renders and documentation are **CC0**. Source code is **MIT**. See the [license scope](LICENSING.md), the [provenance notes](PROVENANCE.md) and the [license page](https://obartra.github.io/instax-mini-frames/license/).

<sub>Instax is a FUJIFILM trademark. This is an independent project.</sub>
