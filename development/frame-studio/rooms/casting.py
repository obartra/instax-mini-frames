"""Extract lightweight browser views from the published casting kit."""
from io import BytesIO
from zipfile import ZipFile
from xml.etree import ElementTree
from pathlib import Path
import json, os, shutil


def prepare_casting(dest):
    source = Path(os.environ["CASTING_SOURCE"]) if "CASTING_SOURCE" in os.environ else Path(__file__).resolve().parents[3] / "website/casting"
    views = dest / "casting"
    views.mkdir(exist_ok=True)
    for name in ("Gravity-Casting-Guide.pdf", "Gravity-Casting-Kit.zip",
                 "guide.html", "filling.webp", "stack.webp",
                 "formA.webp", "formB.webp", "standard.webp", "act.webp"):
        shutil.copy(source / name, views)
    with ZipFile(source / "Gravity-Casting-Kit.zip") as kit:
        for i, name in enumerate(("Standard/01-Cavity", "Standard/02-Lid",
                                  "Checks/S-As-cast", "Standard/03-Bond-and-magnet-guide",
                                  "Checks/S-Deep", "Checks/S-Cap",
                                  "Fixtures/Plate-print-two", "Fixtures/Stop-print-four",
                                  "Checks/S-Guide", "Checks/S-Back",
                                  "Fixtures/Locator-print-two", "Standard/04-Seat-stop")):
            with ZipFile(BytesIO(kit.read(name + ".3mf"))) as part:
                root = ElementTree.fromstring(part.read(next(
                    p for p in part.namelist() if p.lower().endswith(".model"))))
                assert len(root.findall(".//{*}mesh")) == 1
                assert root.get("unit", "millimeter") == "millimeter"
                assert not root.find(".//{*}item").get("transform")
                v = [round(float(p.get(k)), 4) for p in root.iterfind(".//{*}vertex")
                     for k in ("x", "y", "z")]
                f = [int(p.get(k)) for p in root.iterfind(".//{*}triangle")
                     for k in ("v1", "v2", "v3")]
                assert min(f) >= 0 and max(f) < len(v) // 3
                (views / f"{i}.json").write_text(json.dumps([v, f], separators=(",", ":")))
