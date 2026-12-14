# SPDX-License-Identifier: MIT
"""Check the active pair ledger. Never substitute a model based on its label."""

from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
import struct
import xml.etree.ElementTree as ET
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
SHARED = ROOT / "development/shared-backs"
LEDGER = ROOT / "catalog/back-registry.json"


def read(path):
    return json.loads((ROOT / path).read_text())


def require(ok, key):
    if not ok:
        raise ValueError(f"back registry mismatch: {key}")


def geometry(payload):
    """Hash ordered raw binary64 coordinates and indices, independent of packaging."""
    with ZipFile(BytesIO(payload)) as archive:
        root = ET.fromstring(archive.read("3D/3dmodel.model"))
    require(root.get("unit", "millimeter") == "millimeter", "units")
    (mesh,) = root.findall(".//{*}mesh")
    require(not root.findall(".//{*}component[@transform]"), "nested transform")
    digest = sha256()
    for tag, keys, fmt, cast in [
        ("vertex", "xyz", "<3d", float),
        ("triangle", ("v1", "v2", "v3"), "<3Q", int),
    ]:
        nodes = mesh.findall(".//{*}" + tag)
        require(nodes, tag)
        digest.update(struct.pack("<Q", len(nodes)))
        for node in nodes:
            digest.update(struct.pack(fmt, *(cast(node.attrib[k]) for k in keys)))
    return digest.hexdigest()


def subjects(path):
    with ZipFile(path) as archive:
        require(len(set(archive.namelist())) == len(archive.namelist()), path)
        parts = [archive.read(f"Universal/{part}.3mf") for part in ("Front", "Back")]
    return [sha256(p).hexdigest() for p in parts], geometry(parts[1])


def development_assignments(data, controls=False):
    """Resolve the proposed set without changing the download ledger."""
    plan = {key: row["back"] for key, row in data["pairs"].items()}
    group = data["common_carrier"]
    source = group["source"]
    require(
        source == "greco-roman-G04" and plan[source] == "G04-existing-fitted", source
    )
    expected = {k for k, back in plan.items() if back == "Thin-Shared"} | {source}
    require(sorted(group["fronts"]) == sorted(expected), "carrier coverage")
    require(set(group["M1_front_sha256"]) == expected, "mask coverage")
    for key in expected:
        plan[key] = plan[source]
    for key, study in data["studies"].items():
        plan["kumiko-" + key] = study["back"]
    for key, proposal in data["development_pairs"].items():
        plan[key] = proposal["back"]
    if controls:
        return plan
    review = data["edge_studies"]
    co = "rococo-canted-octagon"
    require(
        review["adopted"] is False and review["status"] == "development only",
        "adoption",
    )
    require(set(review["assemblies"]) == expected | {co}, "edge coverage")
    files = set()
    for key, row in review["assemblies"].items():
        name = "CO-R3" if key == co else "D1"
        require(
            row["back_type"] == name and row["Back_file"] == name + ".3mf",
            key + " back",
        )
        if key == co:
            require(
                row["Mat_file"] == "Mat.3mf"
                and row["Front_file"] == "Canted.3mf"
                and row["back_translation"] == [0, 0, -4.12],
                key,
            )
        else:
            code = key[-3:]
            require(
                row["Front_file"] == code + "-M2.3mf" and row["id"] == code,
                key + " front",
            )
            gated = code in {"G06", "G08"}
            require(
                row["Gate_file"] == ("D1-Gate.3mf" if gated else None), key + " gate"
            )
            pose = row["Back_print_to_assembly_matrix"]
            require([r[3] for r in pose[:2]] == row["film_center_xy_mm"], key + " film")
            if gated:
                gate = row["Gate_print_to_assembly_matrix"]
                require(
                    gate[:2] == pose[:2] and gate[2][3] == pose[2][3] - 1.08,
                    key + " gate placement",
                )
        files.update(v for k, v in row.items() if k.endswith("_file") and v)
        plan[key] = name
    require(files == set(review["model_xml_sha256"]), "study models")
    return plan


def verify(releases=None):
    data = read(LEDGER)
    rows = data["pairs"]
    models = data["backs"]
    downloads = read("catalog/collections.json")["designs"]
    require(downloads == read("website/downloads/catalog.json")["designs"], "downloads")
    require(
        len(rows) == len(downloads) and set(rows) == {d["key"] for d in downloads},
        "coverage",
    )
    require(set(models) == {"A1"} | {r["back"] for r in rows.values()}, "back coverage")
    known = [m["mesh"] for m in models.values() if m.get("mesh")]
    require(len(set(known)) == len(known), "duplicate mesh identity")
    for code in ("A1", "B2"):
        raw = (SHARED / code / "Back.3mf").read_bytes()
        require(
            geometry(raw) == models[code]["mesh"]
            and sha256(raw).hexdigest() == models[code]["source"],
            code,
        )
    galleries = {
        family: {r["id"]: r for r in read("website/" + family + "/frames.json")}
        for family in ("brutalist", "kumiko", "rococo")
    }
    renders = {r["id"]: r for r in read("catalog/space-age-renders.json")["frames"]}
    for d in downloads:
        key = d["key"]
        row = rows[key]
        if d["family"] in galleries:
            require(
                row["entry"] == galleries[d["family"]][d["id"]]["loading"],
                key + " loading",
            )
        require(row["downloads"] == [d["portable"], d["bambu"]], key)
        if not d["portable"]:
            require(
                d.get("availability") == "pending" and d["family"] == "space-age", key
            )
            continue
        if d["portable"].startswith("https://"):
            if releases is None:
                continue
            path = releases / Path(d["portable"]).name
        else:
            path = ROOT / "website/downloads" / d["portable"]
        hashes, mesh = subjects(path)
        require(row["members"] == hashes and models[row["back"]]["mesh"] == mesh, key)
    for family in ("brutalist", "greco-roman", "space-age"):
        catalog = read(f"catalog/{family}.json")
        for design in catalog.get("frames", catalog.get("designs")):
            key = family + "-" + design["id"]
            row = rows[key]
            if family == "space-age":
                evidence = design["selection_verification"]
                render = renders[design["id"]]
                require(
                    row["registration"]
                    == "catalog/space-age-renders.json#" + design["id"]
                    and render["pair_sha256"] == row["pair"]
                    and set(render["print_to_installed_transforms_world_y_up"])
                    == {"Front", "Back"}
                    and render["physical_photo_outline"]["nominal_sheet_size_mm"]
                    == [86, 54],
                    key + " pose",
                )
                require(
                    models[row["back"]]["source"] == evidence["current_back_sha256"]
                    and row["pair"]
                    == design["pair_sha256"]
                    == evidence["current_pair_sha256"]
                    and row["entry"] == design["photo_entry"],
                    key,
                )
            elif family == "brutalist":
                require(
                    row["back"] == design["shared_back"]
                    and row["pose"] == design["print_to_installed_transforms"],
                    key,
                )
            else:
                require(
                    row["back"] == design["back_type"]
                    and row["entry"] == design["assembly"]["entry"]
                    and row["assembly"] == design["assembly"],
                    key,
                )
    for key, proposal in data["development_pairs"].items():
        require(
            proposal["source_mesh"] == models[rows[key]["back"]]["mesh"]
            and proposal["back"] not in models
            and (ROOT / proposal["recipe"]).is_file(),
            key + " prototype",
        )
    candidates = read(SHARED / "kumiko-B2/fronts.json")
    require(
        candidates["back_type"] == "B2"
        and candidates["back_3mf_sha256"] == models["B2"]["source"],
        "development",
    )
    for front in candidates["fronts"]:
        row = rows["kumiko-" + front["id"]]
        require(
            row["members"][0] == front["baseline_front_sha256"] and row["back"] != "B2",
            front["id"],
        )
    require(set(data["studies"]) == {f"K{i}" for i in range(1, 9)}, "study coverage")
    for key, study in data["studies"].items():
        if key not in ("K1", "K2"):
            path = SHARED / "kumiko-B2/studies" / f"{key}-Front.3mf"
            with ZipFile(path) as archive:
                digest = sha256(archive.read("3D/3dmodel.model")).hexdigest()
            require(study["model_xml"] == digest, key + " mesh")
        require(
            study["front_translation"] == [0, 0, 0]
            and study["back_translation"] == [0, 0, -6.4]
            and study["film_xy"] == models["B2"]["sheet_in_back_xy"]
            and study["image_xy"] == models["B2"]["image_in_back_xy"],
            key + " pose",
        )
        require(
            study["id"] == key
            and study["back"] == "B2"
            and rows["kumiko-" + key]["back"] != "B2",
            key,
        )
    development_assignments(data)
    return data


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--releases", type=Path, help="directory of Rococo Universal ZIPs"
    )
    args = parser.parse_args()
    result = verify(args.releases)
    print(
        len(result["pairs"]),
        "pairs. Remote packages",
        "verified" if args.releases else "not checked",
    )
