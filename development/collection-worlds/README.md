Space Age Workshop Lab

Start a new collection with [Building a collection world](WORLD-BUILD.md). It covers the brief, shared code, scene-specific decisions and release checks. Run `python check-worlds.py --matrix` to list the expected trips. Older measurements and asset recipes live in [build history](WORLD-HISTORY.md).

**Changing a photo.** Open a single frame and drag it to turn it over. Tap the front in Space Age, use Photo in Rococo, or do either in Kumiko. Choose a picture or take one, adjust the crop and select Use photo. Watch the print develop and slide into the frame. Open the same editor and select Restore original to undo all photo edits on that frame. Photos stay on this device in memory and disappear when the world unloads.

The static build is dist/. Run npm ci and npx esbuild main.js --bundle --minify --outfile=dist/app.js after editing. Serve dist over HTTP. Cinema I is the only camera. Press Enter to enter or exit, arrows to change models and C to cycle filament colors. Sound is opt-in.  The earlier A–D tests below are in cinema-v1.html.

Source artwork, frame metadata and 3MF fronts from obartra/instax-mini-frames at 1f23e3096ae460e8477266b8eb4dcecec6a42508. See development/frame-studio/rooms/reel, rooms/holiday.webp and development/shared-backs/space-age. To regenerate place R01-Front.3mf through R15-Front.3mf in /tmp as 01.zip ... 15.zip. Install numpy and fast-simplification then run python frames.py {01..15} and node reduce.mjs. The resulting geometry is for preview only.

The room is a single-view reconstruction. A uses vertex depths on a subdivided surface with projected baked appearance. B uses the source render on a flat plane. C samples the source in depth order and renders independent 3D Gaussians with projected screen radii. It is not trained on multiview photos. Camera travel is limited to avoid exposing unobserved surfaces. Foreground lighting, frame mesh, resolution and timing are shared. Test measures warm animation frame callbacks on the current device, not GPU timestamps. Asset creation, model loads and first shader compilation are excluded. The scene is drawn on demand when idle.

Cinema (D) uses 61 independently rendered camera poses from shoot.py in Blender 4.3 Cycles. The counter, lights, seating, ceramics and jukebox housing are geometry. The existing diner image supplies the backdrop and environment. Three.js renders the animated interface, frame, photo and controls with the same camera in cinema.js. The first and last poses are higher resolution. Rebuild in bash with Blender, Python, oidn 0.2.1, Pillow and NumPy.

    mkdir -p /tmp/cine dist/film
    PCT=100 SPP=18 blender -b -t 8 -P shoot.py -- 0 60
    PCT=67 SPP=8 blender -b -t 8 -P shoot.py -- $(seq 1 59)
    python clean.py $(seq 0 60)
    python pack.py

The playback file contains length-prefixed WebP images, excluding the opening still. The images for 1 through 60 can be discarded after packing. Static hosting only requires dist. The original build remains at original.html. Mode D is the new default.

Benchmarks

Quick runs time entry and exit, then draw the scene four times per callback in a separate stress pass. The optional sustained test completes whole round trips until at least 30 seconds per scene have elapsed. Native uses the browser DPR up to WebGL limits and 12 megapixels. Results display the actual buffer size. GPU timer readings require EXT_disjoint_timer_query_webgl2, and unsupported or invalid readings are left blank. Buffer estimates count visible attributes, indices and textures. The image cache estimate covers decoded pixels retained by the playback window. Neither estimate is total process memory. Fresh asset test uses a new query string on the app and data URLs, which does not clear OS, shader or CDN caches.

Space Age gallery and changer

Open the cabinet and press either arrow to teleport between designs. COLOR operates the filament carriage. Play demo enters the workshop, advances a frame, changes the filament, returns to the first selection and exits. The camera remains on the final Cinema I pose during both mechanical operations. The frame and photograph dissolve in the same coordinate system. Surface particles converge into a shared orbit at the midpoint before reforming on the next model. Filament color is computed on the model at the carriage height. Sound is synthesized locally on opt-in. Reduced motion skips the transport. The Metrics test measures entrance and exit only.

The default opens directly in the gallery. The first still matches the final film frame. Use #diner for the wide view, or OUT from the orbit. OPEN, Gallery and G restore the orbit. Drag vertically, flick, scroll or tap a frame to slide it into place. The arrow keys also step through the collection. Space Age opens the live collection scene. Drag to rotate the model, then try the three print keys and the photo slide. Print guide shows the selected design and any top-band color override. BACK returns to the orbit and OUT returns to the booth with the selection intact. Select the displayed frame for the close-up, or press COLOR to start the filament carriage. The close-up retains the teleport transition.

Run node satellites.mjs after changing full-resolution meshes. Each orbiting frame references a subset of the original vertex and normal buffers. The displayed model uses the full geometry. Run node verify.mjs for mesh bounds, camera, motion, film and asset checks.

/plan.html is a private design review. Use the scene picker or tap the booth. The miniature illustrates proposed locations and camera positions. It uses representative parts for layout only. Rebuild it separately with esbuild plan.js --bundle --minify --outfile=dist/plan.js. Only the review route loads that bundle.

spools.mjs numbers exact colors in order of first use after applying the current preview override. Keep one row per print stage even when an earlier reel is reused.

## Orbital Diner · visitor build

Use bash launch.sh from this checkout with the parent esbuild installation. Run node verify.mjs after changes. The entry is dist/index.html. diner.js owns navigation, preferences, the contact sheet, photo crop and guide. cinema-live.js and portrait.js reuse one WebGL canvas. The all-frames entry at /#all defers WebGL. The other routes are #about, #detail, #photo, #color, #bench, #layers, #back, #casting, #assembly, #care and #diner. Supply ?frame=3&lang=en before the fragment. The review switcher is /compare.html. /previous.html uses the frozen v17 renderer and /previous-lite.html. The old main.js and gallery.js are historical, do not bundle them over dist/app.js.

Run node relief.mjs after regenerating the preview meshes to rebuild contact sheet material maps. Keep Palette.md aligned with development/shared-backs/space-age/Palette.md in obartra/instax-mini-frames. The production kit builder tools/production_kits.py uses this table. R08 is 150 for these kits. Do not substitute the studio pilot recipe. The lighting and meshes are visual aids only. The production downloads remain on GitHub Pages. Rebuild the rear mesh with python back.py Back.3mf from development/shared-backs/standard. Run python casting.py to extract the casting views from dist/cast.zip, the original website/casting/Gravity-Casting-Kit.zip. The brand palette samples follow tools/filaments.html. Shared URLs include colors and the route. Uploaded images stay in memory.
