# Collection world build history

These records preserve the experiments, measurements, regeneration commands and decisions behind [the current guide](WORLD-BUILD.md). Some instructions describe retired behavior. Start with the guide and follow it whenever they differ. In particular, do not restore globe shells, whole-iframe zoom, a background dissolve or a separate shelf stop from older recipes.

### Build 222 verification

Kumiko has three stops around the room. The gallery, printer and entrance share a loop in both directions. The shoji window is visible during a turn and a slow drag can pause there. Frame the sea between the two destinations at the entrance. Check horizontal swipes over the card and vertical scrolling inside it separately.

The room renders one combined roof surface in place of 20 sections. The phone motion scale of 0.76 requests about 42% fewer pixels during turns, restoring full resolution on settle. These are rendering changes, not measured frame times. Check on a physical phone before drawing conclusions about frame pacing.

## 9. Build 206 field notes

### How to start the next collection

1. **Pick the final photograph first.** Open the real model in isolation. Record units, aperture centre, recess, mat, back and photo plane for every orientation. Render the same piece frontally, obliquely and against a saturated background. Trace any halo to material assignments, alpha edge or a second backplate. Keep gallery pieces fixed. Give rotation to the inspected model only and leave empty space for scrolling.
2. **Measure a route in metres.** Establish the water or floor plane, eye height, horizon, entrance width and the actual thickness of the threshold. Save one top view and two elevation references. Place the camera volume at the narrowest point. Run it backwards, in landscape and from the furthest allowed orbit. Reserve the top and bottom safe areas before hanging a single frame.
3. **Block the light before the detail.** Use grey geometry to check contact, depth, occlusion and reflections. A lamp should illuminate nearby surfaces. A plaque should lose contrast with the room. Keep one sun, sky, paper, reflection and exposure blend through twilight. Compare at 0, 25, 50, 75 and 100 percent, then reverse midway.
4. **Build in visible order.** Write a dependency list for foundations, structure, infill, trim and props. Give every member a joint and a direction. Stagger instanced transforms from those joints. Keep the final pose identical between assembly, skipped motion and reload. An animation timer cannot certify that a texture is ready.
5. **Make the orb last.** Render a clean square view of the actual set in both themes. Compare it to the first live frame after cropping to a circle and after enlarging on a narrow phone. Check the real sphere, reflected sphere and touch target independently. Show one miniature during travel. Test a delayed texture and a missing texture separately.
6. **Instrument the handoff.** Mark pointer down, first visible motion, decode, first textured draw, first submitted destination frame, mask opening, crossing and interactive landing. Log camera transform and projection alongside compositor times. Compare the projected width of a landmark per second across the cut. Where its growth changes suddenly, check the incoming tangent, field of view, time origin and aperture before adding blur.
7. **Budget the whole trip.** Profile one trip, five returns, and a cancellation during each phase. Record allocations, active contexts and draws while covered. Release stale targets and listeners. Keep a single reusable request for shared bytes. Stop unnecessary reflection passes first. Restore quality after settling and inspect for a visible resolution jump.
8. **Turn findings into checks.** For every issue save a numbered before and after pair, a reproducer, a causal hypothesis and the test that could disprove it. Add a regression assertion at the lowest reliable level. Repeat the original run on the final generated entry points. Remove disposable captures and build archives after preserving the evidence and recovery source.

### What the cold recordings established

Fresh mobile Chromium per direction, 402 × 671 CSS pixels, DPR 2, touch, HTTP cache disabled, CPU slowed 4×. Playwright fulfilled the local built files, set the shelf pose and triggered the normal launch path after setup. SwiftShader drew WebGL in software. No cellular delay or phone GPU. These were transition development runs before the Kumiko shelf change. Each row represents one run.

| Destination and pass | Returned samples | Action to end marker | p95 sample gap | Maximum gap |
| --- | ---: | ---: | ---: | ---: |
| Rococo before | 125 | 51.03 s | 1.101 s | 5.565 s |
| Rococo after | 126 | 46.10 s | 1.021 s | 7.521 s |
| Space Age before | 52 | 87.29 s | 4.102 s | 10.930 s |
| Space Age after | 52 | 84.75 s | 5.494 s | 10.430 s |

The recorder requested every frame. It received 355 samples. The films start at the first returned sample. Camera callbacks and the recorder have different boundaries. Missing intervals cannot show what the user saw. The slower Space Age p95 and worse Rococo maximum rule out calling this a smoothness win. Repeat the matrix in section 8 on hardware before closing performance work.

To reproduce from the site root with Python Playwright and Chromium installed, run `python island/capture.py /tmp R S`. Set CHROMIUM to a compatible executable when needed. Each fresh output folder contains JPEGs and data.json with sample times, marker log, starts and ends. Verify the injection points after source changes. Sort sample timestamps, difference adjacent times and compare changed pixels. Review every outlier and the samples on either side manually. Repeat without capture to estimate recorder cost.

| Evidence | Intervention | Remaining check |
| --- | --- | --- |
| Rococo before, samples 12–75 showed a loading notice over active travel | Tie the notice to missing visual progress. Move frame preparation to a worker and reduce rendering during travel | Test worker failure and delayed first portrait |
| Space Age before, samples 18–21 exposed the planet early | Close the iris before first paint and open from submitted flight time. Reuse station bytes and limit moving reflections | Compare after samples 16–20, then measure on Safari |
| A shelf layer could float over startup and remain during flight | Hide its target under startup and modal states, map the miniature on the sphere and preserve the moving lens transform at release | Check return focus, resize and reflection |
| A lantern masked the display and a branch crossed the house | Move obstructions and aim the approach through the opening | Repeat from back and side orbits |
| Flat gallery, cramped portrait arrangement | Add fibre variation and contact shade, lay out two columns on narrow screens | Check shadows against actual irregular silhouettes and short screens |

## 10. Kumiko reference implementation

The [1954 Japanese Exhibition House catalogue](https://assets.moma.org/documents/moma_catalogue_2711_300380245.pdf#page=3) informed the relationship between veranda, timber posts, rooms and sliding screens. This is an original small pavilion. Its dimensions are design choices, not a reconstruction of the exhibition house.

- The grassy mound has a roughly 10 m radius and a 1.58 m centre above water. Centre the three-by-two bay house at x 1.28, z −0.62. Use a 1.8 m module, deck y 2.18 and open central bay from x 0.38 to 2.18. The display is at z −2.16, y 3.38.
- Direct entry demonstrates staged assembly. Rebuild resets the exterior. Shelf entry starts above the lake and follows a curved route to the veranda. The automatic flight takes 8.75 simulation seconds, with a brief slowdown under the koi and up to 6 seconds of extra movement for late frames. Manual entry from an explored pose takes 5.15 seconds. Reduced motion goes straight to the gallery.
- The live lake samples a reflected view with wave distortion. Check moon and highlight together, reflections behind the shoreline, shadow direction at the base of posts, and falling petals against both sky and roof. The clustered blossom treatment, simplified roof joints and lit paper are prototype approximations. Photograph replacements, fine joinery, accurate paper transmission and a collection workshop remain future work.
- The Kumiko shelf uses transparent day and night basin views rendered from the island before construction. Re-render both themes with island/orb-views.py after changing the landscape. Inspect the alpha edges on both light and dark backgrounds.
- Maintain dist/island.html, dist/island.js, dist/island-orb.js and dist/kumiko.js. Regenerate the local renderer with `python island/engine.py` after checking the Three.js bundle symbols and licence. Bake K1–K8 with `node island/frames.cjs` from dist/atlas. Compare title, location and orientation with six.json. The 365 KiB gzip packet expands into the 551 KiB geometry packet. The portraits are temporary salon images. Run `node island/check.mjs`, syntax-check the generated scripts and repeat section 8. Verify actual pixels even when the data checks pass.
- For independent review, reproduce each credible finding on the same revision, mark confirmed, duplicate, unresolved or unable to reproduce, and rank by user impact. Patch one cause at a time. Attach equivalent before and after frames, add a regression check and revise the relevant step in this guide. Keep unverified concerns open.

## 11. Independent review corrections for build 207

The independent inspection of 206 found failures despite green tests. Use the actual deployment source revision for review. A historical GitHub branch or a private page alone does not provide the full test fixture. Give the reviewer the guide, catalogue, tests, exact scripts and their required inputs together. Apply the following checks before accepting a new collection.

### Geometry and attachment

- Compare decoded coordinates with the synchronous renderer at every vertex before checking normals. Normals are invariant under uniform scale. The 206 worker divided by 32,000 and enlarged the entire Rococo model tenfold relative to the photo. The gallery format uses 320,000. The separate Kumiko packet uses 32,000. Keep those units local to each format.
- Disable the worker, then restore it. Compare each actual portrait, its aperture and the black backing at identical camera poses. Include cold entry and a return with saved settings. Never erase someone's saved pictures for a test.
- Check every structural member against its bearing surface. In this pavilion, the stones reach y 1.92, the main bearers span 1.88 to 2.08 and the board undersides are at 2.07. Their three rows follow the post grid. Check the corners from below the veranda as well as from the front.

### Transfer, interruption and recovery

- Keep the original projected slot. The transparent basin button supplies the visible artwork and the tap target together. Suppress the glass underneath, including while turning toward the shelf. Recompute the slot after a layout change. Preserve resize and lighting updates behind the portal.
- Use the actual opening environment for the model. Move just the small basin from its measured screen position toward the foreground. Expand an elliptical opening at the front waterline into the lake shot. Inspect the horizon, colour and direction across the seam. Never enlarge the entire pair of WebGL canvases.
- Rotate during loading, while the mask opens and after landing. Confirm a round lens, a painted background and a return to the correct slot. Test Escape with focus in the child document as well as the parent. Send the chosen lighting back before contracting the iris. Restore focus, controls, original material and idle behavior after dismissal.
- Break the renderer import on purpose. The parent must display retry and exit even when the child is fully transparent. Also test a stalled response, repeated retry, missing geometry and a single missing portrait. The startup watchdog expires after 45 seconds. This is a recovery limit, not a performance target.

### Outdoor realism

- Orbit across the angular seam. Sample background ridges on a circle so both ends of a full revolution agree. Check the rear view at maximum zoom.
- Let terrain dip below water. Break uniform stone spacing, soften shallow water and damp wave distortion near the bank. Reflect the live view direction and roll during flight. Compare the moon with the reflected highlight while moving. Check that the fixed theme button clears the moon at the opening pose.
- Inspect the ground under blossoms with and without foliage. Use shadow-only volumes around branch tips when point sprites give insufficient coverage. Check that the resulting shade follows the light and does not look like a solid canopy.
- The return uses an iris. It does not retrace the whole flight. Measure on hardware before signing off on smoothness.

### Reproduce the handoff failures

Run `python island/check-portal.py` from the site root with Playwright and Chromium available. Set CHROMIUM when using a custom executable. The harness deliberately fails the first island module, retries in the same page, changes the theme, rotates to landscape and sends Escape from the child. It checks parent focus and the returned theme. This isolated check uses a synthetic shelf with reduced motion. Verify both real shelves with motion enabled too. When the destination covers the source, synchronize light under the cover. The visible Rococo twilight still runs at its normal pace when the visitor changes the room lighting directly.

## 12. Build 208 · Orbit, lake and vertical assembly

1. Keep the selected mesh in the shelf scene. Orbit a copy of the camera around its world centre, preserving its original pose for return. Check the distance between the selected orb and two neighbours in screenshots. It must change as the camera arcs. Never animate a second floating copy.
2. Use the real camera aspect and sphere radius to choose the approach distance. Keep the orbit moving during a delayed load. Send the first live view through the reflected water as soon as both the camera and the lake are ready. Keep escape accessible throughout.
3. Paint the water and island first. As of 221 the cherry grows during the crossing. Start the construction clock on reveal. The automatic camera enters at 0.48 m, swings from the left over the water and rises toward the veranda. If the frame packet runs late, continue a short lateral move outside. Never lock visitors out when the packet fails.
4. Let posts rise from their anchored feet. Lower the floorboards, rails, infill and roof courses into place with a slight stagger. Preserve horizontal spans during the descent. In early captures uniform scaling made long roof members look like separate floating dots. Verify the reflection after each stage and ensure lanterns and gallery light arrive with the structure.
5. Run node island/check-flight.mjs and the portal check. Inspect day and night through the same camera intervals. In 208, sampled mobile Chromium views covered both shelf approaches and 13 island poses in each theme. The sampling clock was accelerated for visual QA. These are composition checks, not physical phone timing measurements.

## 13. Build 209 · Skim, jump and arrival

1. Open island.html?flight&day and island.html?flight&night for repeatable approaches. Also enter via the orbs to check the actual handoff. Render the orb from the same unbuilt island in each theme after moving a landmark.
2. Keep the lens about 15 cm above the lake. Concentrate displaced vertices near the eye and sample the same waves in world space as the grid moves. Check reflections at the shoreline, near the fish and beneath the moon.
3. Sample the fish and camera on one clock. Give the fish a continuous arc through takeoff, overhead clearance and re-entry behind the camera. Ease the pitch independently to avoid a rapid tracking turn. Check visibility before the crossing and clearance at the apex.
4. As of 221 start construction over open water, 0.72 simulation seconds in. Preserve the upward reveal and keep the tree clear of the roof. Fade the lanterns in during assembly and stagger their light pools, paper and interior glow. Check both front lanterns in portrait.
5. Run node island/check-flight.mjs for camera speed, pitch, clearance, assembly and framing across four aspect ratios. Run island/check-portal.py for integration. Compare matching day and night captures around takeoff, apex, shore, first posts, roof and doorway. Measure real device frame pacing separately from stepped captures.

## 14. Build 210 · Mobile budget and motion reference

- Measure the reflection and shadow passes as well as the main draw. At 402 × 671 in Chromium with software rendering, total submitted triangles at 1.0 simulation second fell from 219,216 to 75,878. The lake uses a 64 × 64 grid, with four wave components and a smaller mobile reflection. Cull the unbuilt groups and skip the turf, falling petals and gallery in reflections. Keep the reflection until water has left the viewport. Check the horizon on each side of the house during focus changes.
- Test packet delivery separately from the visual flight. With a cold Chromium profile, 100 ms latency and 4× CPU slowdown, parallel requests for the raw local engine, koi, collection module and compressed geometry plus construction of eight meshes took 2.4 s at 5 Mbps, 6.3 s at 1.5 Mbps and 16.3 s at 0.6 Mbps. The earlier uncompressed runs took 2.7, 7.8 and 18.2 s. These single runs exclude texture decode and full scene rendering. They do not predict iPhone frame times. Keep geometry loading through entry on very slow connections. Test both DecompressionStream and fallback paths.
- Keep branches free of vertical cut planes. Anchor roots on the mound and offset the upper trunk toward the open lake. Check both the roof silhouette and the tree reflection from the low pass. Re-bake both orb views after adjusting the canopy.
- The Kohaku is a 3,670 triangle Meshy asset (refine 01a2b1f0-f65b-75a2-bfcd-11be17218674). The local packet stores vertex and index counts as two little-endian uint32 values, signed normalized int16 XYZ and normals, normalized uint16 UVs, uint16 triangle indices and a 512 px WebP. The nose points along +X. The vertex shader blends two joint transforms for each vertex. Keep fins anchored near their roots.
- Motion study from [USGS silver carp footage](https://commons.wikimedia.org/wiki/File:Silver_carp_jumping_out_of_the_Illinois_River.webm), 26.39 to 26.79 seconds. Compare the side silhouette one frame at a time. The posterior bend reverses while the skull stays relatively stable. Signed depth, fin angles and the timing of the turn under the lens are artistic estimates. No reference video is shipped.
- Replay the actual Space Age route, including an extended wait. Check all six projected silhouettes. The selected basin travels above adjacent models. Verify normal shelf positions on return. Run node island/check-flight.mjs, node island/check.mjs and the portal browser check after rebuilding the hashed scripts.

## 15. Build 211 · Assemble the house from parts

Keep the house procedural and editable. Never swap the room for a single export. Preserve independent footings, joists, columns, thirty deck boards, screen rails, paper panels, steps and forty-eight rafters. The generated roof export included its own room. Discard that lower section. Clip triangles at twenty horizontal course boundaries and interpolate normals and UVs at each cut. Each course has an independent transform and draw range on shared buffers. Check that each lower edge rests on the completed course below. Verify 0, 1, 10 and 20 courses, rewind and build again with node island/check-flight.mjs. The animated units here are courses, not individual ceramic tiles.

### Rebuilding the landscape

Use the following textured Meshy task exports, named after the left column with a .glb extension.

| Export | Task |
| --- | --- |
| lantern | 01a2b1ff-9015-7346-9fac-c99b289d35da |
| peak | 01a2b1ff-d702-7666-9d46-cf331457c0b5 |
| tree | 01a2b1ff-a64c-70bf-8ee3-cf64cc6bbb44 |
| roof | 01a2b1ff-b7ab-77ba-a709-90263d345d33 |
| isle | 01a2b1ff-c5ad-71f2-8925-5d20b73c021d |
| rock | 01a2b1ff-a744-7083-b3a7-efdfc8830e44 |

1. Run `python island/pack-landscape.py EXPORT_DIR` on a fresh directory. It strips the planar flower cards, collects attachment points for blossom sprays, cuts roof courses, and exports reduction inputs.
2. Run `blender -b --factory-startup --python island/reduce-garden.py -- EXPORT_DIR` and then repeat the pack step. Preserve UV seams and verify lit and unlit lantern windows. The seven deployed packets total 392,768 bytes. Keep original source exports outside the deployed bundle.
3. Capture new 512 px shelf views from (4.7, 4.2, 33) toward (−1.65, 3.6, 0) at 40 degrees. Compare the moon, skyline, tree and waterline with the live camera. Inspect reflections from both the bank and the open water.
4. Keep the source camera moving until the destination has drawn. Never insert a static lake between the orb and the moving camera. Run island/check-launch.py with CHROMIUM set to the browser path, then run island/check-portal.py for retry, reduced motion and keyboard return.
5. In the 402 × 671 software-rendered Chromium sample, the initial view submitted 84,129 triangles across all passes. The assembled daylight veranda with eight frames reached 184,364 in the 6.55 second sample. Stepped captures check framing and sequencing only. Confirm sustained frame pacing and battery impact separately on hardware.

## Checking the complete Space Age to Kumiko trip

Keep the live camera as the default. For struggling touch devices in portrait (width/height 0.46 to 0.717), prepare one silent day or night crossing as the shelf opens. Respect reduced motion and Save Data. Use the actual island camera at 24 fps, including the jump, independent timber assembly and roof courses. Rebuild both versions with `python island/bake-flight.py day night` after any camera, material or geometry change. Compare the last frame with the real gallery at both ends of the aspect range. The clip uses cover cropping and cannot respond to rotation like the live camera. Keep cancel available. A missing or blocked movie must leave the live path usable. Never run the same flight twice.

Set CHROMIUM to the executable. Install Python Playwright, Pillow, NumPy and ffmpeg. From the checkout root, choose an empty output path outside dist and run

```sh
python island/trace-flight.py /tmp/kumiko-run 8 4
CHECK_FLIGHT=1 python island/review-flight.py /tmp/kumiko-run
```

The capture starts on the diner and uses touch input. The MP4 begins 600 ms before orb click. Each CSV row is one delivered compositor frame, sorted by presentation time. Review the sheet and inspect the original JPEGs around gaps over 150 ms, low change and abrupt cuts. A screencast can miss paints. Compare callbacks and playback drops against the images. The optional gate flags a 500 ms gap, a 150 ms p95 or a gallery render finishing over 100 ms after playback. These are investigation thresholds, not a smoothness target. Read window.kumikoPerformance on the parent for the last visit. Test reduced motion, repeat entry, WebGL failure, rotation, cold and warm cache, day and night, and a physical phone before claiming mobile performance.

### Build 212 measurement

Local Chromium 131, mobile emulation, SwiftShader, cold HTTP cache, 402 × 671 at DPR 2, 4× CPU slowdown, 8 Mbps down and 80 ms latency. The build 211 capture took 70.811 s from Kumiko click through gallery visibility. Its biggest capture gap was 14.283 s. Frames 27–37 held essentially the same lake for over three seconds. The retained build 212 run took 10.134 s. Playback began at 0.832 s, eight meshes were ready at 3.465 s, renderer readiness at 6.970 s and the clip ended at 10.074 s. The controls were visible in the recording around 11.35 s. The 1.677 s worst gap and 314 ms p95 fail the optional pacing gate. Chromium reported 46 dropped video frames. Splitting initialization across extra animation callbacks worsened the recorded p95 to 723 ms, so that experiment was reverted. The pre-tap diner turn remains expensive under software rendering. These are individual traces, not hardware benchmarks. The parent worstGap field covers live camera ticks only. For recorded crossings use the dropped video count and compositor trace.

## 17. Collection contract and review procedure (213)

Start the next collection with a list of user actions. For every action record its owner, entry and return, saved state, failure behavior, and proof on a phone viewport. Do this before approving concept art. An attractive exterior alone is an incomplete collection.

| Shared across collections | Designed for the individual place |
| --- | --- |
| Day/night preference, accessible upper-right picker, keyboard action, reduced motion and persistence | The visible passage of time. Space Age eclipses its star, Rococo changes the light over the courtyard, Kumiko lowers the sun and raises a reflected moon. |
| Catalog key, selected frame, actual print geometry, photo crop, entry edge, backing revision and available files | Where the collection hangs, how the visitor inspects it, the materials behind it and local lighting |
| Print, assembly, return to the selected frame and access to matched files | Machine design, camera path, bench, tools, presentation of instructions and any collection-specific finishing |
| Cancel, retry, back, focus return, current world, cold-load trace and performance thresholds | Orb, local choreography, foreground characters, physical approach and how architecture assembles |

### Implement the contract before detailing the room

1. Add the route to the inline list in louvre/connect.py. The single picker source is island/theme.html. Resolve explicit day/night or sky URL, saved diner.sky preference, then system appearance before preloading anything. Explicit launch URLs do not overwrite the saved preference. Use collectionTheme.night to initialize the renderer and collectionTheme.bind(button, applyLight) to register the scene. A tap updates the saved value, active URLs, same-origin parent and other open documents. Storage denial must leave the current page functional. Preserve the route and selected object. Avoid independent toggle or icon logic in new scenes.
2. Use the same control position, hit area, icon meaning, accessible action label and focus ring. The icon depicts current state. Keep it reachable from the workshop. Stop input while a destination is covered. Support Escape from the workbench to the original frame, then to the source world. Do not add redundant bottom navigation. Test a narrow phone with the host app chrome present.
3. Animate from the current mix, including when a second tap reverses the first. Animate direct light, ambient bounce, emissive objects, sky and specular reflection together. Inspect both directions at 0, 25, 50, 75 and 100 percent. Spot-check from the opposite side of the set. The room, returning shelf, poster and travel asset must all follow the same choice. Reduced motion settles immediately. A moon is specific to the location.
4. Read the collection catalog and production notes in the frames repository. Check all keys, portrait and landscape, front parts at their shared origin, back revision, material assignments and file targets. Keep print guidance distinct from a slicer prediction. Do not invent temperatures, duration, layer heights or completed machine status. Reuse the selected geometry on the bed. Include back, magnets, channel clearance, dry fit, bonding, cure and photo insertion where applicable. Show only supported processes, for example a cast back does not imply a cast lattice. Preserve user photos and colors.
5. Design an open working volume before commissioning the machine. Match materials and silhouette to the set. Ask for a clear bed and separate moving parts where movement is needed. Keep the source task IDs and original model outside the delivered site. Remove hidden geometry, decimate with UV seams protected, keep one small base map where appropriate, quantize and inspect at the final angle. Check actual bed height against planar triangles. Register tools, springs, adhesive and magnets to contact surfaces. Keep the machine out of the first flight request. A failed machine must still leave the guide, retry and return working.

### Diagnose from rendered evidence

- Record the whole journey with a new browser context. Keep the interval from tap to first visible movement, the shelf, iris, approach, arrival, first interactive frame and visible controls separate. Include pre-tap timing. Compare like-for-like bandwidth, renderer, CPU and viewport. Test cache disabled and repeat visits. Do not claim phone FPS from SwiftShader, synthetic stepping, video FPS or an average. Check long tasks, GPU queueing, decoded movie drops, transfer sizes and capture gaps separately.
- Capture each second, plus all delivered frames around the handoff. Compare the last orb view and first destination for exposure, horizon, apparent object size and direction. Drop the glass highlight progressively. Never substitute a frozen poster for a blocked flight. Prevent two full render loops during overlap. Time the renderer separately from the movie and retain the live camera when playback is unavailable. Keep a delayed gallery, missing packets, playback rejection, lost WebGL, resize, repeated cancel and retry in the test matrix.
- Audit day, dusk and night at shore level, overhead, behind the building, at the gallery and at the working surface. Look for terrain seams, repeated or stretched grain, sparkling distant water, disconnected reflections, hard-cut foliage, unlit grass spikes, floating parts, clipped mats and thin lines. Check contact shadows and occlusion with and without the mobile shadow pass. Look at both sides of every transition and every print step, including portrait K2 and wide K4. Save before/after images from matching poses. Changes that only look better in one still must survive motion.
- Keep construction reversible. Confirm independent footings, rafters, lattice, boards, screens, individual roof courses and light onset. Never replace the assembled building with one decorative mesh. For animals, compare motion against reference footage at normal and slow speed. Check deliberate spacing and framing of every entrance.
- Run every check in louvre/check*.mjs, island/check*.mjs, verify-rococo-touch.mjs and the Python launch and portal tests, then an independent adversarial review. Ask the reviewer to open the build blind, identify its revision, try to break cross-world state, compare cold and warm trips with video timestamps, and return reproducible findings ranked by severity. Reproduce, fix, re-record and update this document. Separate measured failures, unverified hardware and rejected experiments from passed checks.

### Kumiko source and regeneration

Meshy geometry 01a2b22e-d320-72fb-875b-e735f6e0c372 and textured model 01a2b232-1837-74e8-8e23-afb3984187a9. Save the export as printer.glb in a separate export directory. Run the pack, reduction and pack again. The first pass gives Blender the UV and index buffers. Only ship the final 4,900-triangle, 165,388-byte packet. The 12,500-triangle source was 10,690,648 bytes. The six steps illustrate the process using the active frame. Use the production kits for manufacturing.

```sh
python island/pack-landscape.py EXPORT_DIR --printer
blender -b --factory-startup --python island/reduce-garden.py -- --printer EXPORT_DIR
python island/pack-landscape.py EXPORT_DIR --printer
node island/materials.mjs
python louvre/connect.py
python louvre/build.py --site-only
node island/ranges.mjs
python island/orb-views.py
python island/bake-flight.py day night
```

See [Kumiko files](https://obartra.github.io/instax-mini-frames/downloads/?collection=kumiko) and the [production guide](https://github.com/obartra/instax-mini-frames/blob/main/README.md). The shared preference is global to one browser origin. No account synchronization is implied.

### Build 213 evidence and handoff

Run `python island/review-views.py OUTPUT` and `python island/review-workshop.py OTHER_OUTPUT` with CHROMIUM set. These controlled screenshots seek fixed camera poses and use reduced motion for the bench. They demonstrate composition only. The unmodified site was also exercised through a reduced-motion flight into Print and a night toggle. The 402 × 671 and 812 × 375 views exposed a cropped printer, a hanging lamp blocking the camera, and a legacy icon rule that hid both SVGs in Space Age. The fixes widen the workbench shot, move the near plane past the lamp for the close view and make the shared control own both icon states. The initial landscape crop now keeps the machine to the left of the guide. The preview illustrates the selected solids and magnet seating. The nozzle is static and the kit link opens the whole collection.

Mobile emulation on Chromium 131 with SwiftShader, cache disabled, 4× CPU slowdown, 8 Mbps and 80 ms latency. Two local cold traces of Space Age to Kumiko, with the same rebuilt daylight film. These are samples, not device guarantees.

| Metric | First 213 pass | Retained 213 handoff |
| --- | ---: | ---: |
| Movie playing | 2,687 ms | 391 ms |
| Interactive renderer ready | 7,673 ms | 6,633 ms |
| Gallery marker | 11,926 ms | 9,818 ms |
| Maximum gap between screencast images during crossing | 2,062 ms | 563 ms |
| p95 capture gap | 379 ms | 265 ms |
| Captured gaps above 150 ms | 16 | 20 |
| Browser reported video drops | 64 | 57 |

The retained path starts a muted flight on constrained portrait devices first, then mounts the destination 690 ms into playback. Masks are oversized to avoid showing straight edges. The frame model packet was ready at 4,829 ms and the movie ended at 9,758 ms. The callbacks and actual screencast have different clocks. A 1,800 ms video callback gap indicates continued main-thread contention. The pacing gate still fails. Do not present this as a hardware pass. Re-test on a physical phone, investigate the remaining smaller gaps and repeat the reverse trip separately.

## 18. A room that responds to the world (214)

The theme belongs to the visitor. Test its effect from the final camera inside each room. Check the same artwork, crop, wall, ceiling and shadows in both states, then reverse halfway through dusk. The picker icon changing is insufficient evidence. A side opening should explain the direction and colour of the light. Use a local light, a soft shadow from the structure and lower ambient fill after sunset. Keep photographs legible. Avoid rendering reflections or the exterior on every frame when the camera faces an opaque wall.

In Kumiko the west side opens toward the cherry tree and lake to light the gallery. The view is part of the architecture and has no dedicated stop. Swipe left from the wall to reach the printer, then continue past the open entrance, the world shelf and back to the frames. Swipe right to reverse the same route. Stay inside throughout. Tap a frame to inspect. Drag the copy to rotate, swipe the surrounding paper to browse, then tap to return. Keep the selection when visiting the printer. Test arrow keys, Enter and Escape as well as touch. Remove the tagline and bottom navigation, including temporary prompts. Give the canvas an accessible description and announce selections. The printer guide retains its own step controls.

### Release the reveal when the contents are ready

1. Identify the first sightline into the room. Close it with a real part of the architecture. Keep the shell assembled from separate components. Move the entrance leaves on a separate track and close them on the reverse flight.
2. Start fetching the packet and decoding the portraits while the exterior loads. Validate the geometry count and every photo before allowing a line of sight. Hold on the approach with subtle movement if the room is late. Give failure a retry and an exit. Never open on an empty or partially mounted wall.
3. Match the live and recorded paths. Kumiko uses the same camera and shoji motion for both. The recorded path can slow before the threshold and pause at 6.2 seconds with the doors closed. Keep the hidden renderer alive until it has painted the destination. Rebuild affected films with island/bake-flight.py after changing the camera, light or architecture.
4. Start moving the source on tap, even while a requested clip is in flight. End the source animation when the destination covers it. Test a tap before download finishes, a missing movie, delayed frames, reduced motion, repeat entries and return after a theme change. Measure tap to first changed pixel separately from playback start. A zero camera gap in a compositor-driven transition says nothing about delivered frames.
5. Run node island/check-flight.mjs for symmetrical travel, missing-frame gates, assembly and camera velocity. Run python island/check-launch.py for delayed playback, python island/check-portal.py for recovery and python island/check-bays.py OUTPUT for the interior. Create OUTPUT first. Inspect the pictures alongside the timed cold trace. A reduced-motion navigation test does not measure animation smoothness.

### Build 214 measurements

Chromium 131 with SwiftShader, 402 × 671, DPR 2, cold cache, 4× CPU slowdown, 8 Mbps and 80 ms latency. Five development runs exposed substantial variability. The last two used the same source animation. The final pass split expensive construction work across tasks during playback.

| Metric | Before splitting work | Final pass |
| --- | ---: | ---: |
| Movie playing | 1,189 ms | 1,702 ms |
| Eight frames and photos ready | 5,736 ms | 5,057 ms |
| Interactive renderer ready | 9,095 ms | 8,068 ms |
| Gallery marker | 10,320 ms | 10,852 ms |
| p95 capture gap | 232 ms | 210 ms |
| Longest capture gap from tap | 1,819 ms | 1,583 ms |
| Gaps above 150 ms | 13 | 13 |
| Browser video drops | 37 | 44 |

The latest 168-image capture still fails the 500 ms maximum and 150 ms p95 targets. Its largest gap straddled the orb tap, before the iframe request. The longest subsequent gap was 595 ms. Do not attribute every stall to the water shader. Profile the source shelf and compositor separately on a physical iPhone. The desktop simulation cannot establish device frame rate. On four camera aspect ratios, peak koi tracking fell from 145.7 to 88.3 degrees per second. Test the timing on hardware again after changing the fish or lens.

### Kumiko 215 inspection and lighting

Use the selected catalog geometry in the close-up. This room presents it on a kakejiku with a patterned border, washi field and wooden rollers. Center each frame using the bounds of the actual carving and base. An asymmetric ornament can place the photograph off the geometric center. Unroll the paper by revealing texture coordinates from the top. Spin the dowel around its local long axis. Test all eight designs, wraparound, landscape, return and printer access with island/check-bays.py. Keep the seal and title clear of the woodwork.

At night add local fill to wood, inlay and photographic paper while keeping the wall and environment exposure fixed. Compare the whole wall and individual prints in both states. Review the cherry silhouette against the sky, especially gaps between flowering sprays. Re-render day and night approaches when the visible assets change. Build 215 was checked in Chromium mobile emulation at 402 × 671 and 671 × 402 with reduced motion for endpoint screenshots. The earlier cold timings are for 214. Physical iPhone behavior remains unverified.

### 216 · A separate inspection copy

Keep every original on the wall and leave the gallery camera in place. Clone the selected hierarchy once per selection, share its geometry and materials, and give the copy its own pivot and contact shadow. A freestanding copy must turn through 360° without intersecting the paper. Clip the copy and its shadow together at the moving roller in both directions. Retain its last orientation through the closing motion. Change designs only while the roller covers the artwork. Reopen facing forward.

Use the same WebGL context. Cache the wall while rotating and refresh it on theme or viewport changes. Release its extra render target storage on close. Preserve on-demand rendering. A drag starting on the copy rotates it even if the pointer leaves its bounds. A swipe starting on blank paper changes designs. Tap to close. Shift + arrow keys rotate, arrows alone browse, and Escape returns to the wall.

Run python island/check-scroll.py OUTPUT with a fresh output directory to step through opening, a complete turn, a tilt and closing. Assert the original transforms and visibility throughout. Inspect the resulting sequence at 24 fps as a visual regression check. These fixed steps cannot establish device performance. Also run python island/check-bays.py OUTPUT to exercise real pointer events, the eight designs, portrait, landscape and the return to the workshop.

### 217 · First-tap recovery

Test touch from the real Space Age shelf. Log pointer release, portal open, media progress, renderer readiness and arrival. Treat a startup error, a stalled movie and a page reload as distinct failures. Check the site in a mobile webview and in Safari when available. The browser test in island/check-launch.py injects a player that dispatches playing without advancing its clock. The still frame must remain hidden and the live flyby must take over automatically. A later playback stall must release the waiting renderer, except during an intentional wait at the closed doors. Never mistake the playing event alone for a moving picture.

Keep inline media URLs valid while the player is in use. A context loss must leave a visible retry and exit. Test failure and recovery with island/check-portal.py and verify the previous theme and focus on return. Use the generated basin views for both shelves. The silhouette, bottom waterline and tree size should still read at phone scale before testing the zoom.

### 218 · Shelf timing and water silhouette

Kumiko's lower half is a hemisphere of water. Bake its depth, caustics and edge light into the same transparent image as the island and tree with `python island/orb-views.py`. No extra geometry or water shader runs on the shelf. Inspect both themes at 130 CSS pixels and at the point of entry. Keep the zoom origin on the near water surface, currently 62% down the image.

Request and decode only the selected miniature when its parent collection loads. A cold film or a slow island renderer must never delay the shelf. Project the miniature from the moving camera with the other models and share their fade. Test the first frame containing the shelf, the reverse turn, a partially clipped slot, resize and a theme change. A check after the camera settles misses pop-in. Run `node island/check-flight.mjs` for off-axis projection and theme selection.

Let camera interpolation own drawing during a turn. A second ambient callback or an asset completion in the same interval can queue stale frames. Coalesce such changes into the next camera draw. On a slow stationary shelf, reuse unchanged draws until a model, camera, theme or texture changes. Report input handling, presentation and interactive arrival separately. Check the compositor capture rather than inferring visible motion from the media clock.

A cold local build 218 run in touch Chromium at 402 × 671, DPR 2, 4× CPU slowdown, 8 Mbps and 80 ms latency captured Kumiko in the first shelf image. The handler opened at 14 ms, the media clock advanced at 136 ms and the gallery reported ready at 10.16 s. The capture still had 15 intervals over 150 ms and a 950 ms maximum gap after the tap. This single software-rendered run does not establish iPhone frame rate or a guaranteed timing budget.

### 219 · Camera motion through the shelf

Keep the target in its original shelf slot. Move the room, the neighbouring orbs and the selected model through one camera path. In Space Age the distant room has a shallower pan than the foreground. Rococo uses one combined canvas, so move it with the shelf. Keep interface controls out of the motion. Continue the same arc if playback is late. Cancel all transforms and restore the original shelf artwork on exit, cancellation or load failure.

Kumiko uses a short bank into the near water. The optional 4 × 4 WebP atlas contains 16 actual azimuth views spanning about 31 degrees. Generate both themes alongside the shelf images with island/orb-views.py. Never block a tap on the atlas. The lake enters as a feathered band aligned with the near surface, then spreads vertically. Check for a second tree, a hard aperture, a visible glass rim across the incoming sky and a sudden change of heading. Keep the lake at reduced speed during the overlap so the koi appears after entry.

Run island/review-water.py with a fresh output directory and optional night argument. It scrubs the real shelf at 30 samples per second with an explicitly positioned media clock and a stubbed destination. Use it for composition only. Separately run island/trace-flight.py and island/review-flight.py for real timing. A smooth scrub cannot establish real-time performance. Inspect every capture around the transition, including the gap from tap to the first changed pixels.


### 220 · Kumiko room rotation

Use a continuous heading in quarter turns. Wrap only the view lookup so crossing north works in either direction. The east bench faces inward, the south door overlooks the lake and the west shelf sits by the cherry opening. Carry camera position, tilt and field of view through the intervening angles. Keep the gallery’s first pose matched to the arriving flyby. Only load the printer or shelf when their bay approaches. Enable the distant landscape and water when the view needs them. Never let a guide step advance simply because the visitor wanted to move.

Run `CHROMIUM=/path/to/chromium python island/review-room.py OUTPUT` for the portrait loop, dusk, return and wide views. Compare it with `island/review-workshop.py` for the selected kit. Run `island/check-portal.py` to inject a load failure, retry, send touch gestures in both directions, test theme and focus return and tap both live links. The fixture verifies dispatch. Test the destination flights separately in the real parent worlds.

The build 220 portal fixture passed eight touch swipes, retry after a failed renderer, theme and focus return, and both destination events in Chromium with reduced motion. The 402 × 671 and 812 × 375 visual passes exposed an obstructing post, an oversized lamp and a doorway cropped out of portrait. Review halfway angles as well as the four main views. The first pass showed plain paper at intermediate angles because the screen rails faced only outward. The revised rails pass through to both faces. These checks do not establish hardware frame rate on an iPhone.

### 221 · Build the destination during the approach

- Start with a moving landscape. Show enough of the final silhouette in the miniature to identify the destination. In the crossing let the visitor discover the construction while moving. Frame the widest intermediate pose including overhangs and reflections. Widen gradually after the koi clears the camera. Check for a clipped ridge and a clipped crown in portrait.
- Use one simulation clock for every piece that should finish together. In Kumiko, map 0.72–5.50 seconds to 0–4.48 construction units via buildAge. The koi slows simulation time, so these are not player timestamps. Keep the tree rooted. Extend the trunk, then the boughs, then the smaller shoots. Start blossom clusters at 2.52 units, spread their starts over 1.05 units and give each 0.91 units to open to 116% and relax to 100%. The last cluster settles with tile course 20. Keep the planted shape for the room and reduced motion.
- Commit the scan if available within 90 ms of reaching tree setup on arrival. Otherwise keep the generated branches for this visit. Never swap a full tree into a half-built one. Verify an unavailable tree separately from a missing frame. The first may fall back, the second must keep the screens closed. Require eight frames and the painted signal even on a warm revisit. Slow the recorded approach at five seconds, hold at 6.2 if needed, then resume from that position.
- Start the native player from buffered media, keep the MP4 index at the front, and avoid competing engine preloads while starting a constrained crossing. Check a cold tap in both themes with python island/check-stream.py. It isolates the first playable samples at 1 Mbps, 100 ms latency and 4× CPU slowdown. Also run the full trace from the diner. Compare tap, first moving sample, water reveal, any stalls, closed-door hold, paint and interactive handoff. An early first sample alone cannot establish a smooth trip.
- Run python island/review-growth.py OUTPUT for 12 matching daytime and nighttime poses each. Rebuild both approaches after changes and inspect the encoded clips too. Confirm the fast bloom reads as individual sprays and the lower branches stay connected. Test stalled playback, door gating and recovery with python island/check-launch.py.

#### Build 221 verification and slow connections

- The original cold test at 1 Mbps, 100 ms latency and 4× CPU slowdown reported playback at 1.365 s by day and 1.187 s by night. It isolated media startup. In a separate 1.5 Mbps diner trace with a prepared player, the first playback signal came at 337 ms and live control at 13.789 s. Chromium reported 35 dropped frames and a 2.683 s callback gap. The media clock advanced during that gap. Do not interpret a callback gap as an equal-length freeze.
- After that trace, we lowered tree request priority and let the player build up to 2.5 s of continuous buffered video before mounting the room. Stop waiting for that buffer 3.4 s after the tap. The first playable samples still start immediately. Test disjoint ranges as well as an empty buffer. These changes need a repeat trace and an iPhone Safari check before drawing conclusions about pacing.
- In a wide view, some bud coordinates lay outside the simplified branches. Attach the first shoot to the nearest retained wood vertex, then extend its child after the parent finishes. Inspect the interval just before flowers conceal the joins. The offline flight renderer now resolves assets from dist without a local server.
- Run node island/check.mjs with both a delayed and a failed eighth photograph. The paint promise must remain pending while seven pictures are ready and must return false if the last decode fails.

### Build 224 · Reflected miniatures

Use the visible destination as the source for its reflection. In Rococo, the parquet mirror draws a camera-facing plane with the decoded day or night basin image. The interactive image stays in the foreground. Hide the plane outside the mirror pass and while its image loads. Remove any old floor glow when replacing a placeholder. Run `node louvre/check-reflection.mjs` to test theme reversal, texture reuse, and visibility at rest and in motion. Those checks use Three.js objects without a GPU. Physical iPhone appearance remains unverified.

### Realism review for a scene built with Claude Code

Give the agent one reference photograph and matching camera poses for the approach, eye-level view and close-up. Fix the viewport, time of day and animation clock. Have it put the render beside the reference, describe the largest visible discrepancy, change one variable and capture the same views again. Include a short turn past the object to check reflections, scale and parallax. Record frame times on a phone alongside the images.

The following are candidates for a future visual pass.

- **Kumiko.** At full daylight, the sky and water use the normalized direction (-0.019, 0.174, -1), while the directional light sits at (-11, 18, 8) and targets the origin. Those directions differ by about 102°. Drive the visible disc, glint and shadows from a common direction. Check both the eaves and tree shadow. Retain a soft sky fill for the room. Review the printed approach footage against any lighting change before release. Give cedar, paper, stone and glazed tile distinct highlight widths. The shared material helper currently sets roughness to 0.88 for all four.
- **Rococo.** Compare a gilded corner, silk panel and polished parquet under the same window. Check that the gilding catches the opening as the camera turns and the floor softens reflections across the grain. Bake soft occlusion in stationary moulding joints.
- **Space Age.** Track a window highlight across chrome trim and vinyl during a turn. Match the environment to the booth and check the seat bases against their shadows. Use baked contact shading for fixed furniture before adding shadow-casting lights.

References include [Claude Code verification](https://code.claude.com/docs/en/best-practices), [Three.js standard materials](https://threejs.org/docs/pages/MeshStandardMaterial.html) and [shadow costs](https://threejs.org/manual/pages/shadows.html).

### Build 225 · Kumiko light and materials

The Kumiko items in the preceding review are implemented. The sky and water take the same two normalized light vectors as the directional light, which crosses from the sun to the moon during dusk. The screens have a baked eave gradient. The grass mesh stores occlusion around the deck, roots and path in its vertex colors. The paper spreads the warm light without an additional point light. Keep the low-power approach movies in sync with the real flight using `island/bake-flight.py day night`.

The renderer-independent presets in `dist/study/surfaces.mjs` cover cedar, lacquer, paper, tile, stone, linen and workshop finishes. Both the scene and the printed front use these presets. The three printer assemblies use the same material settings on their rails, nozzle and fan via `dist/study/workshop.mjs`. Leave each room's lighting and color palette local. Verify continuity using `node island/check-light.mjs`. Regenerate the salon and diner module URLs with `python -B louvre/connect.py` when changing the adapters.

For offline comparisons run `WIDTH=1280 ONLY="house gallery wide" python island/render-light.py OUTPUT` with CHROMIUM set. Add `REV=bf4bba6` for the build 224 scripts. The mesh packets are identical across this pair. For timed comparisons unset ONLY and use `BENCH=7`. Run each order, remove the first warm-up lap of each theme, and compare the other six 16-heading laps. The timer includes a one-pixel synchronous GPU readback per heading. This measures rendering work in software Chromium at a 402 × 671 touch viewport. It cannot measure iOS frame delivery, network delay or touch latency.

| 384 measured headings per build | 224 | 225 |
| --- | ---: | ---: |
| Median render and readback, ms | 69.15 | 61.50 |
| 95th percentile, ms | 132.60 | 98.90 |
| Mean triangles in the main pass | 53,450 | 50,017 |
| Peak textures reported | 30 | 30 |

Daytime medians improved in both orders. Night medians were 67.45 to 60.90 ms in the first order, 67.05 to 71.10 ms in reverse. Combined night medians were 67.30 and 65.60 ms. Treat the night timing difference as inconclusive. The two MP4s shrank by about 53 KB combined and the VP9 pair grew by about 8 KB combined. Both formats remain 384 × 640 at 24 fps. Verify on a physical phone before claiming a device speedup.

### Build 226 · Shoreline, planting and mountain depth

The grass, planting beds, stones, tree and lamp positions all use the same height field. The polar grid extends below the water around the full perimeter. Keep the below-water margin when changing the shape. The contact tint is baked into the vertices. Sedge shares the existing grass buffer and azalea blossoms share the fallen petals. Keep the planting seed independent of the building and koi so that edits preserve the other animation timings.

Run `node island/ranges.mjs` with ImageMagick installed to regenerate `dist/garden/ranges.webp`. This is a linear data texture, sampled around the full azimuth. Its six ridges store depth for the sky shader to color as daylight changes. Keep the top of the texture clear and the ends periodic. The old peak and island meshes are retained for baseline testing and older tabs. The live room requests neither. The new map is 52,768 bytes in place of 96,156 bytes for the two mesh packets. Check the fallback horizon with the texture unavailable. Regenerate both orb themes, orbit strips and portrait flights from the same source.

For the house, shoreline and lake comparisons use `WIDTH=1280 ONLY="house bank wide" python island/render-light.py OUTPUT`. Set `REV=8d4a048` to repeat build 225. Run `node island/check-garden.mjs` for triangle orientation, shoreline closure, foundations and texture budget. For timing, unset WIDTH and ONLY. Use BENCH=4 and run 225, 226, 226, 225 in separate directories. Run `python island/compare-light.py FIRST_225 FIRST_226 SECOND_225 SECOND_226`. The first lap of each case is omitted. Each remaining approach samples 12 camera positions with forced shadow and water redraws. Each room lap covers 16 headings with the workshop and both miniatures loaded. This benchmark uses a 402 × 671 touch viewport and synchronous pixel readback under software WebGL. It excludes network and decoder startup. Check actual scrolling and heat on a physical phone separately.

Measured with the procedure above, in milliseconds per sampled frame. Each cell compares 225 → 226.

| Path | Samples per build | Median | 95th percentile |
| --- | ---: | ---: | ---: |
| Day approach | 72 | 164.85 → 103.35 | 544.7 → 165.1 |
| Night approach | 72 | 140.95 → 110.35 | 337.7 → 227.3 |
| Day room turn | 96 | 85.1 → 62.2 | 187.0 → 99.3 |
| Night room turn | 96 | 64.3 → 64.4 | 103.5 → 102.2 |

Treat the night turn as unchanged. Timing on the shared host varies. Average approach triangles fell from 65,249 to 59,545 with the same draw calls. Room triangles fell from 50,017 to 46,808 while average calls rose slightly from 28.62 to 28.81. Peak texture counts stayed at 25 for approaches and 32 for room turns. The low power flights keep 220 frames at 384 × 640 and 24 fps. Day MP4 grew by 2,669 bytes, night MP4 shrank by 2,574 bytes and both WebM files shrank.

### Build 227 · Rococo and Space Age materials

Use the finish values and contact falloff in `dist/study/surfaces.mjs` for the room, gilding and fixed furniture. The band function in lightProfile is shared between the two fragment shaders. Keep the two light rigs separate. The salon uses linear light and a planar reflector, and the diner uses a cylindrical panorama composited with a separate WebGL foreground.

- In Rococo, the window is on +Z. The wall lighting is evaluated once per grid vertex for both endpoints. Interpolate the existing colour buffers through twilight. Keep the two crossbars and two vertical bars aligned with the projected floor light. The oak shader now uses the centre of the existing reflection plus two taps along the grain. Check the doorway, all eight carvings and the parquet at 270 degrees. Keep the brighter window in the environment bake independent of the starting theme.
- In Space Age, glass edges and cove lighting use angular coordinates so that they stay in place while turning. The existing environment texture carries a band of reflected seat colour under the window. Keep the counter return points fixed on both sides of the aisle. At widths up to 720 CSS pixels the circular slabs use 144 segments and three bevel subdivisions. Run `node check-rooms.mjs` to validate the opening and the maximum chord deviation of 2 mm. Keep the existing artwork and aspect ratios.
- Edit the live bundles in `dist/study` and the linked source in `louvre/twilight.js`. Run `python -B louvre/connect.py` before verifying the pinned imports. Retain the previous hashed files for open tabs.

Run `CHROMIUM=/path/to/chromium python render-rooms.py OUTPUT` for the production WebGL layers with fixed cameras. Set BASE to a separate copy of the previous dist directory for comparisons. The optional ONLY and ANGLES variables select rooms and headings. Stills use a 1280 × 832 viewport and omit the interface. Set BENCH=7 and PAIR to the baseline dist directory to alternate two warm pages at 402 × 671 with touch and reduced motion. Each turn samples twelve headings in 30 degree steps. The first turn warms the shaders. The remaining six turns alternate which page goes first. Run `python island/compare-light.py OUTPUT/before OUTPUT/after`. Each timed sample includes a synchronous pixel readback per canvas. The geometry counts come from Three.js. The diner also draws its panoramic background. Test real scrolling, thermal behaviour and Safari on a physical phone separately.

Use the actual floor rectangle when testing the bottom of the view. For a level camera, the horizontal limits are shared between the direct view and the reflection. The wall test uses those limits only while the eye is inside the room. Keep the wide window margin around the light opening and restore visibility after each draw. Run `node louvre/check-reflection.mjs` to check the floor against 216 projections. The window, right panel, portrait, gallery corner and hall rendered identically with and without the visibility changes in both themes at 1280 × 832.

Space Age can bypass the booth and exterior where a fully opaque bar or hatch covers them. Keep the feathered perimeter on the regular path. The counter skips the shadow filter when direct sunlight is zero. Its slope is positive whenever the solar light is active.

Final comparison against 226, commit 9876249. Chromium SwiftShader, 72 timed frames per row per build. Entries are milliseconds before → after. Match the same heading and lap to compute the median paired change.

| Room | Median | 95th percentile | Median paired change |
| --- | ---: | ---: | ---: |
| Rococo day | 38.85 → 29.80 | 138.3 → 122.3 | −5.75 |
| Rococo night | 41.60 → 39.35 | 144.1 → 142.8 | −1.75 |
| Space Age day | 397.10 → 349.20 | 1368.1 → 1259.5 | −29.45 |
| Space Age night | 308.10 → 318.30 | 924.7 → 849.7 | −13.35 |

Five of six matched full turns finished faster in each case. The Space Age night distribution has a 3.3% higher median, while 46 of 72 matched headings were faster and the mean fell from 356.5 to 339.7 ms. Treat that result as mixed. Host load, motion and software rendering affect these numbers. No physical iPhone measurement was available. Average draw calls for Rococo fell from 51.42 to 49.42 and triangles from 48,330 to 46,595. Space Age used 65.25 calls with 216,166 → 169,990 triangles. Peak textures stayed at 50 and 29 respectively. The old verify-study.mjs expects a modes nav removed before 226. It fails on both versions. Use the actual pinned pages for the room comparisons.

### Build 228 · Themes, miniature worlds and dark-mode cost

Day represents the light theme and night represents the dark theme. Use island/theme.html for all three worlds. Follow the system until a person chooses a theme, preserve explicit arrival URLs, and avoid saving device-driven changes. Keep the existing sky and theme names compatible with old links. Run node island/check-theme.mjs and node verify-study.mjs for the current single control and the legacy fallback.

The station and salon share the glass calculation in dist/study/crystal.mjs. Keep the glints in camera space, the interior free to rotate and the existing pane projection as the flight target. Keep the poster on constrained networks. Rebuild the island poster and orbit strip with CHROMIUM set and python island/orb-views.py after geometry changes. Check for the house, lit windows, tree and coastline in both themes. Wait for the construction animation to finish before capturing. Run python -B louvre/connect.py to refresh the miniature and fingerprinted dependencies.

Space Age skips the solar lighting calculation when the directional light is off and the daylight wall sample when its weight is zero. Each continuous counter band still uses one draw. The centre camera uses a range of the original triangles. Other camera positions retain every triangle. Run node check-rooms.mjs to verify rejected triangles and the arrival view. Keep the material detail, geometry density, lights, shadow settings and device resolution intact.

Compare against the dist tree from 525c7fb. Set PAIR to that directory, ONLY=space DARK=1 BENCH=7 and run python render-rooms.py results. Set IPHONE="iPhone 15 Pro" to use Playwright WebKit, or set CHROMIUM for SwiftShader. Summarize with python island/compare-light.py results/before results/after. The harness disables adaptive shelf resolution for timing only and rejects mismatched backing sizes. Discard one warm-up lap. Alternate the order of six measured laps at twelve headings. The readback forces GPU completion. These are isolated reduced-motion draws. Apple Simulator, physical iPhone thermal behavior and live touch frame pacing remain untested.

| Engine and matching canvas dimensions | Median ms before → after | p95 ms before → after | Mean triangles before → after |
| --- | ---: | ---: | ---: |
| WebKit 393 × 659 CSS pixels, 983 × 1648 per layer | 109.5 → 98.0 | 235 → 197 | 121,559 → 105,008 |
| Chromium SwiftShader 402 × 671 per layer | 372.5 → 347.85 | 1,279.5 → 817.7 | 169,990 → 153,661 |

The median paired delta was −1 ms on WebKit and −14.8 ms on Chromium. WebKit had five frames with different draw counts during loading. Peak texture counts stayed at 26 and 29 respectively. Treat timing as directional, especially on WebKit. The geometry reduction is consistent across headings.

### Build 229 · Open miniatures

This supersedes the globe treatment in build 228. Each destination is a free-standing miniature with a transparent silhouette. Do not wrap it in a glass ball, sky disk or shared circular rim. Space Age and Rococo use the original 227 station and gilded room assets, materials and movement. Preserve the 228 theme controls and counter culling.

Kumiko uses a miniature torii and the island's own stepping stones and lanterns. The house and cherry tree are reserved for the approach. Keep the gate on the miniature only. Aim the transition into the water in front of the path, 71.5% down the image. Regenerate both themes, the 16-angle strips and the Kohaku leap with CHROMIUM set and python island/orb-views.py. The optional leap uses the flight rig, appears only on the shelf and stops for reduced motion, data saving and entry. Inspect the static icon and the whole strip for a clear silhouette at phone scale.

### Build 230 · Torii to lake

The gate now continues into the first lake pose and dissolves during assembly. This supersedes build 229's miniature-only gate and waterline pivot. Keep the static miniature free of the house and tree. Call makeTorii() for both the orbit strip and the arrival. Descend to the lake bearing over the original 16 samples. Keep the last sample facing the lake on a slow connection. Match the gate with the centre of the first camera view using its 39% pivot, the live vertical field of view or the cropped portrait video, and the incoming camera animation clock.

The flight clock drives the top-down fade from 0.57 to 1.77 seconds, overlapping construction at 0.72 seconds. Use the same mesh for the water reflection. The gate is merged into one draw per view and released at the end of the fade. Do not construct it in the gallery, reduced-motion view or behind video playback. The recorded approach already includes the gate.

With CHROMIUM set, regenerate using python island/orb-views.py and python island/bake-flight.py day night. Keep the MP4 and WebM pairs on the same revision. Check the first gate, mirrored fade, koi, branch growth, beams and gallery on both paths. Run node island/check-flight.mjs and python island/check-portal.py. The app should still handle a failed renderer, retry, theme return, and reduced motion. Software rendering does not establish physical iPhone performance.

### Build 231 · Shared miniature approach

Start destination loading on tap. Drive the selected miniature with OrbMotion.pose, a damped kick followed by a 1.08 s approach and roughly 22° of yaw. Aim for 76% of the shorter viewport dimension. Keep a gentle drift if the arrival is late. Wait for presentation and destination readiness before handing off to the low lake flight, station orbit or courtyard window. Keep host and destination iframes at native size, including on return trips. Restore temporary mesh transforms after each draw. Respect reduced motion.

Keep Kumiko's two anchors at the entrance. Face the camera, compensate for eye depth and lens changes, ease out between 18° and 36° off axis, and omit the shelf from the reflected scene. Check the workbench, side window and water during a slow turn.

Checked six directed routes in touch-sized Chromium with software WebGL. Sampled 13 doorway angles, checked portrait and landscape transform restoration, retry, focus, reduced motion and stalled playback. At 1 Mbps with 4× CPU slowdown the lake clip started at 1.31 s in light and 1.16 s in dark in single runs. These are startup observations only. iOS Safari, iPhone Simulator and physical mobile GPU frame pacing remain unverified.

### Build 232 · Camera match and reversible joinery

This replaces the gate dissolve from build 230. Keep all 14 pieces opaque and batched. The crown and rails lift in staggered order, the plaque releases, and the posts retract toward their feet before their shoes sink. The same geometry drives the reflection. The flight clock runs this from 0.62 to 2.06 s, overlapping the house and tree from 0.72 s. Regenerate both themes and both movie formats with the build 230 commands.

Use the 36-view 6×6 strip to reach skim(0) with the same bearing and aim. Size its 30.76 m square against the lake lens, including the video cover crop. Keep the live camera still during the 760 ms blend. If the strip arrives mid-flight, use the remaining approach time only when at least 600 ms remain. Keep the initial wobble independent of network readiness. The salon reveal now spans 500 ms inside a 900 ms window approach. Keep the station's 620 ms sky blend within its camera subscription.

Reviewed the portrait join at 40 ms intervals with a controlled decoder clock. With Chromium throttled to 1 Mbps and 4× CPU slowdown, first playback was 1.34 s in light and 1.17 s in dark in single runs. The selected strip costs about 121 kB more in light or 92 kB more in dark. Verify playback pacing on real iOS hardware separately. The controlled render does not measure phone frame rate.

### Build 233 · Waterline to stepping stones

Keep Kumiko near the water through the house assembly and cherry blossom reveal. The climb follows distance from the bank, starting at z=14.5 and reaching veranda eye height at z=5.3. Use bankRise on both sides of the entry spline. Keep the final approach centred on the stepping stones with little roll. Keep the 8.75 s flight clock, the koi slowdown and the gallery arrival unchanged.

Regenerated light and dark MP4 and WebM clips. All four have 220 frames at 24 fps, matching the prior playback length of 9.17 s. Compared both themes at matched timestamps. The camera regression test samples the approach every 5 ms at four aspect ratios and checks water height, ground clearance, vertical steps and gallery height. No physical iPhone timing measurement.

### Build 234 · Continuous shoreline approach

The old lens started climbing at z=14.5 while the grass actually meets the water near z=9.43 along the stepping stones. Keep the eye on the lake until z=10.77. At z=10.51 it has lifted just 3.5 cm from the resting height. The first rise clears the foreground stones and the second follows the slope to the veranda. Avoid pulling the camera back to frame the house. Use the integrated speed ramps across the lake and match their forward velocity at the gallery handoff. Keep the roof in the reflection while the camera is over open water.

The flight check samples the actual path every 5 ms at four aspect ratios. It measures the shoreline from the ground function, checks stone and grass clearance, and guards against stops or abrupt velocity changes. The measured minimum forward speed between 2.6 and 8.15 seconds was 1.65 scene units per second. Keep reduced motion and manual navigation independent.

Use the matching 60 fps MP4 and WebM files (550 rendered frames each, 9.167 s). The MP4 player chooses a 30 fps version before downloading if a slow link is reported or recent draws have repeatedly exceeded 52 ms. The smaller files retain every second pose, 275 frames each, at the same duration. Regenerate all six using island/bake-flight.py. In the 1 Mbps, 4× CPU Chromium fixture with a simulated ready gallery, the 60 fps version showed intermittent waiting events and dropped 16–34 frames per run. Testing the 30 fps files directly under the same throttle gave 8 and 10 dropped frames and no waiting events after gallery readiness. These runs exclude full gallery rendering. Physical iPhone frame pacing remains unverified.

### Build 235 · Azaleas at the waterline

The azaleas belong to the bank from the first view, including the miniature. Keep them at the beginning of the shared point buffer. Only extend its draw range for the scattered cherry petals as the tree blooms. Restore the flowers after the reflection pass even before the tree opens. For the miniature, keep small clusters readable through the turn and omit airborne cherry petals while there is no tree.

The garden check covers first paint, gradual petal accumulation and rewind. Rebuild the stills, both turn strips and all six approach videos after changing the flowers. Keep the 234 camera path and timing. Physical iPhone performance remains unverified.

### Build 236 · Orb handoffs

Use OrbMotion.start for the approach and OrbMotion.clock for the handoff. Limit each rendered step to 40 ms and 32 ms respectively. Never advance the camera by the time spent compiling a shader or waiting for the next room. Keep the iframe at its native size.

Keep Kumiko's decoded approach paused until the water has taken over. Carry the station eye into Space Age and hold the hull until the sky clears the outgoing room. Project the salon window as the miniature grows. Follow the parent clock for all 900 ms of the Rococo handoff, reusing the last draw if the parent is stationary. Free running from 465 ms let the camera reach the gallery before the courtyard was visible.

Exercise both directions for each pair. The six touch routes ran in software Chromium. Frame stepping at 332 × 566 in 31.25 ms increments isolated the handoffs from network waits. The arrival check stalls the parent late in the dissolve at 30 and 60 Hz. These are continuity checks. Physical iPhone frame pacing and Safari compositing remain unmeasured.

### Build 237 · Stitch the miniature into the approach

The 76% pose is a waypoint. Continue the camera move after it. Use the same geometry or landmark to line up both views, with the destination fully opaque inside that boundary. Keep the parent and iframe fixed. When the source is a top-layer dialog, cut the inverse opening through it. Reduced motion skips the move.

* Kumiko turns the island to the first recorded bearing. Start the final push at 63% of the projected lake width. Match the gate and waterline, then extend the reflected sky and water to the edges. Constrain the feather to the available video crop. Leave the live fallback at its native viewport.
* Space Age grows the projected hull by 1.86× over 620 ms. Carry the eye and final radius into the ship camera. Submit the overlapping hull poses through boarding because the general draw guard drops queued flight frames. Release the alien orbit after takeover.
* Rococo uses the glass survey in the miniature vertex shader to square the opening before passing through the arch. Keep the courtyard clock locked for 900 ms. Preserve the small fallback atlas. The optional 768 × 768 detail map comes from the source GLB and adds about 274 KiB on the salon shelf. Skip it on data saver.

Check at 31.25 ms intervals at 332 × 566. Look for an extra arch, a hull moving backwards, a clipped lake edge and any whole-layer opacity ramp. Software Chromium cannot establish frame pacing on iOS.

### Build 238 · Kumiko shelf depth

Keep the selected station above the neighbour's raised salon mesh during the approach. Restore its original transparent draw order together with its pose, including when a render throws. Inspect the right edge of the ship when both silhouettes overlap.

### Build 239 · Full-frame crossings

This replaces the feathered background reveal in 237. Keep the chosen miniature in front of the room until opaque geometry covers all four viewport corners. Leave the room camera and iframe fixed. Use the existing bounded frame clock. Do not spend the crossing on a loading wait.

* The station projects to a radius of at least 0.77 viewport diagonals. Submit the last miniature frame before exposing the matching camera. Carry that framing into the alien orbit until the spline takes over. Regenerate both 640 px station cards with CHROMIUM set and python louvre/bake-station.py. The cards use the first live camera, including the alien. Seal the portholes so the old room cannot show through. The two files total about 99 kB, up from 48 kB. Rococo requests detail for the visible theme and retains its embedded fallback.
* Aim below the torii at the opaque water cutaway. The last atlas tile and idle island have different shoreline heights. Dive behind the water before surfacing at the gate. The crest uses a short polygon rather than another lake renderer.
* Square the salon window on its surveyed centre. Wait for the surrounding wall to fill the viewport before opening the casements. Keep the flat card usable when the optional miniature shader cannot load.

Check all six directions. The desktop software Chromium run used a 332 × 566 touch viewport and 31.25 ms frame steps. The new island/check-coverage.py checks both themes, the still and atlas fallback and six viewport shapes against actual alpha data. The room checks cover delayed frames, layer order and the full-cover pose. Physical iPhone frame times, Safari memory pressure and thermal performance remain unmeasured.
