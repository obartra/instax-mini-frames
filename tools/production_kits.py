# SPDX-License-Identifier: MIT
"""Publish verified, matched kits over the archived source website."""
from collections import Counter
from hashlib import sha256
from io import BytesIO
import json
import re
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile, ZipInfo

from back_registry import ROOT, SHARED, read, require, development_assignments, mat_assembly

SITE = ROOT / "dist"
DL = SITE / "downloads"
FAMILIES = ("kumiko", "rococo", "space-age")
CANTED = "rococo-canted-octagon"


def save(path, obj):
    path.write_text(json.dumps(obj, ensure_ascii=False, indent=2) + "\n")


def guide(row, data, frame):
    key = row["key"]
    entry = frame["loading"]
    back = row["back_type"]
    lines = [row["title"], row["contents"], "",
             "Print each 3MF separately at 100% in millimeters. Keep its supplied orientation.",
             "Use opaque PLA and a 0.4 mm nozzle. Choose your printer and plate and slice locally.",
             "Start with a 0.20 mm first layer and 0.08 mm layers unless specified below.",
             "Keep each multi-part front together at the supplied origin. Do not auto-arrange its components.",
             "Back: no supports. Keep the photo slot and channel clear."]
    if back == "standard":
        lines += ["Back: Arachne, three walls, 15% gyroid, arc fitting off."]
    if key.startswith("space-age-"):
        line = next(x for x in (SHARED / "space-age/Palette.md").read_text().splitlines()
                    if x.startswith("| " + row["id"] + " "))
        _, name, start, changes, mass, duration, _ = [x.strip() for x in line.split("|")]
        lines += ["Front: 0.18 mm first layer, then 0.08 mm fixed. Use automatic supports,",
                  "Arachne, three walls and 15% gyroid. Disable arc fitting.",
                  "Start with " + start + ". Change AFTER each listed layer.",
                  changes, "Front estimate before changes: " + mass + ", " + duration]
        if row["id"] == "R08":
            lines += ["Set 20 top shell layers on this front."]
    elif key.startswith("kumiko-"):
        lines += ["Front: use 82 top shell layers, no supports. Assign ivory to the base and",
                  "Honey wood to the raised lattice, or print both in one color.",
                  "The previous fitted backs do not fit this revised front."]
    else:
        lines += ["Use the decorative mat supplied with this kit. Print it separately without supports."]
        a = mat_assembly(data, key)
        center = data["pairs"][key]["registration"]["sheet_center_xy"]
        lines += ["Mat: Arachne, three walls, 15% gyroid. Set arc fitting off.",
                  "Dry-fit before bonding. The wide mat rim and the wide film border both face " + entry + ".",
                  "Bond the flared side of the mat to the underside of the carving.",
                  "Keep the four sockets facing the back. Seat all four pegs before gluing.",
                  "For exact alignment use the included REGISTER.svg at actual size.",
                  "Raw front coordinates in mm, before build-plate placement:",
                  f"Shift mat and back by {a['shift_xy']}, rotate {90*a['turns']} degrees counterclockwise,",
                  f"then translate to {center}. Do not scale or mirror the parts."]
    return "\n".join(lines + ["", "Photo entry as viewed from the front: " + entry + ".",
             "Glue three 6 × 3 mm magnets into the rear pockets. Let the adhesive cure.",
             "Check the dry fit. Run a thin bead of adhesive in the two recessed glue troughs (outside the inner dam) and seat the four symmetric alignment nubs.",
             "Once cured, slide in an untrimmed Instax Mini print, 86 × 54 mm.", ""])


def production_title(raw):
    """Rename only the prototype title after the exact study XML has passed."""
    result = BytesIO()
    with ZipFile(BytesIO(raw)) as source, ZipFile(result, "w") as out:
        for info in source.infolist():
            payload = source.read(info)
            if info.filename == "3D/3dmodel.model":
                marker = b" standard study only</metadata>"
                require(payload.count(marker) == 1, "Kumiko title")
                payload = payload.replace(marker, b" - standard back</metadata>")
            out.writestr(info, payload)
    return result.getvalue()


def write_zip(path, files):
    with ZipFile(path, "w") as out:
        for name, raw in files:
            out.writestr(ZipInfo(name, (2026, 1, 1, 0, 0, 0)), raw, compress_type=8, compresslevel=3)
    with ZipFile(path) as z:
        require(z.testzip() is None and len(z.namelist()) == len(set(z.namelist())), str(path))


def refresh_site(frames):
    replacements = {}
    for family in ("kumiko", "rococo"):
        original = read("website/" + family + "/frames.json")
        for old, new in zip(original, frames[family], strict=True):
            require(old["id"] == new["id"], family)
            for view, previous in old["views"].items():
                src = new["views"][view]["src"]
                require((SITE / family / src).is_file(), src)
                replacements[Path(previous["src"]).name] = Path(src).name
                replacements[Path(previous["src"]).stem + "-cut.webp"] = Path(src).stem + "-cut.webp"
    for page in SITE.rglob("*.html"):
        html = page.read_text()
        for before, after in replacements.items():
            if before in html:
                html = html.replace("media/unified/" + before, "media/" + after).replace(before, after)
        for family, fid, title in [("kumiko", "K4", "Masu Stepped Panels"), ("rococo", "segmental-arch", "Segmental Arch")]:
            if page == SITE / family / "index.html":
                html = re.sub(r'<video id="insertion-demo".*?</video><img [^>]*>',
                              f'<img src="media/{fid}-Oblique-kit-cut.webp" width="900" height="645" style="width:100%;height:100%;object-fit:contain" alt="{title} with a photograph">', html, flags=re.S)
                html = html.replace("slide-in photo loading", "top entry").replace("slide-out photo loading", "left entry")
                html = re.sub(r'media/(?:assets/demo/)?[^"]*?photo-insertion-poster[^"]*?webp', f'media/{fid}-Oblique-kit.webp', html)
        html = re.sub(r'(downloads[.]js|gallery[.]js)[?]v=[a-z0-9-]+', r'\1?v=one-v1', html)
        page.write_text(html)
    for frame in frames["rococo"]:
        page = SITE / "rococo/frames" / frame["id"] / "index.html"
        link = "../../../downloads/#rococo-" + frame["id"]
        page.write_text(f'<!doctype html><html lang="en"><meta charset="utf-8"><title>{frame["title"]}</title>'
                        f'<meta http-equiv="refresh" content="0; url={link}"><a href="{link}">Open the current {frame["title"]} kit</a></html>')


def _gallery_cache_key(data, key, frame, paths, code_sig):
    family, fid = key.split("-", 1)
    payload = {
        "key": key,
        "title": frame["title"],
        "code": code_sig,
        "files": [sha256(p.read_bytes()).hexdigest() for p in paths],
        "study": data["studies"].get(fid) if family == "kumiko" else None,
        "mat": mat_assembly(data, key) if family == "rococo" else None,
        "reg": data["pairs"][key].get("registration") if family == "rococo" else None,
    }
    return sha256(json.dumps(payload, sort_keys=True).encode()).hexdigest()[:24]


def _render_gallery_job(args):
    from production_views import gallery
    site, data, key, frame_copy, paths, cache_path = args
    aux = gallery(site, data, key, frame_copy, paths)
    if cache_path:
        family = key.split("-", 1)[0]
        entries = [("meta.json", json.dumps({
            "depth": frame_copy["depth"],
            "frontDepth": frame_copy["frontDepth"],
            "loading": frame_copy["loading"],
            "views": frame_copy["views"],
        }).encode())]
        for name, raw in aux:
            entries.append(("aux/" + name, raw))
        for view in frame_copy["views"].values():
            p = site / family / view["src"]
            cut = p.with_name(p.stem + "-cut.webp")
            entries.append(("media/" + p.name, p.read_bytes()))
            entries.append(("media/" + cut.name, cut.read_bytes()))
        cache_path.parent.mkdir(parents=True, exist_ok=True)
        tmp = cache_path.with_suffix(".tmp")
        write_zip(tmp, entries)
        tmp.replace(cache_path)
    return key, aux, frame_copy


def _restore_gallery_cache(site, key, frame, cache_path):
    if not cache_path or not cache_path.is_file():
        return None
    family = key.split("-", 1)[0]
    media_dir = site / family / "media"
    media_dir.mkdir(parents=True, exist_ok=True)
    try:
        with ZipFile(cache_path) as cz:
            meta = json.loads(cz.read("meta.json"))
            aux = []
            for name in cz.namelist():
                if name.startswith("aux/"):
                    aux.append((name[4:], cz.read(name)))
                elif name.startswith("media/"):
                    (media_dir / name[6:]).write_bytes(cz.read(name))
        updated = json.loads(json.dumps(frame))
        updated.pop("files", None)
        updated.pop("geometry_hashes", None)
        updated.update(meta)
        return aux, updated
    except (OSError, KeyError, ValueError):
        return None


def publish(data, parts):
    from concurrent.futures import ProcessPoolExecutor
    import os
    catalog = read(DL / "catalog.json")
    plan = development_assignments(data)
    require(Counter(plan.values()) == Counter({"standard": 57}), "one standard back")
    rows = [r for r in catalog["designs"] if r["family"] in FAMILIES]
    require(set(parts) == {r["key"] for r in rows} and len(rows) == 31, "kit coverage")
    frames = {family: read(SITE / family / "frames.json") for family in FAMILIES}
    cache_env = os.environ.get("PAGES_ARCHIVE_CACHE")
    gallery_cache = Path(cache_env) / "gallery" if cache_env else None
    code_sig = sha256(
        b"".join(
            (ROOT / rel).read_bytes()
            for rel in (
                "tools/production_views.py",
                "tools/mesh_io.py",
                "tools/shared_palette.py",
                "assets/brand/simulated-coastal-photo.png",
            )
        )
    ).hexdigest() if gallery_cache else ""
    gallery_jobs = []
    gallery_results = {}
    for row in rows:
        key, family = row["key"], row["family"]
        if family != "space-age":
            frame = next(f for f in frames[family] if f["id"] == row["id"])
            cpath = (
                gallery_cache / f"{key}-{_gallery_cache_key(data, key, frame, parts[key], code_sig)}.zip"
                if gallery_cache
                else None
            )
            restored = _restore_gallery_cache(SITE, key, frame, cpath)
            if restored is not None:
                gallery_results[key] = restored
                print("Restored views", key, flush=True)
            else:
                gallery_jobs.append((SITE, data, key, json.loads(json.dumps(frame)), parts[key], cpath))
    if gallery_jobs:
        workers = max(1, min(len(gallery_jobs), os.cpu_count() or 2))
        with ProcessPoolExecutor(max_workers=workers) as pool:
            for key, aux, updated_frame in pool.map(_render_gallery_job, gallery_jobs):
                gallery_results[key] = (aux, updated_frame)
    for row in rows:
        key, family = row["key"], row["family"]
        frame = next(f for f in frames[family] if f["id"] == row["id"])
        paths = parts[key]
        names = ["Front", "Back", "Mat"] if family == "rococo" else ["Front", "Back"]
        require(len(paths) == len(names), key)
        if plan[key] == "standard":
            require(sha256(paths[1].read_bytes()).hexdigest() == data["backs"]["standard"]["source"], key)
        files = [(name + ".3mf", p.read_bytes()) for name, p in zip(names, paths)]
        if family == "kumiko":
            files[0] = ("Front.3mf", production_title(files[0][1]))
        if family != "space-age":
            aux, updated_frame = gallery_results[key]
            frame.clear()
            frame.update(updated_frame)
            files += aux
            row["image"] = "../" + family + "/" + frame["views"]["Front"]["src"]
        # Keep original inputs in Git, outside the published kit inventory.
        if family == "kumiko":
            for kind in ("bambu", "portable"):
                old = row[kind]
                if old and old.startswith("files/kumiko-"):
                    (DL / old).unlink(missing_ok=True)
        for field in ("availability", "status_note"):
            row.pop(field, None)
        row.update(bambu=None, settings=None, portable="files/" + key + "-kit.zip",
                   back_type=plan[key], revision="one-v1", kit=True,
                   contents="Front + " + ("decorative mat + " if family == "rococo" else "") +
                            "▲ standard back",
                   format_note="Includes print and assembly notes. Photo entry from the " + frame["loading"] + ".")
        files.append(("README.txt", guide(row, data, frame).encode()))
        files.append(("MODEL-SHA256.txt", "".join(sha256(raw).hexdigest() + "  " + n + "\n"
                      for n, raw in files if n.endswith(".3mf")).encode()))
        write_zip(DL / row["portable"], files)
        with ZipFile(DL / row["portable"]) as pack:
            require(set(pack.namelist()) == {n for n, _ in files}, key)
            require(("REGISTER.svg" in pack.namelist()) == (family == "rococo"), key)
            for name, payload in files:
                require(pack.read(name) == payload, key + "/" + name)
        print("Packed", key, flush=True)
    for family in FAMILIES:
        save(SITE / family / "frames.json", frames[family])
        group = catalog["collections"][family]
        for field in ("availability", "status_note"):
            group.pop(field, None)
        if family in ("rococo", "space-age"):
            group.update(kit=True, bundle=True, bambu=None, portable=None)
            continue
        for kind in ("bambu", "portable"):
            old = (group.get(kind) or {}).get("url", "")
            if old.startswith("collections/kumiko-"):
                (DL / old).unlink(missing_ok=True)
        url = "collections/" + family + "-kits.zip"
        write_zip(DL / url, ((r["id"] + "/" + name, z.read(name)) for r in rows
                  if r["family"] == family for z in [ZipFile(DL / r["portable"])] for name in z.namelist()))
        group.update(kit=True, bambu=None, portable=dict(url=url, bytes=(DL / url).stat().st_size))
    require({r["key"]: r["back_type"] for r in catalog["designs"]} == plan,
            "production catalog must match the Standard registry")
    import csv
    from io import StringIO
    with ZipFile(SITE / "casting/Gravity-Casting-Kit.zip") as kit:
        fit = csv.DictReader(StringIO(kit.read("Checks/Fit-map.csv").decode()))
        require({r["Key"]: r["Tool"] for r in fit} == plan, "casting assignment mismatch")
        require(kit.read("Gravity-Casting-Guide.pdf") ==
                (SITE / "casting/Gravity-Casting-Guide.pdf").read_bytes(), "casting PDF mismatch")
        require(kit.read("Source/input-0.3mf") == (SHARED / "standard/Back.3mf").read_bytes(),
                "casting reference")
    refresh_site(frames)
    save(DL / "catalog.json", catalog)
    for row in rows:
        require((DL / row["portable"]).is_file() and (DL / row["image"]).is_file(), row["key"])
        require(row.get("availability") != "pending" and not row["bambu"] and not row["settings"], row["key"])
    for family in ("kumiko", "rococo"):
        for frame in frames[family]:
            require(set(frame["views"]) == {"Front", "Oblique", "Low", "Rear", "Exploded"}, frame["id"])
            for view in frame["views"].values():
                path = SITE / family / view["src"]
                require(sha256(path.read_bytes()).hexdigest() == view["sha256"], str(path))
                require(path.with_name(path.stem + "-cut.webp").is_file(), str(path))
    for page in SITE.rglob("*.html"):
        for ref in re.findall(r'(?:src|href)="([^"]*-kit(?:-cut)?[.]webp)"', page.read_text()):
            require((page.parent / ref).is_file(), ref)
    total = sum(p.stat().st_size for p in SITE.rglob("*") if p.is_file())
    print("Staged bytes", total)
    require(total < 1_000_000_000, "Pages size")


if __name__ == "__main__":
    from production_models import generate
    with TemporaryDirectory() as tmp:
        import arcade
        from back_registry import verify
        arcade.package(verify(), SITE, Path(tmp), write_zip)
        publish(*generate(Path(tmp)))
        from shared_palette import publish_palette
        publish_palette(SITE, write_zip)
