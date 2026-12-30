# Independent review of the five collection worlds

This directory contains the authoring sources and the static site from revision `84bcee7187e6a9bb42327e2e38a182224d345e4a`. Hosting configuration is excluded. The runtime lives in `public/`. The relative symlink `dist -> public` keeps the original scripts working. Use a checkout with Git symlink support. This directory is separate from the repository's GitHub Pages build.

From this directory, use Python 3, Node.js, NumPy and Pillow. For browser tests also install Playwright for Python and set CHROMIUM to a Chromium executable. The packing pipeline additionally uses SciPy. No regeneration is needed to review the site.

```sh
python3 restore-media.py
python3 check-worlds.py --matrix
python3 check-worlds.py
python3 -m http.server 8080 --directory public
```

The first command reassembles two archived review reels, verifying their SHA-256 digests. The browser uses the committed runtime directly. Use the checked-in build for the first pass. Some historical source recipes in README.md require external modeling inputs.

## Review priorities

- Start with WORLD-BUILD.md. Test the 20 directed trips in both themes. The matrix lists cases and does not execute them. Click the title, hover and tap each miniature. Check sibling visibility and restoration, slow loads, rotation, resizing and cancelled moves in public/study/visit.mjs and public/orb-motion.js.
- Open /island.html?flight&day and /island.html?flight&night. Scrub the approach movies as well as the live view. Check the low waterline, first buds, tree reflection and house assembly. Review public/island.js, island/pack-landscape.py, island/bake-flight.py and island/check-garden.mjs.
- Open /greco-roman.html from another world. Inspect door coverage, every 20 degrees of rotation, the floor, fountain, ship movement and reversed twilight. Review public/greco/bath.mjs, public/greco/sky.mjs and public/cast/world.mjs. Verify the three stops, gallery photos, printer feed, mold shadows and direct-print switch. Compare /brutalist.html for shared regressions.
- Check /study.html and /rococo.html for entry continuity, individual frame rotation, photo replacement and restoration. Exercise touch, keyboard and reduced motion. Profile on a physical phone if available. Local software-rendered Chromium does not establish iPhone frame rate or memory headroom.
- Review the top-level website changes separately for the two casting collections. Run python3 tools/ci_check.py at repository root.

Report reproducible defects by severity with file and line, device, route, theme, expected and observed behavior. Include captures for visual issues. Distinguish actual test results from untested cases.

## Gallery CI

The review workflow compares committed galleries in `public/` with the pinned
baseline. It selects the union of affected worlds, including both sides of a
rename. Documentation outside the runtime needs no screenshots. Shared files,
unrecognized world inputs and changes to the workflow run all five.
Keep private inputs in `review/select_worlds.py` only while they have one
consumer. A directory name is insufficient evidence of ownership.

On a push, a successful gallery run for the previous head of the same PR and
base revision allows an incremental diff. Otherwise CI checks the entire PR.
Download unchanged views from earlier runs. Test routing locally with
`python3 review/test_select_worlds.py`.

## Collection verification

A pull request can reuse a passing collection check when all tracked inputs
outside this directory, the runner OS and architecture, and the Python version
match. GitHub cache visibility and eviction can cause a full run even with
identical inputs. Main and manual runs always verify the full collection.

Repository hygiene and dead-code checks still run on every update. The sparse
checkout reads text inputs and checks binary filenames from the Git index.
Keep its file patterns in sync with the text extensions in
`tools/check_repository_hygiene.py`. If a print or website check starts using
world files, include those inputs in the verification key before relying on it.
