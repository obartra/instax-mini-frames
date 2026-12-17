# SPDX-License-Identifier: MIT
"""Prove that palette changes preserve repeated swaps and mesh data."""
import json
from io import BytesIO
from pathlib import Path
import re
import sys
import unittest
from zipfile import ZipFile

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
from shared_palette import back_copy, assignments, mapped, paint, spools


class PaletteTest(unittest.TestCase):
    def test_space_age_swaps(self):
        for frame in json.loads(Path("website/space-age/frames.json").read_text()):
            plan = frame["colorPlan"]
            fid = frame["id"]
            recipe = assignments(dict(family="space-age", id=fid), None, {fid: plan})
            self.assertEqual([int(x) for x in re.findall(r"after layer (\d+)", recipe["Front"])],
                             [c["after_completed_layer"] for c in plan["changes"]])
            self.assertEqual(set(spools(recipe["Front"])), set(plan["filaments"].values()))
            if fid == "R03":
                self.assertEqual(recipe["Front"].count("Pool aqua"), 2)

    def test_balcony_swaps(self):
        s = "warm yellow, then warm white after layer 59, then warm yellow after layer 119"
        self.assertEqual(mapped(s), "Harvest gold, then Warm ivory after layer 59, then Harvest gold after layer 119")
        self.assertEqual(spools(mapped(s)), ["Harvest gold", "Warm ivory"])

    def test_color_does_not_change_vertices(self):
        path = Path("development/shared-backs/space-age/R01-Front.3mf")
        with ZipFile(path) as old, ZipFile(BytesIO(paint(path.read_bytes(), "Warm ivory, then Charcoal after layer 82"))) as new:
            key = "3D/3dmodel.model"
            self.assertIn(b'#F0EADBFF', new.read(key))
            self.assertEqual(re.sub(rb'displaycolor="[^"]+"', b'', new.read(key)),
                             re.sub(rb'displaycolor="[^"]+"', b'', old.read(key)))

    def test_shared_back_instructions(self):
        answer = back_copy("Use each front’s matching back. A similar-looking back may have different locating points, outer edges or photo registration.")
        self.assertIn("all 57 current designs", answer)
        self.assertEqual(back_copy("Front + ▲ standard back"), "Front + back")

    def test_yellow_facades_have_neutral_backs(self):
        with ZipFile(BytesIO(), "w") as kit:
            kit.writestr("BOM.json", json.dumps({"printed": [
                {"part": p, "color": "warm yellow"} for p in ("Back", "Wall")
            ]}))
            kit.writestr("assembly.json", json.dumps({"filament_palette": {"black": "black", "white": "warm white"}}))
            for fid, color in [("C02", "Charcoal"), ("C06", "Charcoal"), ("C08", "Warm ivory")]:
                recipe = assignments(dict(family="mediterranean-balconies", id=fid), kit, {})
                self.assertEqual(recipe, {"Back": color, "Wall": "Stone gray" if fid == "C06" else "Warm ivory"})
