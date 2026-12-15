# SPDX-License-Identifier: MIT
"""Optional PrusaSlicer CLI cross-check for the P1 front kit. No printer I/O."""

import argparse
import json
from pathlib import Path
import subprocess

from hashlib import sha256
from zipfile import ZipFile
from back_registry import SHARED, read, require


def first_layer(fid):
    return {"R10": 0.18, "R12": 0.18, "R14": 0.28}.get(fid, 0.20)


def inspect_paths(path, first=0.2):
    # The CLI job below uses absolute coordinates, absolute E, and linear paths.
    z = previous = None
    layers = {}
    kind = ""
    e = 0
    with path.open() as stream:
        for line in stream:
            if line.startswith(";Z:"):
                z = float(line[3:])
                require(previous is None or z > previous, "layer order")
                layers[z] = [0, 0]
                previous = z
            elif line.startswith(";TYPE:"):
                kind = line[6:].strip()
            elif line.startswith(("M83", "G91 ", "G2 ", "G3 ")):
                raise ValueError("unsupported motion mode")
            elif line.startswith(("G1 ", "G92 ")) and " E" in line:
                cmd = line.split(";")[0].split()
                fields = {s[0]: float(s[1:]) for s in cmd[1:]}
                if "E" not in fields:
                    continue
                deposited = cmd[0] == "G1" and fields["E"] > e
                e = fields["E"]
                if not deposited or not ("X" in fields or "Y" in fields):
                    continue
                require(
                    all(0 <= fields[a] <= 256 for a in "XY" if a in fields), "plate"
                )
                if z is None or kind in ("Custom", "Skirt/Brim"):
                    continue
                if kind.startswith("Support material"):
                    layers[z][1] += 1
                else:
                    require(
                        "perimeter" in kind.lower()
                        or "infill" in kind.lower()
                        or kind in ("Gap fill", "Ironing"),
                        kind,
                    )
                    layers[z][0] += 1
    require(layers and all(x + y for x, y in layers.values()), "empty layer")
    require(list(layers.keys())[0] == first, "first layer")
    # Support can have its own intermediate Z values.
    model = [z for z, (x, _) in layers.items() if x]
    require(model, "no model extrusion")
    require(
        all(abs(z - (first + n * 0.08)) < 1e-4 for n, z in enumerate(model)), "pitch"
    )
    return dict(
        layers=len(layers),
        model_layers=sum(x > 0 for x, y in layers.values()),
        support_layers=sum(y > 0 for x, y in layers.values()),
    )


def slice_front(executable, source, output, first):
    job = [
        executable,
        "--export-gcode",
        "--threads",
        "2",
        "--layer-height",
        "0.08",
        "--first-layer-height",
        str(first),
        "--nozzle-diameter",
        "0.4",
        "--filament-diameter",
        "1.75",
        "--support-material",
        "--support-material-auto",
        "--fill-density",
        "15%",
        "--perimeters",
        "3",
        "--center",
        "128,128",
        "--bed-shape",
        "0x0,256x0,256x256,0x256",
        "--output",
        output,
        source,
    ]
    run = subprocess.run(
        job, text=True, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, check=True
    )
    require(
        "Slicing result exported" in run.stdout
        and not any(
            word in run.stdout.lower() for word in ("warning", "error", "repair")
        ),
        run.stdout,
    )
    return inspect_paths(output, first)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--slicer", default="prusa-slicer")
    args = parser.parse_args()
    studies = read(SHARED / "space-age/precision.json")
    args.output.mkdir()
    for i in range(1, 19):
        fid = f"R{i:02}"
        path = args.directory / (fid + "-Front.3mf")
        record = studies[fid]
        with ZipFile(path) as archive:
            digest = sha256(archive.read("3D/3dmodel.model")).hexdigest()
        require(digest == record["model_sha256"], fid + " input mesh")
        result = slice_front(
            args.slicer, path, args.output / (fid + ".gcode"), first_layer(fid)
        )
        require(all(record[k] == v for k, v in result.items()), fid + " changed layers")
        print(fid, json.dumps(result), flush=True)
