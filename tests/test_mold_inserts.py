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
        self.assertEqual(set(STATIONS) | set(HELD), current | {"CO-R3"})
        self.assertEqual(STATIONS[17:], ["CO-R3"])
        self.assertEqual(keys("CO-R3")[-1], (45, 59))
        self.assertEqual(keys("legacy-K1")[-1], (-5, -59))
        self.assertEqual(len(set(STATIONS)), len(STATIONS))
        # The review build registers eight new kits using the existing standard
        # station. They add assignments, not stations; the baseline checkout
        # and the regenerated review catalog must both satisfy this contract.
        balcony = {k: r for k, r in data["pairs"].items()
                   if k.startswith("mediterranean-balconies-")}
        if balcony:
            self.assertEqual(set(balcony), {
                f"mediterranean-balconies-C{i:02}" for i in range(1, 9)
            })
            self.assertTrue(all(r["back"] == "standard" for r in balcony.values()))
        other = {k: r for k, r in data["pairs"].items() if k not in balcony}
        self.assertEqual(sum(r["back"] not in HELD for r in other.values()), 46)
        self.assertEqual(
            sum(r["back"] not in HELD for r in data["pairs"].values()),
            46 + len(balcony),
        )
        self.assertEqual(len(current - set(HELD)), 14)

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
