# SPDX-License-Identifier: MIT
from pathlib import Path
import copy
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
from back_registry import read, LEDGER
from mold_inserts import STATIONS, HELD, keys, compare


class MoldTest(unittest.TestCase):
    def test_station_coverage(self):
        data = read(LEDGER)
        current = {r["back"] for r in data["pairs"].values()}
        self.assertEqual(set(STATIONS) | set(HELD), current | {"CO-R3", "D1"})
        self.assertEqual(STATIONS[18:], ["D1", "CO-R3", "C1", "R03-fitted"])
        self.assertEqual(len(set(STATIONS)), len(STATIONS))
        self.assertEqual(sum(r["back"] not in HELD for r in data["pairs"].values()), 49)
        self.assertEqual(len(current - set(HELD)), 17)

    def test_key_separation(self):
        from math import dist

        sites = set()
        for code in STATIONS:
            pattern = keys(code)
            self.assertNotIn((60, 58), pattern)
            self.assertNotIn(pattern[-1], sites)
            sites.update(pattern)
        for site in sites:
            self.assertGreater(max(map(abs, site)), 54 + 4)
            self.assertTrue(all(dist(site, b) > 8 for b in sites if b != site))

    def test_reuse_requires_exact_identity_and_registration(self):
        old = {
            "tools": {
                "standard": {
                    "scope": "current",
                    "pair_record_sha256": {"A": "one", "B": "two"},
                    "source_mesh": "m",
                }
            }
        }
        new = copy.deepcopy(old)
        new["tools"]["standard"]["pair_record_sha256"]["A"] = "moved"
        self.assertEqual(
            compare(old, new),
            {"current/A": "review required", "current/B": "same nominal pair"},
        )
        new["tools"]["standard"]["source_mesh"] = "changed"
        self.assertEqual(set(compare(old, new).values()), {"review required"})
        new["tools"]["standard"]["scope"] = "development"
        self.assertEqual(len(compare(old, new)), 4)
