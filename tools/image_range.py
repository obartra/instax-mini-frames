# SPDX-License-Identifier: MIT
"""Measure image-center allowances from installed models without assuming a margin split."""

import argparse
from pathlib import Path
import numpy as np
from visibility_atlas import ROWS, assembly, scene, require


def interval(extrema, play=0.15):
    """Intersect all 62 x 46 image placements that cover the visible sample cells."""
    first, last, half_height = extrema
    return last - 31 + play, first + 31 - play, 23 - half_height - play


def measure(key, args):
    front, extra, back, gate, size, image = assembly(key, args)
    for part in back + gate:
        part[:, :, 2] -= 0.05
    world, bindings = scene(front + extra + back + gate)
    long = int(np.argmax(size))
    sign = np.sign(image[long] + image[long + 2])
    require(sign != 0, key)
    # Work in sheet coordinates with the wide margin on the negative side.
    # Include the union of sheet locations at the four play limits.
    pitch = 0.10
    x, y = np.mgrid[-43.1:43.11:pitch, -27.1:27.11:pitch].reshape(2, -1)
    xy = np.column_stack([x * sign, y])[:, :: 1 if long == 0 else -1]
    starts = np.float32(np.column_stack([xy, np.full(len(x), -0.40)]))
    exposed = np.zeros(len(x), bool)
    for angle, az in [(0, 0)] + [(d, a) for d in (6, 15) for a in range(0, 360, 45)]:
        t, p = np.deg2rad([angle, az])
        n = np.float32([np.sin(t) * np.cos(p), np.sin(t) * np.sin(p), np.cos(t)])
        exposed |= world.run(starts, np.tile(n, (len(x), 1))) < 0
    require(exposed.any(), key)
    result = interval(
        (
            x[exposed].min() - pitch / 2,
            x[exposed].max() + pitch / 2,
            np.abs(y[exposed]).max() + pitch / 2,
        )
    )
    print(key, *[f"{v:.2f}" for v in result], flush=True)


def edge_control(key, args):
    """Probe 0.08 mm of the border just outside the image at full lateral play."""
    from back_exposure import original

    front, _, _, _, _, im = assembly(key, args)
    samples = []
    for i in range(2):
        for sign in (-1, 1):
            lo = im[:2].copy()
            hi = im[2:].copy()
            inner = lo[i] + 0.15 if sign < 0 else hi[i] - 0.15
            lo[i] = inner + min(0, sign * 0.08)
            hi[i] = inner + max(0, sign * 0.08)
            samples.append(
                np.mgrid[lo[0] + 0.005 : hi[0] : 0.01, lo[1] + 0.005 : hi[1] : 0.01]
                .reshape(2, -1)
                .T
            )
    xy = np.concatenate(samples)
    rays = np.float32(np.column_stack([xy, np.full(len(xy), -0.40)]))
    for label, parts in [("original", original(key, args)[0]), ("revised", front)]:
        world, bindings = scene(parts)
        mask = np.zeros(len(xy), bool)
        for az in range(0, 360, 45):
            t, p = np.deg2rad([15, az])
            n = np.float32([np.sin(t) * np.cos(p), np.sin(t) * np.sin(p), np.cos(t)])
            mask |= world.run(rays, np.tile(n, (len(rays), 1))) < 0
        print(key, label, int(mask.sum()), flush=True)
        require(bool(mask.any()) == (label == "original"), key + " edge control")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ("fronts", "edges", "releases", "kumiko"):
        parser.add_argument(name, type=Path)
    parser.add_argument("keys", nargs="*")
    args = parser.parse_args()
    for key in args.keys or sorted(ROWS):
        measure(key, args)
        if key in ("greco-roman-G02", "greco-roman-G05"):
            edge_control(key, args)
