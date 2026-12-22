#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Catch dead scripts, unused imports, JS syntax errors, and workflow issues fast.

Standard-library only (invokes `node --check` when Node is available). Designed
to run in < 0.5 s in CI and pre-push checks so AI-assisted changes cannot leave
behind orphan tools, unused imports, JS syntax bugs, or broken workflow files.
"""
import ast
import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

# Standalone operator / CAD-generation CLI scripts intentionally invoked on
# demand rather than imported by CI or unit tests.
CLI_TOOLS = frozenset({
    "casting_molds",
})

WORKFLOW_REF_RE = re.compile(
    r"(?:^|[\s'\"`])((?:tools|development)/[A-Za-z0-9_./-]+\.(?:py|cjs|sh))(?=[\s'\"`]|$)"
)


def _local_imports(tree: ast.AST, known_modules: set[str]) -> set[str]:
    deps = set()
    for node in ast.walk(tree):
        if isinstance(node, ast.Import):
            for alias in node.names:
                mod = alias.name.split(".")[0]
                if mod in known_modules:
                    deps.add(mod)
        elif isinstance(node, ast.ImportFrom) and node.module:
            mod = node.module.split(".")[0]
            if mod in known_modules:
                deps.add(mod)
    return deps


def find_unused_imports(path: Path) -> list[str]:
    """Return 'path:line: unused import <name>' for unused top-level imports."""
    source = path.read_text(encoding="utf-8")
    lines = source.splitlines()
    tree = ast.parse(source, filename=str(path))

    exported: set[str] = set()
    for node in tree.body:
        if isinstance(node, ast.Assign):
            for target in node.targets:
                if isinstance(target, ast.Name) and target.id == "__all__":
                    if isinstance(node.value, (ast.List, ast.Tuple, ast.Set)):
                        for elt in node.value.elts:
                            if isinstance(elt, ast.Constant) and isinstance(elt.value, str):
                                exported.add(elt.value)

    imported: list[tuple[int, str]] = []
    for node in tree.body:
        line_text = lines[node.lineno - 1] if 0 < node.lineno <= len(lines) else ""
        if "noqa" in line_text:
            continue
        if isinstance(node, ast.Import):
            for alias in node.names:
                name = alias.asname or alias.name.split(".")[0]
                imported.append((node.lineno, name))
        elif isinstance(node, ast.ImportFrom):
            if node.module == "__future__":
                continue
            for alias in node.names:
                if alias.name == "*":
                    continue
                name = alias.asname or alias.name
                imported.append((node.lineno, name))

    used: set[str] = set(exported)
    for node in ast.walk(tree):
        if isinstance(node, ast.Name) and isinstance(node.ctx, ast.Load):
            used.add(node.id)

    return [
        f"{path.as_posix()}:{lineno}: unused import '{name}'"
        for lineno, name in imported
        if name not in used
    ]


def check_orphan_tools(root: Path = ROOT, cli_tools: frozenset[str] = CLI_TOOLS) -> list[str]:
    """Fail if any tools/*.py is unreachable from workflows, tests, catalog, dev, or CLI_TOOLS."""
    tools_dir = root / "tools"
    if not tools_dir.is_dir():
        return []
    tools_py = {p.stem: p for p in sorted(tools_dir.glob("*.py"))}
    known = set(tools_py)

    graph: dict[str, set[str]] = {}
    for stem, path in tools_py.items():
        text = path.read_text(encoding="utf-8")
        tree = ast.parse(text, filename=str(path))
        deps = _local_imports(tree, known)
        for other in known:
            if f"tools/{other}.py" in text:
                deps.add(other)
        graph[stem] = deps - {stem}

    roots: set[str] = set(cli_tools) & known

    wf_dir = root / ".github/workflows"
    if wf_dir.is_dir():
        for wf in sorted(wf_dir.glob("*.yml")):
            text = wf.read_text(encoding="utf-8", errors="replace")
            for stem in known:
                if f"tools/{stem}.py" in text:
                    roots.add(stem)

    tests_dir = root / "tests"
    if tests_dir.is_dir():
        for tp in sorted(tests_dir.glob("*.py")):
            tree = ast.parse(tp.read_text(encoding="utf-8"), filename=str(tp))
            roots |= _local_imports(tree, known)

    catalog_dir = root / "catalog"
    if catalog_dir.is_dir():
        for cp in sorted(catalog_dir.glob("*.json")):
            text = cp.read_text(encoding="utf-8", errors="replace")
            for stem in known:
                if f"tools/{stem}.py" in text:
                    roots.add(stem)

    dev_dir = root / "development"
    if dev_dir.is_dir():
        for dp in sorted(dev_dir.rglob("*.py")):
            text = dp.read_text(encoding="utf-8", errors="replace")
            for stem in known:
                if re.search(rf"\b{re.escape(stem)}\b", text):
                    roots.add(stem)

    reachable = set(roots)
    frontier = list(roots)
    while frontier:
        cur = frontier.pop()
        for dep in graph.get(cur, ()):
            if dep not in reachable:
                reachable.add(dep)
                frontier.append(dep)

    return [
        f"dead/unreachable tool module: tools/{stem}.py"
        for stem in sorted(known - reachable)
    ]


def check_workflows(root: Path = ROOT) -> list[str]:
    """Fail if any workflow has missing script refs, branch-pinned guards, or job-level runner.* env."""
    errors: list[str] = []
    wf_dir = root / ".github/workflows"
    if not wf_dir.is_dir():
        return errors
    for wf in sorted(wf_dir.glob("*.yml")):
        text = wf.read_text(encoding="utf-8", errors="replace")
        rel_wf = wf.relative_to(root).as_posix()
        for match in WORKFLOW_REF_RE.finditer(text):
            target = match.group(1)
            if not (root / target).is_file():
                errors.append(f"broken workflow script reference in {rel_wf}: {target}")
        in_top_or_job_env = False
        env_indent = 0
        for lineno, line in enumerate(text.splitlines(), 1):
            stripped = line.strip()
            if not stripped or stripped.startswith("#"):
                continue
            indent = len(line) - len(line.lstrip(" "))
            if "head.ref ==" in line:
                errors.append(
                    f"branch-pinned workflow guard in {rel_wf}:{lineno}: {stripped}"
                )
            if in_top_or_job_env and indent <= env_indent:
                in_top_or_job_env = False
            # Top-level (indent 0) or job-level (indent 4) env blocks cannot reference runner.*
            if stripped == "env:" and indent <= 4:
                in_top_or_job_env = True
                env_indent = indent
                continue
            if in_top_or_job_env and "${{ runner." in line:
                errors.append(
                    f"invalid runner context in job-level env in {rel_wf}:{lineno}: {stripped}"
                )
    return errors


def check_js_syntax(root: Path = ROOT) -> list[str]:
    """Syntax-check all website/**/*.js and tools/*.cjs using `node --check` when available."""
    node = shutil.which("node")
    if not node:
        return []
    targets: list[Path] = []
    web = root / "website"
    if web.is_dir():
        targets.extend(sorted(web.rglob("*.js")))
    tools = root / "tools"
    if tools.is_dir():
        targets.extend(sorted(tools.glob("*.cjs")))
    errors: list[str] = []
    for path in targets:
        proc = subprocess.run(
            [node, "--check", str(path)],
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
        )
        if proc.returncode != 0 and path.suffix == ".js":
            stderr = proc.stderr or ""
            if "Cannot use import statement outside a module" in stderr or "Unexpected token 'export'" in stderr:
                proc = subprocess.run(
                    [node, "--input-type=module", "--check"],
                    input=path.read_text(encoding="utf-8"),
                    stdout=subprocess.PIPE,
                    stderr=subprocess.PIPE,
                    text=True,
                )
        if proc.returncode != 0:
            rel = path.relative_to(root).as_posix()
            detail = (proc.stderr or proc.stdout).strip().splitlines()[:3]
            errors.append(f"JS syntax error in {rel}: {' | '.join(detail)}")
    return errors


def check(root: Path = ROOT) -> list[str]:
    errors: list[str] = []
    errors.extend(check_orphan_tools(root))
    for folder in ("tools", "tests"):
        base = root / folder
        if not base.is_dir():
            continue
        for path in sorted(base.glob("*.py")):
            rel_errors = find_unused_imports(path)
            for item in rel_errors:
                errors.append(item.replace(root.as_posix() + "/", ""))
    errors.extend(check_workflows(root))
    errors.extend(check_js_syntax(root))
    return errors


def main() -> int:
    errors = check(ROOT)
    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    tool_count = len(list((ROOT / "tools").glob("*.py")))
    test_count = len(list((ROOT / "tests").glob("*.py")))
    wf_count = len(list((ROOT / ".github/workflows").glob("*.yml")))
    js_count = len(list((ROOT / "website").rglob("*.js"))) + len(list((ROOT / "tools").glob("*.cjs")))
    print(
        f"PASS: {tool_count} tools, {test_count} tests, {wf_count} workflows, {js_count} JS files; "
        "no orphan modules, unused imports, JS syntax errors, or workflow issues."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
