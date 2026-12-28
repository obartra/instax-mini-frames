# Independent review of the five worlds

**Hold release.** The branch addresses failures in loading, navigation, growth and fabrication controls. Rendered acceptance is outstanding for all five rooms. House of the Tide has the most convincing gallery in the sampled visit. Kumiko is the weakest entrance in that sample. Independent whole-world ratings and hardware performance remain unverified.

## Provenance

The public baseline is [PR 57 at cd9e1b6](https://github.com/obartra/instax-mini-frames/pull/57). The separate Site reports a successful deployment of version 325 from source 84bcee7187e6a9bb42327e2e38a182224d345e4a, the import identified by REVIEW.md. The fixes target the public review branch. No hosting changes, private inputs, generated art, frame geometry changes or new historical claims are included.

## Findings and evidence

The following are deterministic source and isolated runtime checks against both themes' shared logic. These were run in Node on macOS, with simulated gestures, time and failures. They are not browser observations.

| ID | Scope and reproduction | Baseline result | Candidate and acceptance |
| --- | --- | --- | --- |
| NAV1 P0 | All pickers, fail a casting preview then select it again | A connected iframe blocked a fresh request | Failed preview is discarded. The next click can remount it. |
| NAV2 P1 | Delay Greco, select Brutalist, finish Greco, cancel Brutalist and reselect Greco | The earlier click could take over. The first fix discarded a readiness event. | Only the last selection enters. The alternate preview remains usable without a second readiness event. |
| NAV3 P1 | Direct Kumiko or casting link to Rococo or Space Age, interrupt loading | Host could remain unavailable for 45 seconds | Escape cancels, Return appears after 6.5 seconds, foreign failure messages and late commits are ignored. |
| CAST1 P0 | Greco, reject contact texture or bath art. Both casting rooms, truncate the frame binary then retry | Rejected promise stuck. Partial builds yielded 14 instead of 8 Greco models and 18 instead of 10 Brutalist models after retry. | Contact fallback and resettable art promise. Exactly 8 and 10 targets and meshes after retry. |
| CAST2 P1 | Stall a gallery request after activating a loaded miniature | No exit while the animation polled | Return to the picker after 6.5 seconds or reload a standalone view. Verify before and after coverage. |
| CAST3 P1 | Pause mid-print and resize portrait to landscape | The world-space clipping pose was stale | Pose is recomputed. Verify alignment with the moving head in both methods on a device. |
| CAST4 P2 | Cancel a short drag at 47% progress, or swipe outside a detail | Lost progress or dismissed detail on cancellation | Pause state and progress persist. Off-frame swipe turns one bay, cancellation leaves detail open. |
| KUM1 P1 | Force procedural tree fallback during live flight | Maximum petal-to-tip separation 1.301 scene units before opening | Below 0.000001 across 1,352 petals, 104 tips, three poses. Final positions unchanged. The recorded scan flight is unchanged. |
| KUM2 P1 | Stall a moving movie, reject resumed playback or signal media error | Mid-flight interruption counted as arrival | Offer a live retry or return. Normal end, startup fallback, a door hold and tab suspension are separate cases. |
| KUM3 P2 | Select the title during close inspection | The shortcut was disabled | Close the inspection and turn to the picker without losing the selected design. |

## Observations from the deployed baseline

Visited Space Age, House of the Tide, Kumiko, Rococo and Brutalist in one session. The following are direct observations in the signed-in browser. Phone sizes are emulated.

| ID and owner | Evidence | Acceptance and remaining risk |
| --- | --- | --- |
| PICK1 P1, navigation | Kumiko picker at 375×667 and 390×844. The lower pair obscured the two upper destinations. A vertical line crossed the panorama. | Use the same projection for all four destinations and continuous sampling at the wrap. Render checks at 375×667, 390×844, 768×1024, 844×390 and 1440×900 passed for target separation in both themes. Inspect the background separately. |
| KUM4 P2, environment | Day approach. Angular blossom clusters and an abrupt edge near the water remain visible. | Inspect the encoded and live approaches separately before replacing the canopy or baking new footage. Moving the petals with their branches alone cannot repair the silhouette. |
| CAST5 P1, fabrication | Night, Arched Pediment at 390×844 and Folded Monolith at 430×932. During the first 2–8% the nozzle moved over a seemingly empty plate. The master was visible by 23%. | The clipping plane removed the mold top. Keep the original contour for the head and cap the height field at each layer. Verify the visible base, wall and cavity on forward and reverse seeks. |
| LIFE1 P2, runtime | After four hops the browser reported 11 documents, 9 frames, 1,309 event listeners and 54,567,236 bytes of used JS heap. Two incomplete-texture warnings appeared. | A single sample cannot establish a leak. Trace each hop over repeated loops and inspect live GPU contexts before changing retention. |

Space Age kept all four destinations legible. House of the Tide had a particularly convincing pool and gallery, with soft exterior detail on approach. Kumiko showed eight photographs and allowed rotating the selected design, but its title was disabled during inspection. Rococo had eight photos and visible courtyard light. Brutalist reached all ten designs. These observations cover one journey and exclude physical handset behavior.

## Visual evidence and open risks

Sampled the archived orb and Brutalist reels, the Rococo day opening and both Kumiko MP4 approaches. The two archived reels passed restore-media.py hash verification. They provide historical reference only. The orb reel shows the older three-room arrangement. The Kumiko films show the lake, building and tree becoming visible before the doors open. They cannot demonstrate live fallback behavior. The Brutalist reel shows a front-on printer and casting steps. It does not establish present nozzle clearance, feed continuity or shadow contact.

| World | Required rendered review before approval |
| --- | --- |
| Space Age | Check enlarged miniature sharpness against the first live frame, station return and print head continuity. |
| Rococo | Check window alignment, gilding contact, individual rotation, photo restore and re-entry after interruption. |
| Kumiko | Scrub live and recorded flights, including shadow onset, waterline and the fallback canopy. Check decoder interruption on Safari. |
| Brutalist | Check gallery photo legibility, mold support shadows and paused print scale across orientation changes. |
| Greco-Roman | Inspect the full pool every 20 degrees, door coverage, ship, twilight reversal and both fabrication methods. |

No browser FPS, GPU memory, frame pacing or visual regression claim is made. Repeated trips retain nested frames, so inspect live contexts and memory over ten alternating trips. A missing gallery photograph still needs a retry. Check that failure labels and focus recovery work with touch and assistive technology.

## Reproduction

Run the commands in REVIEW.md. The candidate has 34 existing non-browser suites and three new suites in review/. The three existing Chromium suites are separate. The top-level repository checks also cover the public download pages. Manually verify the per-design and collection casting switches retain printer selection and download state.

Serve public/ over HTTP. With Python Playwright and its Chromium installed, run the following from this directory, using a separate output folder per revision. Its list mode enumerates 320 cases, comprising 20 directed trips in two themes at eight viewport and density combinations.

```sh
python3 review-routes.py --list
python3 review-routes.py --revision "$(git rev-parse HEAD)" --out /tmp/world-review-one --filter study-rococo-day-390 --video
```

Omit the filter for the complete set. Repeat with --motion reduce and a different output directory. Store captures outside the build. Review video, errors, theme, drawing buffers and cadence. Timing includes capture overhead. Animation-frame intervals are not GPU render times. Repeat on a physical iPhone with cold and warm loads before signing off.

## Manufacturing reassessment

**MFG1 P0**. The shared bench assumed a centered standard back and a single portrait orientation. The B05 pocket pair is centered at x = −26 mm while the demonstration placed it at −36 mm. G01's pair sits above the center instead of below it. Twelve of eighteen designs were misregistered. The assembly now uses each print's stock offset and entry direction and carries the glue tool in the same coordinate system. The casting regression loads the real packed backs, checks all 54 disc positions against pocket rings and samples the four adhesive passes at 25 points each on every back.

**MFG2 P0**. Casting used the peg back despite naming Back-Flat.3mf. The demo now loads a 1 µm quantization of the released mesh on workshop preparation, seats magnets at ±30 mm along its length and aligns the adhesive path with the recessed troughs. The same checks run separately on all eighteen flat assemblies. Cast portrait backs use the recommended top entry. The printable source remains unchanged. Physical fit, material compatibility, front master fidelity and physical device acceptance remain open.
