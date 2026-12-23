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
both the visitor entrance and the four study files. The deployment is an overlay for this preview only.
Changes to CAD, images, workers or other assets require a separate release.
Bump the build number and matching cache keys in `assets/study.html` and
`assets/study/view.js` together for a new release. Run `bash publish.sh`
to retry an already packaged overlay without rebuilding.

### Space Age entrance

Open [the diner](http://localhost:8080/) or [the resin step](http://localhost:8080/?view=casting&phase=4).
Existing study bookmarks open the same experience. Pan to browse the collection,
select a frame in the grid and use the jukebox button to return to the colors.
The guide offers Print back and Cast back. Mold parts load on demand.

The curved booth and room projections surround a separately rendered counter
with moving 3D frames, jukebox, printer and assembly parts. Inspect the room
without the counter at [/lab.html#room](http://localhost:8080/lab.html#room).
Use [/lab.html#plan](http://localhost:8080/lab.html#plan) for the floor plan
and [/lab.html#lights](http://localhost:8080/lab.html#lights) for lighting.
These development views stay out of the visitor build.

For the workshop prototype on review/workshop-world, run
`make studio STUDIO_DIR=/absolute/path/to/built/studio` after its build.
Use a fresh staging directory with no orbital subdirectory. This installs the
visitor files under orbital/ and replaces the generated cabin.html entry last.
Old game links such as cabin.html#space-age-R08 select frame 8. This staging
step does not publish to Pages.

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
