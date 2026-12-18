# SPDX-License-Identifier: MIT
from pathlib import Path
import re
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
from back_registry import LEDGER, read
from production_kits import CANTED, guide


class KitGuideTest(unittest.TestCase):
    def test_every_palette_matches_the_printed_guide(self):
        for frame in read("website/space-age/frames.json"):
            fid = frame["id"]
            row = dict(title=frame["title"], key="space-age-" + fid, id=fid,
                       contents="Front and back", back_type="standard")
            text = guide(row, {}, frame)
            self.assertIn("0.18 mm first layer", text)
            self.assertEqual([int(n) for n in re.findall(r"(\d+) →", text)],
                             [c["after_completed_layer"] for c in frame["colorPlan"]["changes"]])
            self.assertEqual("20 top shell layers" in text, fid == "R08")

    def test_decorative_mat_and_entry_are_preserved(self):
        data = read(LEDGER)
        for frame in read("website/rococo/frames.json"):
            key = "rococo-" + frame["id"]
            if key == CANTED:
                entry = "left"
            else:
                entry = data["rococo_insert"]["assemblies"][key]["entry"]
            row = dict(title=frame["title"], key=key, contents="Rococo",
                       back_type="standard")
            text = guide(row, data, dict(loading=entry))
            self.assertIn("decorative mat", text)
            self.assertIn("front: " + entry + ".", text)
            self.assertNotIn("REGISTER.svg", text)
            self.assertIn("after layer 32 (2.68 mm)", text)
            self.assertIn("Turn supports off", text)
            if key == CANTED:
                self.assertIn("wide film border and photo entry both face left", text)
            if key.endswith("segmental-arch"):
                self.assertEqual(entry, "top")
