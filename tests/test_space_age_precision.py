# SPDX-License-Identifier: MIT
from pathlib import Path
import sys
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
from back_registry import SHARED, read
from check_space_age_paths import first_layer, inspect_paths


class PrecisionTest(unittest.TestCase):
    def test_controls_and_assignments(self):
        base = SHARED / "space-age"
        studies = read(base / "precision.json")
        controls = read(base / "fit.json")
        catalog = read("catalog/space-age.json")["frames"]
        self.assertEqual(set(studies), {r["id"] for r in catalog})
        for row in catalog:
            fid = row["id"]
            entry = studies[fid]
            key = "space-age-" + fid
            flagged = any(controls["results"][key]["front_contacts"])
            self.assertEqual(entry["revision"], "P1" if flagged else "original")
            self.assertEqual(entry["assembly"], controls["inputs"][key])
            self.assertEqual(
                entry["source"], row["selection_verification"]["current_front_sha256"]
            )
            self.assertRegex(entry["model_sha256"], "^[0-9a-f]{64}$")
            # The original P1 trials retain their own settings.
            self.assertEqual(entry["first_layer_mm"], .18 if fid in {"R08", "R10"} else .20)
            self.assertEqual(first_layer(fid), .18)
            if flagged:
                surface = entry["surface"]
                self.assertLess(abs(surface["volume_change_pct"]), 0.01)
                self.assertLess(surface["sample_mm"][1], 0.05)
                self.assertLess(surface["sample_mm"][0], 0.74 if fid == "R03" else 0.06)
            self.assertGreater(entry["model_layers"], 0)
            self.assertLessEqual(entry["model_layers"], entry["layers"])
            self.assertEqual(entry["contacts"], [0, 0])
            self.assertEqual(entry["shells"], 1)
        self.assertEqual({fid for fid, r in studies.items() if r["revision"] == "P1"},
                         set(studies) - {"R04"})

    def test_slice_controls(self):
        sample = """M82
;Z:0.2
;TYPE:External perimeter
G1 X1 Y2 E1
;Z:0.24
;TYPE:Support material
G1 X1 Y2 E2
;Z:0.28
;TYPE:Perimeter
G1 X2 Y3 E3
;Z:0.36
G1 X3 Y4 E4
"""
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "test.gcode"
            path.write_text(sample)
            self.assertEqual(
                inspect_paths(path), dict(layers=4, model_layers=3, support_layers=1)
            )
            for old, new in [
                ("External perimeter", "Support material"),
                ("0.36", "0.44"),
                ("Y4", "Y300"),
                ("E4", "E2"),
                ("M82", "M83"),
            ]:
                path.write_text(sample.replace(old, new))
                with self.assertRaises(ValueError):
                    inspect_paths(path)
