# Six rooms

For a ready build serve the archive's dist folder over HTTP. Start at index.html or ?collection=rococo. The Spools button opens the shelf editor. The planner and the rooms share shelf storage on the same origin. Local user data is excluded from the archive.

For regeneration use the parent README's prerequisites and environment variables in a fresh copy of frame-studio. Run bash rooms/run.sh from the parent directory in place of bash build.sh. This retains intermediate GLBs before the original bundler overwrites them. The extra stage writes dist. Use DEST to change the output. The rooms use a network-served build. The parent offline page only supports the older planner.

The room wall uses 232 px indexed renders. The focused view uses full preview maps and can request a single 3D model. The display setting controls automatic loading, lighting and the geometry tier. Use Front, Angle and Edge for fixed views. The lightweight GLBs under small are for display only. Full detail uses the existing desktop files. The printable files retain their supplied colors. The recipe describes the slicer changes.

Mobile results columns are design key, desktop and mobile triangles, desktop and mobile bytes, maximum silhouette disagreement fraction across six views, pooled 99th percentile depth delta in mm and count of common samples differing by over 0.2 mm. The comparison uses the installed desktop preview as reference. It excludes the photo and uses 240 by 240 orthographic samples per view. It does not measure shading, frame rate or total process memory. Inspect highlights on carved relief separately.

Before publishing check a cold direct link, room changes, back navigation, one and two owned colors, switching the mat and frame, the recipe and a saved look. Test both detail tiers on Botanical Garland, rapid frame changes during load, a shuttered balcony, reduced motion and a browser with WebGL disabled. Keep the original material IDs and clear the canvas before drawing each indexed map.

## Freeze frames

Each collection opens with a single silent shot. The action stops in 2.45 to 4.1 seconds. Move the pointer to shift the perspective, use Replay to restart or click the model to customize. Horizontal swipes cycle designs and vertical swipes change collections. Arrow keys work in both directions. View all opens the gallery. The color label switches between shelf and design colors.

The plates directory contains generated WebP backgrounds. The three desktop atlases each hold two shots, and the portrait atlas holds six separately composed shots. Foreground objects, the selected frame and the photo are rendered in Three.js. The scene geometry and shot blocking live in scenery.mjs. The title remains stationary during pointer movement. A static render is available while the model loads, on lightweight settings or without WebGL. Reduced motion opens at the last pose.

Run node rooms/check-camera.mjs after the build to check 13 time samples and four pointer extremes at nine aspect ratios per desktop mesh. The test uses a stub canvas for lighting maps and checks projected bounds and finite geometry. It cannot detect distracting overlaps. Inspect actual phone and desktop views, rapid changes mid-load, opening the editor, replay and paused hover before release.

### Zero-G Breakfast

The Space Age stage uses a clean portrait or wide background, an independently lit GLB and a soft mirrored preview on the tray. The glove and coffee are part of the photographic artwork. Only the moving frame and photo have live geometry. Finger shadows are approximated in screen space. The neutral editor remains the place to judge filament colors.

Use ?compare=1 for the original illustration and a fresh render of Apollo Egg. Change angle affects the live model only. Use ?compare=1&wide=1 to check the widescreen staging. The artwork and recreated holiday snapshot are generated assets. The original illustration is only fetched by the comparison page.

The phone view caps the live canvas at 900,000 pixels. Slow devices may downsample while moving and recover detail after 240 ms at rest. Check a narrow phone, rotation during startup, frame swaps and reduced motion alongside the bounds test. Keep other collections unchanged until this pilot is approved.
