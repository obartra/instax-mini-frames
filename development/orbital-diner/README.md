# Orbital Diner

Use Node 24.21.0, Python 3.13 and Make. With nvm, install the version in
`.node-version`. The Makefile selects that installation when present. Run
`make setup` once and after dependency changes. This creates a local virtual
environment and installs the locked Node dependencies. Optional `direnv allow`
activates the same tools in your shell without installing anything.

| Command | Result |
| --- | --- |
| `make doctor` | Check runtime and dependency versions |
| `make dev` or `make preview` | Build and serve on loopback, PORT defaults to 8080 |
| `make build` | Copy changed assets and rebuild affected bundles or geometry |
| `make rebuild` | Regenerate every target, including CAD previews |
| `make test` | Build and run scene and release checks |
| `make visual` | Test 12 Chromium cases and record screenshots and timings |
| `make release` | Test and package the four study files in `.diner/study.zip` |
| `make deploy` | Release and publish to the existing private study via Codex CLI |

Install the test browser once with `node_modules/.bin/playwright-core install chromium`.
The visual suite checks the guide bounds and meter artwork at 0%, 50% and 100%
at two viewport sizes in both lighting modes. Review `.diner/screens` for the
rendered composition. Timings include local software rendering when applicable.

Build and verification logs are in `.diner/`. Use `V=1` for detailed output.
The deploy target requires a signed-in Codex CLI with Sites access. It starts
a network-enabled workspace session, preserves access settings, and verifies
the four study files. The deployment is an overlay for this preview only.
Changes to CAD, images, workers or other assets require a separate release.
Bump the build number and matching cache keys in `assets/study.html` and
`assets/study/view.js` together for a new release. Run `bash publish.sh`
to retry an already packaged overlay without rebuilding.

Open [the diner](http://localhost:8080/study.html#stations) or [the resin step](http://localhost:8080/study.html?view=casting&phase=4#stations). The gallery button moves the same frames between the orbit and grid. The printer guide offers Print back and Cast back. The latter loads the mold parts on demand.

The build reads the canonical Space Age fronts and standard back in development/shared-backs, plus website/casting/Gravity-Casting-Kit.zip. The downloadable models keep their source geometry. Only the WebGL previews and illustrative perimeter paths use decimation. Rebuild after CAD changes. Check alignment and magnet positions in fabrication.js when either back changes.

The casting guide uses the aligned solid cavity for printed fronts. Its cup uses a volume-based tilt, a horizontal free surface and a delayed falling strand. The spreading surface and cure transitions illustrate the sequence only. Follow the material supplier's mixing and cure instructions. The timings are for playback.

This development preview is separate from the production Pages build.

### Optional local release watcher

Run `make watch-deploy` in a trusted checkout and leave the terminal open.
This authorizes automatic publication to the existing private study for explicit
requests in this checkout. Stop with Ctrl-C before changing branches or running
manual releases. A pending request is processed on startup. Normal saves do
nothing. Run `make request-deploy` after bumping the study version to queue a
tested build. The latest pending request wins. The watcher runs the browser
suite, checks the requested content digest, then packages and publishes.
A failed request waits for an explicit retry. Inspect `.diner/deploy-status.json`
and `.diner/publish.log` for results. Use a higher version after publication.
