# SPDX-License-Identifier: MIT
"""Regression tests for the fast AST dead-code, JS syntax, and workflow checker."""
from pathlib import Path
import shutil
import sys
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
import check_dead_code as dead


class DeadCodeCheckTests(unittest.TestCase):
    def test_repository_passes_dead_code_check(self):
        self.assertEqual(dead.check(dead.ROOT), [])

    def test_detects_orphan_tool_module(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            (root / "tools").mkdir()
            (root / ".github/workflows").mkdir(parents=True)
            (root / "tools/active.py").write_text("def run():\n    return 1\n")
            (root / "tools/orphan.py").write_text("def stale():\n    return 2\n")
            (root / ".github/workflows/ci.yml").write_text("run: python tools/active.py\n")
            self.assertEqual(
                dead.check_orphan_tools(root, frozenset()),
                ["dead/unreachable tool module: tools/orphan.py"],
            )

    def test_detects_unused_import_and_respects_noqa(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            (root / "tools").mkdir()
            (root / ".github/workflows").mkdir(parents=True)
            (root / "tools/sample.py").write_text(
                "import json\nimport os  # noqa: F401\nimport math\nprint(math.pi)\n"
            )
            (root / ".github/workflows/ci.yml").write_text("run: python tools/sample.py\n")
            errors = dead.check(root)
            self.assertEqual(errors, ["tools/sample.py:1: unused import 'json'"])

    def test_detects_broken_workflow_script_branch_pin_and_job_level_runner_env(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            (root / ".github/workflows").mkdir(parents=True)
            (root / ".github/workflows/ci.yml").write_text(
                "jobs:\n"
                "  build:\n"
                "    if: github.event.pull_request.head.ref == 'old-branch'\n"
                "    env:\n"
                "      BAD_CACHE: ${{ runner.temp }}/cache\n"
                "    steps:\n"
                "      - run: python tools/does_not_exist.py\n"
                "        env:\n"
                "          OK_CACHE: ${{ runner.temp }}/cache\n"
            )
            errors = dead.check_workflows(root)
            self.assertEqual(len(errors), 3)
            self.assertIn("broken workflow script reference", errors[0])
            self.assertIn("branch-pinned workflow guard", errors[1])
            self.assertIn("invalid runner context in job-level env", errors[2])

    @unittest.skipUnless(shutil.which("node"), "node not installed")
    def test_detects_js_syntax_error(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            (root / "website").mkdir()
            (root / "website/good.js").write_text("export const ok = 1;\n")
            (root / "website/bad.js").write_text("function broken( {\n")
            errors = dead.check_js_syntax(root)
            self.assertEqual(len(errors), 1)
            self.assertIn("website/bad.js", errors[0])
