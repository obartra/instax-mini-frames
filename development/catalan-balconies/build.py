"""Generate Llibret negre from B2 and the selected pin bore."""

import argparse

import architecture as a
import ironwork
from geometry import HERE, Kit
from shutters import BORES, folding_kit

DESIGN = HERE / "02-llibret-negre"


def build(bore):
    kit = Kit(DESIGN)
    kit.add("Wall", a.STONE, a.wall())
    folding_kit(kit, bore)
    a.stonework(kit)
    ironwork.railing(kit)
    kit.stock.append(
        dict(
            part="B2",
            source="../shared-backs/B2/Back.3mf",
            color=a.STONE,
            print_to_frame=(a.PORTRAIT @ a.move(z=-6.4)).tolist(),
        )
    )
    kit.save()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--bore", type=float, required=True, choices=BORES)
    build(parser.parse_args().bore)
