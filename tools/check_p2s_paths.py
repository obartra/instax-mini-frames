# SPDX-License-Identifier: MIT
"""Check Bambu Studio review slices. Input is an external directory of CLI outputs."""

import argparse
import json
from pathlib import Path
import re
import numpy as np
import shapely as sh
from back_registry import require


def paths(folder, offset, linear_only=False, model_only=False):
    report = json.loads((folder / "result.json").read_text())
    (plate,) = report["sliced_plates"]
    require(report["return_code"] == 0 and not plate["warning_message"], folder)
    raw = (folder / "plate_1.gcode").read_text()
    require(
        "; printer_settings_id = Bambu Lab P2S 0.4 nozzle" in raw
        and "; layer_height = 0.08\n" in raw,
        folder,
    )
    x = y = z = 0
    active = relative = False
    layers = {}
    for line in raw.splitlines():
        if line.startswith("; Z_HEIGHT:"):
            z = float(line.split(":")[1])
            active = True
        if line.startswith("; FEATURE:"):
            active = "Custom" not in line and not (model_only and "Support" in line)
        cmd = line.partition(" ")[0]
        if cmd in ("M82", "M83"):
            relative = cmd == "M83"
        if cmd not in ("G0", "G1", "G2", "G3"):
            continue
        fields = {
            k: float(v)
            for k, v in re.findall(r"([XYE])(-?[.0-9]+)", line.partition(";")[0])
        }
        end = (fields.get("X", x), fields.get("Y", y))
        if active and z and fields.get("E", 0) > 0 and end != (x, y):
            if linear_only and cmd in ("G2", "G3"):
                # Omit arcs entirely. Never substitute a chord as evidence of coverage.
                x, y = end
                continue
            require(relative and cmd == "G1", "unsupported extrusion")
            layers.setdefault(z, []).append(((x, y), end))
        x, y = end
    return raw, {
        z: sh.linestrings(np.array(lines) - offset) for z, lines in layers.items()
    }


def check_kumiko(folder):
    for i in range(1, 9):
        key = f"K{i}"
        raw, layers = paths(folder / key, [128, 128])
        require(len(layers) == 82 and raw.splitlines().count("T1") == 1, key)
        for x in (-30, 30):
            for y in (-29, 29):
                d = {
                    z: sh.distance(sh.Point(x, y), l).min()
                    for z, l in layers.items()
                    if z < 2.35
                }
                require(min(v for z, v in d.items() if z < 1.9) > 1.4, key + " socket")
                require(
                    [z for z, v in d.items() if v < 0.4]
                    == [1.96, 2.04, 2.12, 2.20, 2.28],
                    key + " roof",
                )


def check(folder):
    check_kumiko(folder)
    for key, shift, first, limit in [
        ("standard", 0, 5.24, 3.0),
        ("G04-existing-fitted", -0.35, 2.44, 1.9),
    ]:
        # Studio centers each imported bounding box. G04 spans -43.05 to 43.75.
        raw, layers = paths(folder / key, [128 + shift, 128])
        require(len(layers) == 98, key)
        for x, y in [(-36, -18), (-36, 18), (36, 0)]:
            require(
                min(
                    sh.distance(sh.Point(x, y), l).min()
                    for z, l in layers.items()
                    if z < limit
                )
                > 3.29,
                key + " magnet",
            )
        for y in (-27.55, 27.55):
            points = sh.points(np.linspace(-5, 5, 51), np.full(51, y))
            for z in np.round(first + np.arange(15) * 0.08, 2):
                worst = sh.distance(points[:, None], layers[z]).min(axis=1).max()
                require(worst < 0.02, f"{key} rail at {y}, Z {z}")
        if shift:
            require("; wall_generator = arachne" in raw, key + " generator")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", type=Path)
    check(parser.parse_args().folder)
