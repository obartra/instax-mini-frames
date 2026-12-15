# SPDX-License-Identifier: MIT
"""Offline P2S review jobs. No printer, upload or public downloads."""

from pathlib import Path
import subprocess
from back_registry import read, SHARED, space_age_files, require
from package_brutalist_bambu import project, TEMPLATE
from check_space_age_paths import first_layer
import argparse
from zipfile import ZipFile
from hashlib import sha256


def run(folder, source, key, exe):
    out = folder / key
    out.mkdir()
    if key in ("standard", "R03-fitted"):
        from native_back_mesh import prepare

        source = prepare(key, source, out / "surface.3mf")
    if key == "C1":
        from native_back_mesh import translated

        source = translated(source, out / "surface.3mf")
    front = len(key) == 3 and key[1:].isdigit()
    cfg = read(TEMPLATE)
    settings = dict(
        layer_height="0.08",
        initial_layer_print_height=str(first_layer(key)),
        enable_support=str(int(key != "standard")),
        wall_generator="arachne",
        enable_arc_fitting="0",
        sparse_infill_density="15%",
        sparse_infill_pattern="gyroid",
        wall_loops="3",
        elefant_foot_compensation="0",
    )
    if key in ("G01", "G02", "G05"):
        settings.update(
            support_type="normal(auto)",
            support_threshold_angle="30",
            support_remove_small_overhang="0",
        )
    if key == "G02":
        settings.update(wall_generator="classic", detect_thin_wall="1")
    if key == "R10":
        settings["top_shell_layers"] = "20"
    data, _ = project(
        source.read_bytes(),
        key,
        "Front" if front else "Back",
        cfg,
        [cfg["printer_settings_id"]],
        review=settings,
    )
    slice_project(out, data, exe)


def slice_project(out, data, exe):
    path = out / "input.3mf"
    path.write_bytes(data)
    with (out / "slice.log").open("w") as log:
        subprocess.run(
            [
                exe,
                "--orient",
                "0",
                "--arrange",
                "0",
                "--slice",
                "0",
                "--outputdir",
                out,
                "--export-3mf",
                "native.3mf",
                path,
            ],
            stdout=log,
            stderr=subprocess.STDOUT,
            check=True,
        )


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("fronts", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("slicer")
    parser.add_argument("ids", nargs="*")
    parser.add_argument("--kumiko", type=Path)
    args = parser.parse_args()
    from back_registry import verify

    pairs = verify()["pairs"]
    records = read(SHARED / "space-age/precision.json")
    codes = {pairs["space-age-" + name]["back"]: name for name in records}
    args.output.mkdir(exist_ok=True)
    for key in args.ids or [*sorted(codes), *records]:
        if key in codes:
            source = space_age_files(codes[key], key)["Back"]
        else:
            require(key in records, key)
            source = args.fronts / (key + "-Front.3mf")
            with ZipFile(source) as z:
                require(
                    sha256(z.read("3D/3dmodel.model")).hexdigest()
                    == records[key]["model_sha256"],
                    key,
                )
        run(args.output, source, key, args.slicer)
    if args.kumiko:
        for key in sorted(read(SHARED / "Native.json")):
            if key.startswith("K"):
                out = args.output / key
                out.mkdir()
                slice_project(
                    out, (args.kumiko / (key + ".3mf")).read_bytes(), args.slicer
                )
