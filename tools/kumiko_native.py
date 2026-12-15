# SPDX-License-Identifier: MIT
"""Export two-material P2S review projects for revised fronts on the standard back."""

import argparse
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
import xml.etree.ElementTree as ET
from zipfile import ZipFile

from back_registry import ROOT, require, verify
from verify_shared_backs import CORE

# One known plate, two identity components, cream then cedar. Exclude legacy poses.
TEMPLATE = "9a8148feeca6730d26e837e433a5895cd9b88b3068f5abf30c016058aa8ab320"
MODEL = "3D/Objects/object_1.model"
CONFIG = "Metadata/model_settings.config"


def export(folder, destination):
    data = verify()
    pack = ROOT / "website/downloads" / data["pairs"]["kumiko-K1"]["downloads"][1]
    require(sha256(pack.read_bytes()).hexdigest() == TEMPLATE, "P2S template")
    with ZipFile(pack) as archive:
        template = archive.read("Front.3mf")
    ET.register_namespace("", CORE[1:-1])
    destination.mkdir()
    for key, study in data["studies"].items():
        with ZipFile(folder / (key + ".3mf")) as source:
            raw = source.read("3D/3dmodel.model")
        require(sha256(raw).hexdigest() == study["model_xml"], key)
        root = ET.fromstring(raw)
        meshes = root.findall(".//{*}mesh")
        with ZipFile(BytesIO(template)) as src:
            model = ET.fromstring(src.read(MODEL))
            config = ET.fromstring(src.read(CONFIG))
            settings = json.loads(src.read("Metadata/project_settings.config"))
            colors = [
                b.get("displaycolor")[:7].upper() for b in root.findall(".//{*}base")
            ]
            require(colors == settings["filament_colour"], key + " colors")
            for index, (obj, part, mesh) in enumerate(
                zip(
                    model.findall(".//{*}object"),
                    config.findall(".//part"),
                    meshes,
                    strict=True,
                ),
                1,
            ):
                require(
                    part.find("metadata[@key='extruder']").get("value") == str(index),
                    key,
                )
                obj.remove(obj.find(CORE + "mesh"))
                obj.append(mesh)
                part.find("mesh_stat").set(
                    "face_count", str(len(mesh.find(CORE + "triangles")))
                )
                part.find("metadata[@key='source_file']").set("value", key + ".3mf")
            for meta in config.iter("metadata"):
                meta.set(
                    "value",
                    meta.get("value").replace("K1-P2S-Front", key + "-standard-Review"),
                )
            # Each plate has 82 layers. A fully solid shell avoids floating
            # filler diagnostics without turning off shell detection.
            settings["top_shell_layers"] = "82"
            changes = {
                "Metadata/project_settings.config": json.dumps(
                    settings, indent=2
                ).encode(),
                MODEL: ET.tostring(model),
                CONFIG: ET.tostring(config),
            }
            with ZipFile(destination / (key + ".3mf"), "w") as out:
                for name in src.namelist():
                    out.writestr(src.getinfo(name), changes.get(name, src.read(name)))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", type=Path)
    parser.add_argument("destination", type=Path)
    args = parser.parse_args()
    export(args.folder, args.destination)
