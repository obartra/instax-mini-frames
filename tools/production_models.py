# SPDX-License-Identifier: MIT
"""Rebuild approved meshes and check their identities before staging any kits."""
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
import os
from pathlib import Path
from shutil import copyfile, copyfileobj
import time
from urllib.request import urlopen
from zipfile import ZipFile

from back_registry import SHARED, read, require, verify, subjects
import rococo_insert
import space_age_precision
from kumiko_trials import read_parts, solid, trial
from standard_loading import loading
from verify_shared_backs import read_model


def fetch(front, folder):
    url = front["downloads"][0]
    require(url.startswith("https://github.com/obartra/instax-mini-frames/releases/download/v0.4.0-rc.2/"), url)
    name = Path(url).name
    path = folder / name
    cache_dir = os.environ.get("ROCOCO_RELEASE_CACHE")
    cached = Path(cache_dir) / name if cache_dir else None
    if cached and cached.is_file():
        try:
            require(subjects(cached)[0] == front["members"], name)
            copyfile(cached, path)
            return path
        except (OSError, ValueError):
            pass
    for attempt in range(3):
        try:
            with urlopen(url, timeout=120) as response, path.open("wb") as out:
                copyfileobj(response, out)
            require(subjects(path)[0] == front["members"], name)
            if cached:
                cached.parent.mkdir(parents=True, exist_ok=True)
                tmp = cached.with_suffix(".tmp")
                copyfile(path, tmp)
                tmp.replace(cached)
            return path
        except OSError:
            if attempt == 2:
                raise
            time.sleep(3)


def check_octagon(paths):
    """Check the actual release against the common mat in its display pose."""
    import numpy as np
    from scipy.ndimage import label
    from visibility_atlas import load, mat, scene
    from back_registry import LEDGER, mat_assembly
    data = read(LEDGER)
    key = "rococo-canted-octagon"
    dx, dy = mat_assembly(data, key)["shift_xy"]
    cx, cy = data["pairs"][key]["registration"]["sheet_center_xy"]
    art = load(paths[0].read_bytes(), mat(-cx-dx, -cy-dy))
    require(min(a[..., 2].min() for a in art) == 0, "octagon seat")
    x, y = np.mgrid[-48:48:.1, -35:35:.1] + .05
    def hit(parts, z, sign):
        s, bindings = scene(parts)
        return s.run(np.float32(np.c_[x.ravel(), y.ravel(), np.full(x.size, z)]),
                     np.tile(np.float32([0, 0, sign]), (x.size, 1)), output=1)
    h = hit(art, -1, 1)
    empty = (h["geomID"] < 0).reshape(x.shape)
    groups, _ = label(empty)
    central = groups == groups[480, 350]
    flat = (abs(h["tfar"] - 1) < .0001).reshape(x.shape) & ~empty
    parts = load(paths[2].read_bytes(), mat()) + load(paths[1].read_bytes(), mat(z=-6.4))
    h = hit(parts, 5, -1)
    ids = h["geomID"].reshape(x.shape)
    land = flat & (ids == 0) & (abs(h["tfar"].reshape(x.shape)-2.7) < .0001)
    # In mat coordinates the print sits 0.30 mm below the seat.
    # Rear hardware behind the photograph cannot occlude it.
    sheet = (abs(x) <= 43) & (abs(y) <= 27)
    glass = empty & sheet & ((ids < 0) | (h["tfar"].reshape(x.shape) > 5.30))
    require(not np.any(glass & ((x < -24) | (x > 35) | (abs(y) > 23))), "film exposed")
    require(not np.any(empty & ~glass & (ids > 0)), "back exposed")
    exposed = np.sum(empty & ~central & (ids == 0)) * .01
    area = np.sum(central & glass)*.01
    print("Octagon aperture, mat outside aperture, bond area mm2", area, exposed, land.sum()*.01)
    require(area > 2150 and exposed < 1, "octagon mat")
    require(land.sum() > 150000 and min(np.sum(land & (i*x > 0) & (j*y > 0))
            for i in [-1, 1] for j in [-1, 1]) > 15000, "octagon bonding")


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
            front = folder / (key + ".3mf")
            with ZipFile(path) as pack:
                front.write_bytes(pack.read("Universal/Front.3mf"))
            parts[key] = [front, master, mat]
            if key == "rococo-canted-octagon":
                check_octagon(parts[key])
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
