"""Run with python3 development/collection-worlds/review/test_select_worlds.py."""
from itertools import combinations
import json
import os
import subprocess
import unittest
from unittest.mock import patch

import select_worlds as ci


class GallerySelection(unittest.TestCase):
    def test_every_subset_exactly_once(self):
        for count in range(6):
            for subset in combinations(ci.WORLDS, count):
                files = [ci.ROOT + f"public/{w}.html" for w in subset]
                jobs = ci.groups(ci.select(files + files))
                self.assertCountEqual(" ".join(jobs).split(), subset)
                self.assertEqual(len(jobs), 0 if not count else 1 if count <= 2 else 2)

    def test_shared_unknown_and_workflow(self):
        for path in ("island-engine.js", "island-orb.js", "cast/world.mjs", "study/workshop.mjs",
                     "greco/icon-night.webp", "cast/entry-study-day.webp", "garden/reels.mjs",
                     "study/portals.mjs", "unknown.js", "unusual\nname.js"):
            self.assertEqual(ci.select([ci.ROOT + "public/" + path]), set(ci.WORLDS))
        for path in (ci.WORKFLOW, ci.ROOT + "review/native.py", ci.ROOT + "review/select_worlds.py"):
            self.assertEqual(ci.select([path]), set(ci.WORLDS))

    def test_owners_and_moves(self):
        for path, world in [("study/view-14ad8eed3464c1ae.js", "study"),
                            ("study/louvre-arrival.js", "rococo"), ("island.js", "island"),
                            ("cast/frames.bin", "brutalist"), ("greco/bath.mjs", "greco-roman")]:
            self.assertEqual(ci.select([ci.ROOT + "public/" + path]), {world})
        docs = ["README.md", ci.ROOT + "REVIEW.md"]
        self.assertFalse(ci.select(docs))
        paths = [ci.ROOT + "public/" + f for f in ("cast/frames.bin", "greco/frames.bin")]
        self.assertEqual(ci.select(docs + paths), {"brutalist", "greco-roman"})
        self.assertEqual(ci.select(paths + [ci.ROOT + "public/orb-motion.js"]), set(ci.WORLDS))

    @patch.dict(os.environ, ACTION="synchronize", BEFORE="a"*40, RUN_TITLE="PR 1 base b", GITHUB_REPOSITORY="owner/repo")
    @patch("select_worlds.subprocess.run")
    @patch("select_worlds.subprocess.check_output")
    def test_previous_must_match(self, api, fetch):
        run = dict(path=ci.WORKFLOW, event="pull_request", head_sha="a"*40,
                   display_title="PR 1 base b", conclusion="success")
        for change in (dict(conclusion="cancelled"), dict(conclusion="failure"), dict(conclusion=None),
                       dict(head_sha="c"*40), dict(display_title="PR 1 base d"),
                       dict(path="verify.yml"), dict(event="push")):
            api.return_value = json.dumps({"workflow_runs": [run | change]})
            self.assertEqual(ci.comparison(), ("HEAD^1", "HEAD"))
        fetch.assert_not_called()
        api.return_value = json.dumps({"workflow_runs": [run]})
        self.assertEqual(ci.comparison(), ("a"*40, "HEAD^2"))
        fetch.side_effect = subprocess.CalledProcessError(1, "git")
        self.assertEqual(ci.comparison(), ("HEAD^1", "HEAD"))
        api.side_effect = OSError()
        self.assertEqual(ci.comparison(), ("HEAD^1", "HEAD"))


if __name__ == "__main__":
    unittest.main()
