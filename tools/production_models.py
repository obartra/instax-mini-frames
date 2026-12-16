# SPDX-License-Identifier: MIT
"""Rebuild approved meshes and check their identities before staging any kits."""
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
from pathlib import Path
from shutil import copyfileobj
import time
from urllib.request import urlopen
from zipfile import ZipFile

from back_registry import SHARED, read, require, verify, subjects
import canted_back
import edge_shields
import rococo_insert
import space_age_precision
from kumiko_trials import read_parts, solid, trial
from standard_loading import loading
from verify_shared_backs import read_model


def fetch(front, folder):
    url = front["downloads"][0]
    require(url.startswith("https://github.com/obartra/instax-mini-frames/releases/download/v0.4.0-rc.2/"), url)
    path = folder / Path(url).name
    for attempt in range(3):
        try:
            with urlopen(url, timeout=120) as response, path.open("wb") as out:
                copyfileobj(response, out)
            require(subjects(path)[0] == front["members"], path.name)
            return path
        except OSError:
            if attempt == 2:
                raise
            time.sleep(3)


def generate(folder):
    data = verify()
    pairs = data["pairs"]
    parts = {}
    with ThreadPoolExecutor(3) as pool:
        releases = {k: pool.submit(fetch, r, folder) for k, r in pairs.items()
                    if k.startswith("rococo-")}
        sweep = loading()
        ref = read_parts((SHARED / "kumiko-standard/K1-Front.3mf").read_bytes())[0]
        template = solid(ref["vertices"], ref["faces"])
        master = SHARED / "standard/Back.3mf"
        back = solid(*read_model(master)).translate((0, 0, -6.4))
        for fid in data["studies"]:
            trial(fid, data, template, back, sweep, folder)
            parts["kumiko-" + fid] = [folder / fid / "Front.3mf", master]
        mat = rococo_insert.build(folder / "mat", data)
        for key, future in releases.items():
            path = future.result()
            if key == canted_back.KEY:
                r2, r3 = folder / "r2", folder / "r3"
                canted_back.export(folder, r2)
                r3.mkdir()
                pose = edge_shields.canted(data, r2, r3)
                edge = data["edge_studies"]
                require(pose == edge["assemblies"][key], key)
                files = [r3 / pose[p + "_file"] for p in ("Front", "Back", "Mat")]
                for file in files:
                    check(file, edge["model_xml_sha256"][file.name])
                parts[key] = files
            else:
                front = folder / (key + ".3mf")
                with ZipFile(path) as pack:
                    front.write_bytes(pack.read("Universal/Front.3mf"))
                parts[key] = [front, master, mat]
            print(key, "verified", flush=True)
    evidence = read(SHARED / "space-age/precision.json")
    for row in read("catalog/space-age-renders.json")["frames"]:
        fid = row["id"]
        key = "space-age-" + fid
        path = space_age_precision.build(fid, pairs[key], row, folder)
        check(path, evidence[fid]["model_sha256"])
        parts[key] = [path, master]
        print(key, "verified", flush=True)
    return data, parts


def check(path, expected):
    with ZipFile(path) as model:
        require(sha256(model.read("3D/3dmodel.model")).hexdigest() == expected, str(path))


if __name__ == "__main__":
    from tempfile import TemporaryDirectory
    with TemporaryDirectory() as dest:
        generate(Path(dest))
