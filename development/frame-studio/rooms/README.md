# Six rooms

For a ready build serve the archive's dist folder over HTTP. Start at index.html or ?collection=rococo. The Spools button opens the shelf editor. The planner and the rooms share shelf storage on the same origin. Local user data is excluded from the archive.

For regeneration use the parent README's prerequisites and environment variables in a fresh copy of frame-studio. Run bash rooms/run.sh from the parent directory in place of bash build.sh. This retains intermediate GLBs before the original bundler overwrites them. The extra stage writes dist. Use DEST to change the output. The rooms use a network-served build. The parent offline page only supports the older planner.

The room wall uses 232 px indexed renders. The focused view uses full preview maps and can request a single 3D model. The display setting controls automatic loading, lighting and the geometry tier. Use Front, Angle and Edge for fixed views. The lightweight GLBs under small are for display only. Full detail uses the existing desktop files. The printable files retain their supplied colors. The recipe describes the slicer changes.

Mobile results columns are design key, desktop and mobile triangles, desktop and mobile bytes, maximum silhouette disagreement fraction across six views, pooled 99th percentile depth delta in mm and count of common samples differing by over 0.2 mm. The comparison uses the installed desktop preview as reference. It excludes the photo and uses 240 by 240 orthographic samples per view. It does not measure shading, frame rate or total process memory. Inspect highlights on carved relief separately.

Before publishing check a cold direct link, room changes, back navigation, one and two owned colors, switching the mat and frame, the recipe and a saved look. Test both detail tiers on Botanical Garland, rapid frame changes during load, a shuttered balcony, reduced motion and a browser with WebGL disabled. Keep the original material IDs and clear the canvas before drawing each indexed map.

## Interactive tour

The default route opens a silent, six-chapter tour. Each shot lasts 9.2 seconds. The next circuit advances the design in each collection. Manual selection pauses playback. Use horizontal swipes for designs and vertical swipes for collections, or use the arrow keys. The color label switches between the shelf and the original colors. View all opens the collection wall. Play returns to the stage. Fullscreen uses the browser API where supported.

The camera moves around one GLB on capable devices. The lighter treatment animates the composition using actual model renders. No videos, remote models or analytics are needed. Test the cut from Apollo Egg to Acanthus Gallery, pause at a cut, swipe during playback, navigate back from the editor and change the shelf. Reduced motion and lightweight settings disable autoplay.

The tour uses one perspective camera and a shared WebGL renderer. The small Rococo geometry tier is used on phones. Studio lighting and scenery live in scenery.mjs. Set graphic=1 in the query string for the earlier graphic treatment. Use node rooms/check-camera.mjs after building to check 13 poses and six aspect ratios for each desktop mesh. The test uses a stub canvas for materials. It checks projected bounding boxes and finite geometry. Review occlusion and lighting in the actual renderer separately.
