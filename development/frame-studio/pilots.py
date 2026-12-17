from reduce import *
import shutil

data = json.load(open("original.json"))
for code in ["R08", "R09", "R01"]:
    k = "space-age-" + code
    d = next(x for x in data["designs"] if x["key"] == k)
    p = Path("kits/" + k + ".zip")
    old = Path("archive") / p.name
    if not old.exists():
        shutil.copy(p, old)
    base = Path(sys.argv[1])
    plan = json.loads((base / (code + "-plan.json")).read_text())
    front = (base / (code + "-opt.3mf")).read_bytes()
    assert sha(front) == plan["source_front_sha256"]

    def replace(s):
        nums = iter(plan["changes"])
        return re.sub(
            r"after layer \d+",
            lambda m: "after layer " + str(next(nums)["after_completed_layer"]),
            s,
        )

    d["recipe"]["Front"] = replace(d["recipe"]["Front"])
    with ZipFile(old) as src, ZipFile(p, "w", 8) as out:
        for name in src.namelist():
            val = src.read(name)
            if name == "Front.3mf":
                val = front
            elif name == "MODEL-SHA256.txt":
                val = val.replace(
                    sha(src.read("Front.3mf")).encode(), sha(front).encode()
                )
            elif name == "README.txt":
                changes = " · ".join(
                    str(x["after_completed_layer"])
                    + " → "
                    + plan["filaments"][x["color"]]
                    for x in plan["changes"]
                )
                val = re.sub(
                    r"Change AFTER each listed layer.\n.*\nFront estimate before changes: .*",
                    "Change AFTER each listed layer.\n"
                    + changes
                    + "\nReview edition. See color-plan.json for the completed model heights.",
                    val.decode(),
                ).encode()
            elif name == "FILAMENTS.txt":
                val = replace(val.decode()).encode()
            out.writestr(name, val)
        out.writestr("color-plan.json", json.dumps(plan, indent=2))
    shutil.copy(p, "out/" + p.name)
    for ext in ["json", "qa"]:
        Path("cache/" + k + "." + ext).unlink(missing_ok=True)
Path("data.json").write_text(json.dumps(data))
