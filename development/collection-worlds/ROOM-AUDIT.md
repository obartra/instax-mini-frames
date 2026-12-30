# Collection audit · build 252

The three rooms share a 360° turn. The sequence below follows the right arrow from the gallery. The title is a shortcut from each room to its picker.

| Room | Sequence | Distinctive depth and framing |
| --- | --- | --- |
| Space Age | Grid, single frame, printer, picker, diner overview, grid | Keep the central counter, booth arc and alien sightline. The overview establishes the circular space. |
| Rococo | Wall, easel, bench, picker, wall | Keep the courtyard opening and the gilded salon. Map the unequal angles between walls to the visitor’s turn. |
| Kumiko | Wall, bench, entrance with picker, wall | Keep the scroll as a close-up and the sea in the doorway. Travel past the side window without stopping. |

## Guide checks

| Area | Finding and verification |
| --- | --- |
| Room motion and navigation | The title shortcut worked from idle rooms. Kumiko ignored it immediately after dismissal because its handler also waited for the closing scroll. Removed that extra guard. All three expose the title as a button with the same accessible description. Escape at the picker now returns to the gallery in each room. |
| Frame and photo | The wall stays in place. All three use the instant editor. Added one keyboard handler for Shift plus arrows and Home. Updated the older Kumiko touch test to expect photo editing on tap and use the margin for dismissal. |
| Workshop | Rococo was starting at chapter one after leaving the bench. A per-design record now retains method, chapter, progress and playback intent. Explicit workshop links still take priority. Space Age and Kumiko keep their existing step logic. |
| Destinations and lighting | Check two other worlds per origin, focusability, viewport bounds, title reactivation, theme reversal and a return from an adjacent stop. Compare the sequence in the table when adding a room. |
| Making and assets | The existing tests cover printer motion, placement, gluing, gilding, materials, alpha coverage, lighting, and room transitions. No new scene geometry, baked views or textures were needed. The room controls add no animation loop. |

## Evidence and limits

Browser checks used Chromium with reduced motion at 402 × 662 and 1366 × 768. Each room starts in both day and night. The test opens a single frame, sends rotation and front-view keys, opens and dismisses its photo editor, activates the title twice, checks the picker, switches themes twice, turns away and back, advances a workshop step and checks it after re-entry. Key handling is checked through the consumed events. This does not measure rendered angles or frame time. The shared scripts and fixture remain in source for repeat testing.

For release on hardware, verify real touch and pointer drags, photo capture, repeated edits, full-motion flight seams in both directions for every pair, and a complete making cycle on each physical kit. Measure cold and warm runs in mobile Safari before claiming a performance change. The responsive checks cannot establish GPU performance on a phone.
