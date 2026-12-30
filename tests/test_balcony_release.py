# SPDX-License-Identifier: MIT
from copy import deepcopy
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch
import json
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
import balcony_downloads as kits


@unittest.skipUnless(kits.MANIFEST.is_file(), "Balcony collection is not present")
class BalconyReleaseTest(unittest.TestCase):
    def test_gallery_links_are_idempotent_and_repair_duplicates(self):
        page = (kits.ROOT / "website" / kits.FAMILY / "index.html").read_text()
        canonical = kits.gallery_links(page)
        self.assertEqual(page, canonical)
        self.assertEqual(canonical, kits.gallery_links(canonical))
        link = '<a class="download" href="../downloads/#mediterranean-balconies-C01">Download kit</a>'
        self.assertEqual(page.count(link), 1)
        self.assertEqual(kits.gallery_links(page.replace(link, link * 2)), page)

    def test_all_gallery_views_and_download_thumbnails_match_sources(self):
        kits.verify_gallery()

    def test_print_details_match_all_assembly_records(self):
        from balcony_site import model_data
        from collections import Counter

        models = model_data()["models"]
        self.assertEqual(len(models), 13)
        self.assertEqual(sum(len(m["views"]) for m in models), 61)
        for m in models:
            _, payload, assembly = kits.files_for(int(m["id"][1:]), m["name"])
            counts = Counter(p["part"] for p in assembly["parts"])
            counts["Back"] = 1
            printed = Counter()
            for part, qty, color, layer, time, grams in m["parts"]:
                printed[part] += qty
            self.assertEqual(counts, printed, m["slug"])
            self.assertTrue(m["steps"], m["slug"])
            self.assertEqual(sum(m["pins"].values()), len(assembly["stock"]) - 1, m["slug"])

    def test_square_tile_envelope(self):
        import struct
        from xml.etree import ElementTree
        from zipfile import ZipFile

        for i, name in enumerate(kits.NAMES, 1):
            folder = kits.directory(i, name)
            with ZipFile(folder / "Wall.3mf") as archive:
                model = ElementTree.fromstring(archive.read("3D/3dmodel.model"))
            self.assertEqual(model.get("unit"), "millimeter")
            xy = [(float(v.get("x")), float(v.get("y"))) for v in model.iterfind(".//{*}vertex")]
            raw = (folder / "Wall.stl").read_bytes()
            stl = [point for tri in struct.iter_unpack("<12x9f2x", raw[84:])
                   for point in (tri[:2], tri[3:5], tri[6:8])]
            for vertices in (xy, stl):
                for axis in zip(*vertices):
                    self.assertAlmostEqual(max(axis) - min(axis), 110, places=4, msg=name)
            kit = kits.read(folder / "assembly.json")
            self.assertEqual(kit["tile_mm"], [110, 110])
            wall = kit["parts"][0]["color"]
            self.assertTrue(wall.startswith("terracotta to 3.44 mm" if i == 12 else "terracotta to 2.12 mm"))
            if i in (2, 6, 8):
                self.assertIn(", then sand", wall)

    def test_collection_counts_and_axial_hinges(self):
        totals = [5, 7, 6, 7, 8, 3, 6, 6, 3, 6, 5, 7, 7]
        for i, count in enumerate(totals, 1):
            folder = kits.directory(i, kits.NAMES[i - 1])
            kit = kits.read(folder / "assembly.json")
            self.assertEqual(len(kit["parts"]) + 1, count, folder)
            names = [p["part"] for p in kit["parts"]]
            if i <= 7:
                self.assertEqual(names.count("Balcony-rail"), 1)
                self.assertEqual("Slab" in names, i not in (1, 2, 3, 6, 7))
                self.assertFalse(any(n.startswith(("Rail-return", "Rail-hook", "Rail-comb")) for n in names))
            if i == 6:
                self.assertCountEqual(names, ["Wall", "Balcony-rail"])
            if i in (1, 2, 4, 8):
                self.assertFalse(set(names) & {"Rosette", "Plaque-frame", "Frieze-sill", "Cornice"})
            if i == 3:
                self.assertCountEqual(names, ["Wall", "Awning", "Arm-L", "Arm-R", "Balcony-rail"])
            if i in (4, 8):
                motif = "Plaque" if i == 4 else "Frieze"
                self.assertEqual([p["color"] for p in kit["parts"] if p["part"] == motif],
                                 ["white to 2.12 mm, then cobalt"])
            if i == 1:
                for p in kit["parts"]:
                    self.assertEqual(p["color"], "terracotta to 2.12 mm, then white to 3.44 mm, then walnut" if p["part"] == "Wall" else "walnut")
            if i == 2:
                self.assertEqual({p["color"] for p in kit["parts"]}, {"black", "terracotta to 2.12 mm, then sand"})
            self.assertFalse(any(p["part"].startswith("Pivot-") for p in kit["parts"]))
            pins = [p for p in kit["stock"] if p["part"].startswith("Pin-")]
            self.assertEqual(bool(pins), i in kits.HINGED)
            if pins:
                self.assertEqual(kit["hinge_revision"], "axial-entry-v1")
                self.assertTrue(all(p["diameter"] == 0.9 for p in pins))
                self.assertEqual(sum(p["length"] == 6.85 for p in pins), 4)
                self.assertEqual(sum(p["length"] == 6.60 for p in pins),
                                 4 if i in (2, 5, 12, 13) else 0)

    def test_extension_parts_and_loading_direction(self):
        from balcony_site import model_data

        expected = [("05", 2, 0), ("14", 5, 4), ("15", 4, 4), ("19", 6, 8), ("42", 6, 8)]
        for i, (ref, pieces, pins) in enumerate(expected, 9):
            record = kits.read(kits.directory(i, kits.NAMES[i - 1]) / "assembly.json")
            self.assertEqual(record["photo_reference"], ref)
            self.assertEqual(len(record["parts"]), pieces)
            self.assertEqual(len(record["stock"]) - 1, pins)
            self.assertEqual(kits.entry(i), "left" if pins == 8 else "bottom")
            names = [part["part"] for part in record["parts"]]
            if pins:
                self.assertNotIn("Header", names)
            if pins == 8:
                self.assertEqual(sum(p.get("length") == 6.60 for p in record["stock"]), 4)
                self.assertEqual(record["stock"][0]["print_to_frame"][0], [1, 0, 0, -7])
        models = model_data()["models"]
        self.assertEqual([m["id"] for m in models[-5:] if "Closed" in m["views"]],
                         ["C10", "C11", "C12", "C13"])

    def test_approved_palette_collapses_aliases_and_preserves_changes(self):
        from balcony_palette import SWATCHES, canonical_recipe, table_recipe, display_recipe

        self.assertEqual(len(SWATCHES), 9)
        for name in ("sage", "pine", "ochre"):
            self.assertEqual(canonical_recipe(name), "pine")
        self.assertEqual(table_recipe("grey-green"), "honey wood")
        self.assertEqual(table_recipe("cream, then white after layer 28"), "warm white")
        self.assertEqual(display_recipe("umber to 1.40 mm, then ivory"),
                         "terracotta, then warm white after layer 11")
        self.assertEqual(display_recipe("white to 2.12 mm, then cobalt"),
                         "warm white, then cobalt blue after layer 17")

    def test_revised_wall_groups_and_9_layer_bands(self):
        from balcony_palette import (design_recipe, recipe_bands, awning_changes, display_recipe, table_recipe, HEIGHTS, AWNING_LAYERS, SWATCHES)
        from collections import Counter
        walls = ["white", "cream", "render", "yellow", "white", "limestone", "white", "cream"]
        recipes = [design_recipe(i, "Wall", c) for i, c in enumerate(walls, 1)]
        for i, recipe in enumerate(recipes, 1):
            self.assertEqual(recipe, design_recipe(i, "Wall", recipe))
            self.assertEqual(recipe_bands(recipe)[0], ("terracotta", "2.12"))
        self.assertEqual(Counter(recipe_bands(v)[1][0] for v in recipes),
                         Counter({"white": 3, "stone": 2, "sand": 3}))
        self.assertEqual(design_recipe(4, "Wall", "yellow to 3.44 mm, then stone"), "terracotta to 2.12 mm, then white to 3.44 mm, then stone")
        self.assertEqual(design_recipe(8, "Frieze-1", "white to 2.12 mm, then cobalt"), "white to 2.12 mm, then cobalt")
        self.assertEqual(SWATCHES["cobalt blue"], "#1743A5")
        bands = [f'{"yellow" if i % 2 == 0 else "white"} to {HEIGHTS[layer]} mm' for i, layer in enumerate(AWNING_LAYERS)]
        recipe = ", then ".join([*bands, "yellow"])
        self.assertEqual(len(recipe_bands(recipe)), 9)
        self.assertEqual(tuple(c["after_layer"] for c in awning_changes(recipe)), AWNING_LAYERS)
        self.assertEqual(table_recipe(display_recipe(recipe)), display_recipe(recipe))

    def test_offline_finish_guides_cover_all_parts(self):
        from balcony_palette import finish_recipes, FINISHES
        from shared_palette import assignments, mapped
        from io import BytesIO
        from zipfile import ZipFile

        for i, name in enumerate(kits.NAMES, 1):
            with self.subTest(i=i):
                _, payload, assembly = kits.files_for(i, name)
                recipes = finish_recipes(i, assembly)
                self.assertEqual(tuple(recipes), FINISHES)
                for theme, colors in recipes.items():
                    self.assertEqual(set(colors), {"Back", *(p["part"] for p in assembly["parts"])})
                    text = payload[theme + ".txt"].decode()
                    for part, recipe in colors.items():
                        self.assertIn(f"{part}  /  {recipe}", text.splitlines())
                    self.assertEqual(colors["Back"], "porcelain white" if theme == "Delft" else "terracotta")
                    if theme != "Catalan":
                        self.assertTrue(payload[f"Views/{theme}.webp"].startswith(b"RIFF"))
                    if i == 3:
                        self.assertEqual(colors["Awning"].count("after layer"), 8)
                self.assertTrue(recipes["Delft"]["Wall"].startswith("porcelain white"))
                self.assertTrue(recipes["Spanish"]["Wall"].startswith("terracotta, then saffron yellow after layer 17"))
                self.assertNotIn("blue", " ".join(recipes["Spanish"].values()))
                if i in (3, 4, 8):
                    self.assertIn("cornflower blue after layer 28", recipes["Delft"]["Wall"])
                with ZipFile(BytesIO(), "w") as archive:
                    archive.writestr("BOM.json", payload["BOM.json"])
                    staged = assignments(dict(family=kits.FAMILY, id=f"C{i:02}"), archive, {})
                    self.assertEqual(staged, {p: mapped(c) for p, c in recipes["Catalan"].items()})

    def test_valid_but_wrong_gallery_image_is_rejected(self):
        first = kits.directory(1, kits.NAMES[0])
        other = kits.directory(2, kits.NAMES[1])
        wrong = kits.ROOT / "website" / kits.FAMILY / "media" / (other.name + "-front.webp")
        with self.assertRaises(AssertionError):
            kits.verify_view(first / "Front.jpg", wrong)

    def test_substituted_members_rejected_even_with_rehashed_archive_and_manifest(self):
        catalog = kits.read(kits.ROOT / "catalog/collections.json")
        design = next(d for d in catalog["designs"] if d["key"] == kits.FAMILY + "-C01")
        ledger = kits.read(kits.ROOT / "catalog/back-registry.json")
        row = ledger["pairs"][design["key"]]
        manifest = kits.read(kits.MANIFEST)
        kits.verify_archive(design, row)
        _, payload, _ = kits.files_for(1, kits.NAMES[0])

        def change_json(member, change):
            value = json.loads(payload[member])
            change(value)
            return kits.encoded(value)

        mutations = {
            "Universal/Shutter-outer-L.3mf": payload["Universal/Shutter-outer-R.3mf"],
            "STL/Shutter-outer-L.stl": payload["STL/Shutter-outer-R.stl"],
            "BOM.json": change_json("BOM.json", lambda value: value["printed"][0].update(copies=99)),
            "assembly.json": change_json("assembly.json", lambda value: value["stock"][0].update(length=99)),
            "PRINT-SETTINGS.json": change_json("PRINT-SETTINGS.json", lambda value: value.update(nozzle_mm=0.8)),
            "Views/Front.jpg": payload["Views/Exploded.jpg"],
            "Delft.txt": payload["Spanish.txt"],
            "README.txt": payload["README.txt"] + b"\nUnexpected assembly change.\n",
        }
        for member, substituted in mutations.items():
            with self.subTest(member=member), TemporaryDirectory() as temporary:
                self.assertNotEqual(payload[member], substituted)
                root = Path(temporary)
                archive = root / design["portable"]
                altered = dict(payload)
                altered[member] = substituted
                kits.zip_payload(archive, altered)
                altered_manifest = deepcopy(manifest)
                record = next(r for r in altered_manifest["designs"] if r["id"] == design["id"])
                record["parts"][member] = kits.digest(substituted)
                record["archive_sha256"] = kits.digest(archive.read_bytes())
                altered_row = deepcopy(row)
                altered_row["kit_members"][member] = kits.digest(substituted)
                altered_design = dict(design, revision=record["archive_sha256"][:12])
                manifest_file = root / "manifest.json"
                manifest_file.write_bytes(kits.encoded(altered_manifest))
                with patch.multiple(kits, MANIFEST=manifest_file, DL=root):
                    with self.assertRaisesRegex(AssertionError, "member manifest differs from source"):
                        kits.verify_archive(altered_design, altered_row)


if __name__ == "__main__":
    unittest.main()
