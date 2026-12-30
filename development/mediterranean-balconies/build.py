"""Generate print meshes and assembly transforms for a selected balcony."""

import argparse
import json

import architecture as a
from geometry import HERE, Kit, move

NAMES = (
    "",
    "persianes-marrons",
    "llibret-negre",
    "tendal-groc",
    "balustres-i-rajola",
    "blau-i-fusta",
    "modernista",
    "persiana-de-corda",
    "arc-i-sanefa",
)
SHUTTERS = (1, 2, 4, 5, 8)


def directory(n):
    return HERE / f"{n:02d}-{NAMES[n]}"


def build(n, bore, output=None):
    kit = Kit(output or directory(n))
    seats = []
    if n in SHUTTERS:
        from shutters import add_shutters, axial_entry

        seats += add_shutters(kit, n, bore)
    if n in (2, 6):
        from stonework import add_stonework

        seats += add_stonework(kit, n)
    if n in (1, 4, 7, 8):
        from roofs import add_roof

        seats += add_roof(kit, n)
    if n in (3, 7):
        from shades import add_shade

        seats += add_shade(kit, n)
    if n != 8:
        from ironwork import add_railing

        frame, deck = add_railing(kit, n, *a.dimensions(n))
        seats += frame + a.add_deck(kit, n, deck)
    color = a.COLOR[n]
    trim = {3: "white", 4: "stone", 5: "cobalt", 8: "stone"}
    if n in trim:
        color += f" to 3.44 mm, then {trim[n]}"
    kit.add("Wall", color, a.wall(n, seats))
    kit.instances.insert(0, kit.instances.pop())
    kit.stock.append(
        dict(
            part="standard",
            source="../../shared-backs/standard/Back.3mf",
            color="terracotta",
            print_to_frame=(a.PORTRAIT @ move(z=-6.4)).tolist(),
        )
    )
    if n in SHUTTERS:
        axial_entry(kit, bore)
    from consolidate import consolidate

    consolidate(n, kit)
    from square_tile import square_wall, extend_trim
    import numpy as np
    from geometry import export
    kit.parts["Wall"] = square_wall(n, kit.parts["Wall"])
    export(kit.path / "Wall", kit.parts["Wall"])
    for row in kit.instances:
        name = row["part"]
        if name == "Wall":
            color = row["color"].replace("yellow", "sand")
            row["color"] = "terracotta to 2.12 mm, then " + color
        if name in ("Roof", "Frieze"):
            pose = np.asarray(row["print_to_frame"])
            installed = kit.parts[name].transform(pose[:3])
            part = extend_trim(n, name, installed).transform(np.linalg.inv(pose)[:3])
            kit.parts[name] = part
            export(kit.path / name, part)
    kit.save()
    if n in range(1, 9):
        assembly = kit.path / "assembly.json"
        record = json.loads(assembly.read_text())
        record["tile_mm"] = [110, 110]
        if n in SHUTTERS:
            record["hinge_revision"] = "axial-entry-v1"
        if n in (3, 5):
            record["geometry_revision"] = {3: "single-piece-awning-v1", 5: "concentric-arch-v1"}[n]
        assembly.write_text(json.dumps(record, indent=2, ensure_ascii=False) + "\n")
    # Retire stale meshes only in this generated kit, after a successful build.
    for ext in (".stl", ".3mf"):
        for file in kit.path.glob("*" + ext):
            if file.stem not in kit.parts:
                file.unlink()
    print(f"{n:02d}: {len(kit.parts)} shapes, {len(kit.instances)} pieces", flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--bore", type=float, required=True, choices=(1.1, 1.2, 1.3, 1.4))
    parser.add_argument("design", type=int, nargs="*")
    args = parser.parse_args()
    if any(n not in range(1, 9) for n in args.design):
        parser.error("Design numbers are 1 through 8")
    for n in args.design or range(1, 9):
        build(n, args.bore)
