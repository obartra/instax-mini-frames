"""Use Bambu Studio's slicer with the repository's P2S project template."""

import argparse
import json
import subprocess
import sys
import zipfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / "tools"))
import package_brutalist_bambu as pack


def slice_part(studio, path, output):
    folder = output.resolve() / path.stem
    folder.mkdir(parents=True, exist_ok=True)
    config = json.loads((HERE.parent / "bambu/project-settings.json").read_text())
    assert config["printer_settings_id"] == "Bambu Lab P2S 0.4 nozzle"
    assert config["filament_settings_id"] == ["Generic PLA @BBL P2S"]
    # Preserve the shared front process and use three perimeters for the loose parts.
    if path.stem != "Wall":
        pack.PROCESS["Kit"] = dict(
            pack.PROCESS["Back"],
            layer_height="0.16",
            wall_loops="3",
            top_shell_layers="5",
            bottom_shell_layers="4",
        )
    raw, _ = pack.project(
        path.read_bytes(),
        path.stem,
        "Front" if path.stem == "Wall" else "Kit",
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
        "layer_height = 0.16",
        "initial_layer_print_height = 0.2",
        "wall_loops = 3",
    ):
        if "; " + setting not in lines:
            raise ValueError(f"{path.name} missing {setting}")
    print(
        path.stem,
        *(
            line
            for line in lines
            if line.startswith(
                (
                    "; model printing time:",
                    "; total filament weight [g]",
                    "; total filament length [mm]",
                )
            )
        ),
    )


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("studio", type=Path)
    cli.add_argument("output", type=Path)
    cli.add_argument("parts", type=Path, nargs="+")
    args = cli.parse_args()
    for part in args.parts:
        slice_part(args.studio.resolve(), part, args.output)
