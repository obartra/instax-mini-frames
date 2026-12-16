"""Trace the four ink panels from the supplied 756 × 1344 railing study."""

import sys
from pathlib import Path

import numpy as np
from PIL import Image
from shapely import box, union_all

from geometry import HERE


def trace(source):
    ink = np.asarray(Image.open(source).convert("L")) < 128
    if ink.shape != (1344, 756):
        raise ValueError("Use the original railing-scroll-panels.jpg.")
    paths = []
    for left, right in [(20, 210), (224, 406), (430, 533), (560, 735)]:
        runs = []
        for y in range(520, 820):
            edges = np.flatnonzero(np.diff(np.r_[False, ink[y, left:right], False]))
            runs.extend(box(left + a, y, left + b, y + 1) for a, b in edges.reshape(-1, 2))
        panel = union_all(runs).buffer(1.6).buffer(-1.6).simplify(0.84)
        assert panel.geom_type == "Polygon"
        contours = []
        for ring in [panel.exterior, *panel.interiors]:
            xy = " ".join(f"{x:.1f},{y - 520:.1f}" for x, y in list(ring.coords)[:-1])
            contours.append("M " + xy + " Z")
        d = " ".join(contours)
        paths.append(f'  <path fill-rule="evenodd" d="{d}"/>')
    svg = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 756 300">', *paths, "</svg>"]
    (HERE / "scrolls.svg").write_text("\n".join(svg) + "\n")


if __name__ == "__main__":
    trace(Path(sys.argv[1]))
