# SPDX-License-Identifier: MIT
"""Build the back index from the registry, with one vote per design."""

from collections import Counter
from back_registry import SHARED, development_assignments, read, LEDGER, require


def overview(data):
    current = {k: row["back"] for k, row in data["pairs"].items()}
    revised = development_assignments(data)
    downloads = {
        k: current[k] for k, row in data["pairs"].items() if any(row["downloads"])
    }
    names = data["back_names"]
    require(
        set(names) == set(current.values()) | set(revised.values()),
        "back name coverage",
    )
    require(len(set(names.values())) == len(names), "ambiguous name")
    counts = [Counter(group.values()) for group in (revised, current, downloads)]
    lines = [
        "# Back variants",
        "",
        "[All front and back pairs](Matrix.md) · [Compatibility registry](../../catalog/back-registry.json)",
        "",
        "Each column counts a design once, regardless of file format, filament or printer profile. The [production set](Production.md) uses the matched fronts. The last two counts describe the source ledger and archived downloads used to reproduce the kits.",
        "",
        "| Back | Production | Source ledger | Source downloads | Matching designs | Geometry ID |",
        "|---|---:|---:|---:|---|---|",
    ]

    def models(code):
        ids = [k for k, v in revised.items() if v == code]
        if not ids:
            ids = [k for k, v in current.items() if v == code]
        if code == "standard":
            from itertools import groupby

            groups = []
            rococo = sorted(
                k[7:].replace("-", " ").title() for k in ids if k.startswith("rococo-")
            )
            for family, group in groupby(
                sorted(k for k in ids if not k.startswith("rococo-")),
                key=lambda k: k.rsplit("-", 1)[0],
            ):
                labels = [k.rsplit("-", 1)[1] for k in group]
                runs = []
                for _, items in groupby(
                    enumerate(labels), key=lambda pair: int(pair[1][1:]) - pair[0]
                ):
                    span = [v for _, v in items]
                    runs.append(
                        span[0] + "–" + span[-1] if len(span) > 2 else ", ".join(span)
                    )
                groups.append(", ".join(runs))
            if rococo:
                groups.append("Rococo with insert (" + ", ".join(rococo) + ")")
            return " · ".join(groups)
        return ", ".join(
            (
                k[7:].replace("-", " ").title()
                if k.startswith("rococo-")
                else k.rsplit("-", 1)[-1]
            )
            for k in sorted(ids)
        )

    for key in sorted(names, key=lambda k: (-counts[0][k], -counts[1][k], names[k])):
        lines.append(
            f"| {names[key]} | "
            + " | ".join(str(c[key]) for c in counts)
            + f" | {models(key)} | `{key}` |"
        )
    for title, fn in [("Designs", lambda c: sum(c.values())), ("Distinct backs", len)]:
        lines.append(
            f"| **{title}** | " + " | ".join(f"**{fn(c)}**" for c in counts) + " | | |"
        )
    lines += [
        "",
        "B = Brutalist, G = Greco-Roman, K = Kumiko, R = Space Age. Rococo uses titles. The design list follows the production column unless that column is zero, in which case it lists the original matches.",
        "",
        "The revised Kumiko fronts take the same standard back as Brutalist. G04, G06, G07 and G08 share the Greco-Roman back with no gate. The revised Canted Octagon assembly includes a separate mat. Seven Rococo designs use the same [bonded insert](Rococo.md) with standard. Inserts and mats are counted separately from backs.",
    ]
    return "\n".join(lines) + "\n"


if __name__ == "__main__":
    (SHARED / "Variants.md").write_text(overview(read(LEDGER)))
