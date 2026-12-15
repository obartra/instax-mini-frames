"""Terracotta barrel tiles, moulded fascia courses and raised cobalt glaze."""

import math
from functools import lru_cache
from xml.etree import ElementTree

import cadquery as cq
import manifold3d as mf
import numpy as np

from geometry import HERE, box, move, placed, solid, turn, union

FACE = 3.4
FIT = 0.17
TILE_KEY = 18.0


def _barrels(width, count, amplitude, thickness):
    """Alternating tangent arcs. Both boundaries are concentric with each tile."""
    q = width / (4 * count)
    r = (q * q + amplitude * amplitude) / (2 * amplitude)
    half_angle = math.asin(q / r) / 2
    wire = cq.Workplane("XY").moveTo(-width / 2, -amplitude + thickness / 2)
    for side in (1, -1):
        offset = side * thickness / 2
        radius = r - offset
        x0 = radius * math.sin(half_angle)
        y0 = r - amplitude - radius * math.cos(half_angle)
        x1 = q * radius / r
        y1 = offset * (r - amplitude) / r
        if side == -1:
            wire = wire.lineTo(width / 2, -amplitude + offset)
        for n in range(count):
            x = 4 * q * n - width / 2
            wire = (
                wire.threePointArc((side * (x + x0), y0), (side * (x + x1), y1))
                .threePointArc(
                    (side * (x + 2 * q), amplitude + offset), (side * (x + 4 * q - x1), y1)
                )
                .threePointArc(
                    (side * (x + 4 * q - x0), y0), (side * (x + 4 * q), -amplitude + offset)
                )
            )
    return wire.close()


def _eaves(width, count, depth):
    # The section moves towards the bed joint as the roof comes forward.
    # The lip of each course overlaps the start of the next one.
    barrel = solid(_barrels(width, count, min(1.38, width / count * 0.176), 1.08).extrude(1))
    pieces = []
    for i in range(3):
        pose = move(0, 4.30 - i * 0.135 * depth / 3 - i * 0.17, i * depth / 3)
        pose[2, 2] = depth / 3
        pose[1, 2] = -0.135 * depth / 3
        pieces.append(placed(barrel, pose))
    # Full-width bedding bonds the troughs at the wall, leaving the tile
    # mouths hollow at the drip line. The print rests on the rear section.
    pieces.append(box(0, 1.62, 0, width - 2.2, 3.24, depth * 0.61))
    for x in (-TILE_KEY, TILE_KEY):
        pieces.append(box(x, -0.41, 0, 5.8, 1.78, 2.6))
    # Weld submicron intersections at the plinth before rounding to STL.
    return union(pieces).simplify(0.00001)


def _band(width, reach, start, height, bevel):
    return (
        box(0, reach / 2, start, width, reach, height)
        .edges("|Z")
        .fillet(0.79)
        .faces(">Z")
        .edges()
        .chamfer(bevel)
    )


def _lime(width, reach):
    # White render on the upper step and a chamfer under the clay string.
    return union(
        [_band(width, reach, 0, 3.08, 0.20), _band(width - 0.78, reach - 0.39, 2.84, 3.86, 0.56)]
    )


def _brick(width, reach):
    # Two stretcher courses with alternating mortar joints.
    pieces = []
    pitch = (width - 0.8) / 11
    for row in (0, 1):
        depth = reach - row * 0.52
        z0 = 1.87 * row
        course = solid(_band(width - row * 0.8, depth, z0, 1.98, 0.30))
        joints = [
            box(i * pitch, depth, z0 - 0.1, 0.67, 1.7, 2.3)
            for i in np.arange(-5 + row * 0.5, 5.5, 1)
        ]
        pieces.append(course - union(joints))
    return union(pieces)


def _ogee(width, reach):
    # A reverse curve behind the serrated course, with splayed dentils
    # supported by the coping. The tile bed is the print face.
    section = (
        cq.Workplane("YZ", origin=(-width / 2 + 0.96, 0, 0))
        .moveTo(0, 1.42)
        .lineTo(reach - 0.82, 1.42)
        .threePointArc((reach - 0.82 - math.sqrt(2), 3.42 - math.sqrt(2)), (reach - 2.82, 3.42))
        .threePointArc((reach - 4.82 + math.sqrt(2), 3.42 + math.sqrt(2)), (reach - 4.82, 5.42))
        .lineTo(0, 5.42)
        .close()
        .extrude(width - 1.92)
    )
    shapes = [
        _band(width, reach, 0, 1.71, 0.24),
        section,
        _band(width - 2, reach - 3.88, 5.23, 2.35, 0.44),
    ]
    pitch = (width - 2.24) / 14
    for x in np.arange(-6.5, 7) * pitch:
        tooth = (
            cq.Workplane("XY", origin=(x, reach - 2.30, 1.48))
            .rect(pitch - 0.86, 3.8)
            .workplane(offset=3.66)
            .center(0, -2.12)
            .rect(1.44, 3.18)
            .loft(ruled=True)
        )
        shapes.append(tooth)
    seams = [box(i * pitch, reach / 2 + 2.25, -1, 0.64, reach - 3.50, 10) for i in range(-5, 6, 2)]
    # Partial vertical joints stop short of the rear bonding land.
    return union(shapes) - union(seams)


def _ledge(kit, cuts, name, color, shape, level, key, roof=False):
    """Print a ledge upside down. The wall tabs share its first layer."""
    pose = move(0, level, FACE) @ turn("x", 90)
    tab_height = 1.56 if level < 0 else 2.1
    tabs = [box(x, -0.56, 0, 5.2, 1.74, tab_height) for x in (-key, key)]
    model = union([shape, *tabs])
    if roof:
        slots = [
            box(x, 1.0, -1, 5.8 + 2 * FIT, 3.2 + 2 * FIT, 2.30 + FIT) for x in (-TILE_KEY, TILE_KEY)
        ]
        model = model - union(slots)
    kit.add(name, color, model, pose)
    cuts.extend(
        box(x, level - tab_height / 2, 1.80, 5.2 + 2 * FIT, tab_height + 2 * FIT, 2.5)
        for x in (-key, key)
    )


def _roof(kit, number):
    cuts = []
    width, top, count, depth = {
        1: (104, 60.3, 14, 11.7),
        7: (79.3, 60.3, 12, 10.2),
        8: (104.8, 58.3, 12, 13.5),
    }[number]
    kit.add("Eaves", "terracotta", _eaves(width + 1.3, count, depth), move(0, top, FACE))
    if number == 1:
        color = "white to 3.08 mm, then terracotta"
        _ledge(kit, cuts, "Cornice-upper", color, _lime(width, 8.3), top, 33, True)
        _ledge(kit, cuts, "Cornice-lower", color, _lime(width - 1.2, 6.3), top - 6.70, 33)
    if number == 7:
        _ledge(kit, cuts, "Cornice-upper", "brick", _brick(width, 7.2), top, 27, True)
        _ledge(kit, cuts, "Cornice-lower", "brick", _brick(width - 0.8, 5.4), 54.9, 27)
    if number == 8:
        _ledge(kit, cuts, "Cornice", "terracotta", _ogee(width, 10.6), top, 34, True)
    return cuts


@lru_cache(None)
def _glaze(motif):
    # The traced paths are stored in mm about their tile centres, Y up.
    doc = ElementTree.parse(HERE / "tile-art.svg")
    path = doc.find(f".//{{*}}path[@id='{motif}']")
    contours = []
    for stroke in path.get("d").split("Z"):
        if stroke.strip():
            contours.append(
                np.array(
                    [[float(c) for c in point.split(",")] for point in stroke.strip()[1:].split()]
                )
            )
    return mf.CrossSection(contours).extrude(0.84)


def _azulejo(width, height, motif, reverse=False):
    base = (
        box(0, 0, 0, width, height, 2.12).edges("|Z").fillet(0.33).faces(">Z").edges().fillet(0.25)
    )
    relief = _glaze(motif)
    if reverse:
        relief = relief.mirror((1, 0, 0))
    return union([base, relief.translate((0, 0, 2.12))])


def _plaque(kit):
    # A separate frame gives the central glaze a single colour change.
    frame = (
        box(0, 0, 0, 16.2, 15.60, 3.98)
        .edges("|Z")
        .fillet(0.76)
        .cut(box(0, 0, -1, 12.94, 12.34, 7))
        .faces(">Z")
        .edges()
        .chamfer(0.51)
    )
    kit.add("Plaque-frame", "pine", frame, move(0, 53, 1.8))
    kit.add(
        "Plaque", "white to 2.12 mm, then cobalt", _azulejo(12.6, 12, "flowers"), move(0, 53, 1.8)
    )
    return [box(0, 53, 1.8, 16.2 + 2 * FIT, 15.60 + 2 * FIT, 2.7).edges("|Z").fillet(0.93)]


def _frieze(kit):
    cuts = []
    motifs = ["leaf", "curl", "sprig", "urn", "sprig", "curl", "leaf"]
    # The keys enter the sill, keeping the wall intact over the two lower
    # sockets. The rear faces of the tiles bed directly on the masonry.
    slots = []
    for i, motif in enumerate(motifs):
        x = (i - 3) * 14.60
        key = box(0, -6.58, 0, 3.80, 1.96, 1.58)
        tile = union([_azulejo(13.45, 12.52, motif, i > 3), key])
        kit.add(f"Frieze-{i + 1}", "white to 2.12 mm, then cobalt", tile, move(x, -36, FACE))
        slots.append(box(x, 0.50, -1, 3.80 + 2 * FIT, 2.16 + 2 * FIT, 2.30 + FIT))
    seams = [box(i * 14.6, 6.20, -1, 0.64, 2.10, 5) for i in np.arange(-2.5, 3)]
    sill = solid(_band(102.2, 6.20, 0, 2.71, 0.33)) - union([*seams, *slots])
    _ledge(kit, cuts, "Frieze-sill", "terracotta", sill, -42.26, 20)
    return cuts


def add_roof(kit, number):
    """Return the wall pockets in installed coordinates."""
    cuts = _roof(kit, number) if number in (1, 7, 8) else []
    if number == 4:
        cuts.extend(_plaque(kit))
    if number == 8:
        cuts.extend(_frieze(kit))
    return [solid(c) for c in cuts]
