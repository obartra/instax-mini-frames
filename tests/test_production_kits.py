# SPDX-License-Identifier: MIT
import json
from pathlib import Path
import re
import sys
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
from back_registry import LEDGER, read
from production_kits import CANTED, _gallery_cache_key, _restore_gallery_cache, guide, write_zip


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
            self.assertIn("REGISTER.svg", text)
            if key == CANTED:
                self.assertIn("wide film border both face left", text)
            if key.endswith("segmental-arch"):
                self.assertEqual(entry, "top")

    def test_gallery_cache_roundtrip_restores_media_aux_and_metadata(self):
        data = read(LEDGER)
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            site = root / "site"
            part_a = root / "Front.3mf"
            part_b = root / "Back.3mf"
            part_a.write_bytes(b"front-bytes")
            part_b.write_bytes(b"back-bytes")
            frame = {
                "id": "K1",
                "title": "Asanoha Faceted Wings",
                "loading": "left",
                "files": ["old"],
                "geometry_hashes": {"Front": "old"},
            }
            k1 = _gallery_cache_key(data, "kumiko-K1", frame, [part_a, part_b], "sig1")
            k2 = _gallery_cache_key(data, "kumiko-K1", frame, [part_a, part_b], "sig2")
            self.assertNotEqual(k1, k2)

            cache_zip = root / "cache" / f"kumiko-K1-{k1}.zip"
            cache_zip.parent.mkdir(parents=True)
            meta = {
                "depth": 9.8,
                "frontDepth": 3.4,
                "loading": "left",
                "views": {"Front": {"src": "media/K1-Front-kit.webp", "sha256": "abc"}},
            }
            write_zip(
                cache_zip,
                [
                    ("meta.json", json.dumps(meta).encode()),
                    ("aux/REGISTER.svg", b"<svg/>"),
                    ("media/K1-Front-kit.webp", b"webp-data"),
                    ("media/K1-Front-kit-cut.webp", b"cut-data"),
                ],
            )
            restored = _restore_gallery_cache(site, "kumiko-K1", frame, cache_zip)
            self.assertIsNotNone(restored)
            aux, updated = restored
            self.assertEqual(aux, [("REGISTER.svg", b"<svg/>")])
            self.assertEqual(updated["depth"], 9.8)
            self.assertNotIn("files", updated)
            self.assertNotIn("geometry_hashes", updated)
            self.assertEqual((site / "kumiko/media/K1-Front-kit.webp").read_bytes(), b"webp-data")
            self.assertEqual((site / "kumiko/media/K1-Front-kit-cut.webp").read_bytes(), b"cut-data")
