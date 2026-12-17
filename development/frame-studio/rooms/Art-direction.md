# Frame films

Use this brief for the Instax Mini Frames project when directing a new 3D collection. Aim for a miniature someone could pick up. Exaggerate scale and timing while keeping light, joints and contact believable.

## Start from the object

1. Read the approved recipe and inspect the supplied front, mat, photo opening, back and moving parts in millimeters. Preserve printable solids, mating surfaces, color assignments and the recommended layer schedule. Render a neutral turntable first. When depth comes from a single image, mark invented depths and compare silhouette and relief before deciding which details to simplify.
2. Build secondary props in Blender or procedural Three.js geometry at the same scale. Use a real bevel on a lit edge. Give wood grain a direction, give metal something to reflect, and make a matte print distinguishable from polished brass. Save a separate staging scene. Keep decorative props out of the print kit.
3. Choose one exaggeration. A giant chrome planet can hover above a tiny plinth, or a column can lean toward a frame. Let the shadow and reflection move with it. Keep all identifying parts of the frame clear at the key poses.

## Direct the shot

- Block a wide establishing shot, a three-quarter reveal and a close inspection of the identifying feature. On a balcony show the shutters moving around real pivots. On Rococo rake the key across the carving and check that the mat has the chosen color. On Space Age use a broad moving highlight on the rounded edge.
- Start with one broad key, a weaker fill and a rear rim. Inspect the silhouette in grayscale and the contact area at high magnification. For glossy material add an environment reflection. For ink-like edges test a thin silhouette pass against a clean render at actual phone size.
- Keep typography still during the reveal. Move the near foreground and distant scenery by different amounts through camera perspective. Place the main interaction in reach without covering the photo. Scrubbing or choosing a design should stop autoplay immediately. Resume only on Play.
- Check the lightest and darkest supported palettes. A shadow must never become an extra filament. Preserve the actual source image through the opening with no colored rectangle behind it.

## Acceptance pass

Use the version pinned in package.json. Compare full and mobile meshes from fixed cameras before adjusting the lens. Run the geometry checks and rooms/check-camera.mjs. Keep each WebGL context bounded to the active shot and dispose of obsolete assets. Check that repeated switching does not accumulate memory. Measure loads and frame durations on real devices where available.

Review at 320 px, a current phone portrait size, short landscape and wide desktop. Inspect first, middle, last and paused frames. Check a rapid reversal, switching rooms while decoding, switching shelf colors, the recipe, the direct URL, browser Back, reduced motion and unavailable WebGL. Record which checks were actually run. Keep a comparison link and hold public release until approved.
