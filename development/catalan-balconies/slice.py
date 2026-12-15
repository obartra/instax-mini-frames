"""Use Bambu Studio's slicer with the repository's P2S project template."""

import argparse
import hashlib
import json
import re
import subprocess
import sys
import zipfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / "tools"))
import package_brutalist_bambu as pack


def slice_part(studio, path, output):
    folder = output.resolve() / path.parent.name / path.stem
    folder.mkdir(parents=True, exist_ok=True)
    config = json.loads((HERE.parent / "bambu/project-settings.json").read_text())
    assert config["printer_settings_id"] == "Bambu Lab P2S 0.4 nozzle"
    assert config["filament_settings_id"] == ["Generic PLA @BBL P2S"]
    # Preserve the shared front process and use three perimeters for the loose parts.
    pack.PROCESS["Front"]["layer_height"] = "0.12"
    process = {"Wall": "Front", "Back": "Back"}.get(path.stem, "Kit")
    if process == "Kit":
        pack.PROCESS["Kit"] = dict(
            pack.PROCESS["Back"],
            layer_height="0.12",
            wall_loops="3",
            top_shell_layers="5",
            bottom_shell_layers="5",
        )
    if path.stem == "Awning":
        pack.PROCESS["Kit"].update(brim_type="outer_only", brim_width="5", brim_object_gap="0.1")
    digest = hashlib.sha256(path.read_bytes()).hexdigest()
    details = folder / "estimate.json"
    settings = pack.PROCESS[process]
    height = float(settings["layer_height"])
    raw, _ = pack.project(
        path.read_bytes(),
        path.stem,
        process,
        config,
        [config["printer_settings_id"]],
    )
    source = folder / "source.3mf"
    source.write_bytes(raw)
    with (folder / "slice.log").open("w") as log:
        subprocess.run(
            [
                studio,
                "--debug",
                "2",
                "--orient",
                "0",
                "--arrange",
                "0",
                "--slice",
                "0",
                "--outputdir",
                str(folder),
                "--export-3mf",
                "view.3mf",
                str(source),
            ],
            cwd=folder,
            stdout=log,
            stderr=subprocess.STDOUT,
            check=True,
        )
    with zipfile.ZipFile(folder / "view.3mf") as result:
        code = result.read("Metadata/plate_1.gcode")
    (folder / "part.gcode").write_bytes(code)
    lines = code.decode().splitlines()
    for setting in (
        "printer_settings_id = Bambu Lab P2S 0.4 nozzle",
        "enable_support = 0",
        f"layer_height = {height:g}",
        "filament_type = PLA",
        "nozzle_diameter = 0.4",
        "brim_type = outer_only" if path.stem == "Awning" else "brim_type = no_brim",
        "raft_layers = 0",
        "initial_layer_print_height = 0.2",
        f"wall_loops = {settings['wall_loops']}",
    ):
        if "; " + setting not in lines:
            raise ValueError(f"{path.name} missing {setting}")

    def value(key):
        return re.search(key, code[:1500].decode()).group(1)

    details_data = dict(
        sha256=digest,
        layer=height,
        model=value(r"model printing time: ([^;]+)"),
        total=value(r"total estimated time: (.+)"),
        grams=float(value(r"total filament weight .* : (.+)")),
        mm=float(value(r"total filament length .* : (.+)")),
    )
    if details_data["mm"] <= 0:
        raise ValueError(f"No material for {path}")
    if path.stem == "Awning":
        from balcony_palette import AWNING_LAYERS, HEIGHTS
        z_values = [float(m.group(1)) for line in lines
                    if (m := re.fullmatch(r";\s*Z_HEIGHT:\s*([\d.]+)\s*", line))]
        assert len(z_values) >= max(AWNING_LAYERS), (path, len(z_values))
        for layer in AWNING_LAYERS:
            assert abs(z_values[layer - 1] - float(HEIGHTS[layer])) < 0.005, (layer, z_values[layer - 1])
        details_data["layer_changes_verified"] = list(AWNING_LAYERS)
        details_data["brim_width_mm"] = 5
    details.write_text(json.dumps(details_data, indent=2))
    return details_data


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("studio", type=Path)
    cli.add_argument("output", type=Path)
    cli.add_argument("parts", type=Path, nargs="+")
    args = cli.parse_args()
    for part in args.parts:
        print(part, slice_part(args.studio.resolve(), part, args.output), flush=True)
