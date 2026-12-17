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
from shared_palette import assignments, mapped, paint, spools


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
