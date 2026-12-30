# Building a collection world

**When Os says “let’s create another collection”, start here.** Read the request, inspect the current build, then bring back a proposed world with the few choices that affect its identity or construction. The visitor already knows how to use the other rooms. Preserve that knowledge.

Use this document for current decisions. [Build history](WORLD-HISTORY.md) preserves experiments, measurements, source assets and older recipes. Historical approaches can contradict the current rules. When a new instruction changes a rule, update the rule and its checks in the same change.

[Production recipes](#production-recipes) cover gallery gestures, Meshy printer housings, assembly variants, 3D destinations and mobile asset checks.

## Start a collection

**Before extending the registry**, compare the settings at the same gallery stop in day and night. When the setting is undecided, show three plausible interpretations plus one original alternative. Record the selection and assumptions in a brief like [Greco-Roman](greco/BRIEF.md). Decide which views need modeled parallax, where a registered prelit elevation will work, and which physical samples are still missing.

**Check capacity before adding art.** Register one world and count all other destinations, including aliases only once. Trace placement, hit testing, preview warmup, departures and return routes in every host. Look for fixed counts in the actual geometry and projected buttons. The fifth room needed a fourth plinth, a second projected target above the airlock and two lintel positions. Adding another JSON row alone cannot create these spaces. Run the route matrix and check every new trip both ways. Treat the printed list as a checklist, never evidence of browser coverage.


### 1. Find the answers we already have

- Read the latest brief, references, catalogue, production notes, [palette](Palette.md) and [finish guides](Finish-guides.md). Identify the frame keys, hero piece, print orientation, front parts, compatible back, photographs, colour choices and actual downloads. Distinguish an approved printable design from an idea.
- Walk one current room with comparable interactions and another with comparable architecture. Check their narrowest phone view in both themes. Record the current camera route, transfer cost and slowest visible interaction as a baseline.
- Decide whether the request adds a frame, a finish or an entire navigable collection. Only a new world needs a new entrance, shelf destination and reciprocal routes. Search the shared implementation table below before making assets.
- Write down known decisions, reversible defaults and real unknowns. Keep existing preferences settled. If a direction is delegated, choose it and state the assumption. Keep working on independent pieces while an essential decision is open.

### 2. Ask one short round of creative questions

Use this as a menu. Ask only unanswered questions whose answers would change the design, cost or build. Offer a recommendation with a concrete alternative. Show a sketch or paired reference when words are ambiguous. A specific request can answer several rows.

| Decision | Question for Os | What to bring to the conversation |
| --- | --- | --- |
| Identity | Where are we, what era is it, and which details would make it feel wrong? | Two distinct settings grounded in the frames, with real references, materials and one silhouette each. |
| Collection title | What should the name evoke, and is there a spelling, script or emblem to preserve? | If the name and direction are settled, design from those. Otherwise show two short candidates and a phone-size lettering study over the actual scene. |
| First impression | What should we recognize from across the room, and what should stay a surprise until we enter? | The open miniature at phone size, a landmark and the object that can fill the screen. |
| Movement | What should it feel like to enter, and where should we end up looking? | A path with eye height, speed, a physical crossing, first unobstructed view and hero frame. Recommend a route from the setting. |
| Place and light | What should change after dark? Is there a view, activity or quiet moment worth protecting? | The same view in daylight and at night. Identify the practical light sources, sightlines and one optional piece of life. |
| Collection | Which pieces lead, how are they displayed, and which choices can the visitor make? | The actual inventory, hero, default colours, unusual orientations and any unresolved product decisions. |
| Photos | Whose snapshots belong here, and what moments would they keep? | Propose an original set for the place and period. Show actual crops through one narrow and one wide frame. Ask about specific subjects only if undecided. |
| Frame colours | Which materials define this collection, and what would someone here use to choose them? | Show the in-room control at phone size, three pairings on the same frame and a mapping from each visible material to a printable part or finish. |
| Making | Which processes are real for this collection? How should the room teach them? | Supported print and assembly sequence, distinctive finishes, shared tools and a local way to present steps. Flag an untested physical process separately. |
| Printer and miniature | Which details should tie the machine and miniature to the room? | Propose a housing around the shared mechanics and a recognisable 3D silhouette. Bring the proposed source, reuse plan and cost. |
| Scope | Is there a particular proof you want to see before we invest in detailed assets? | Recommend an inexpensive moving prototype. Identify any external cost or publication change that requires a decision. |

Do not ask again whether to support per-frame photo replacement and restore, rotating every enlarged frame, phone gestures, light and dark themes, reciprocal navigation, physical assembly, loading recovery or a seamless entry. These are defaults. If Os asks for a surprise, propose the whole direction and proceed within the authorized scope.

### 3. Record a short brief in the collection’s project notes

Keep this current as choices change. Preserve what Os chose separately from implementation assumptions. Avoid a new approval round for routine work.

| Brief field | What to record |
| --- | --- |
| Identity | Name, real references, place and period, emotional tone, hero, exclusions |
| Title | Approved spelling, lettering reference, motif and its source, light and dark treatments, navigation label and asset path |
| Two visual states | Day and night lighting, key materials, protected views, foreground and background depth |
| Journey | Miniature silhouette → approach → solid covering surface → first matching frame → interior landing → inspection → workshop → return |
| Floor plan | Scale, eye height, free-look arcs, meaningful stops, entrances and usable gesture areas |
| Making | Catalogue and file references, real parts, assembly order, supported finishes and any unverified idea |
| Reuse | Shared module or asset, existing pattern to follow, original local work and the reason for any exception |
| Delivery | Proof requested, open decisions, baseline build and phone, route and failure checks, evidence and known gaps |

**Worked example from Kumiko.** The torii and low water establish Japan at shelf scale. Save the house and tree for the approach. Match the torii and lake horizon in the opening shot. Keep the eye above the water and low until the grass. Dismantle the gate in pieces, assemble the house, grow the tree and keep bank flowers present from the start. Combine the entrance and destinations so the window stays a view. Reuse the printer mechanics and back-to-front bonding sequence. Give the bench cedar finishes and its own instructions. A new world inherits the reveal, the sightline rule and the manufacturing logic. It gets its own landmark and story.

### Example of a first reply for an undecided setting

> For Catalan Balconies, I’d start in the street looking up at ironwork and tiled shutters, then pass through one balcony into its room. I’d keep the printing mechanics we already have and put the instructions on ceramic plaques. Would you prefer a lived-in apartment or an architect’s studio? That choice determines where the frames hang and how we reach the workbench.

Treat this proposal as an example until Os chooses a direction. If the setting is already decided, skip the question and show the next unresolved choice.

## Register the room and prove the crossing

1. Register the collection once in `dist/worlds.json`. Include entry aliases, title control, picker target and logical stops. Use `others` in `study/room-plan.mjs` to exclude the host, including aliases. The registry drives test discovery. Add native renderer adapters and verify each direction. A registry row alone does not put a miniature on every shelf.
2. Keep the circular interaction even for rectangular architecture. Use a continuous unwrapped bearing, named stops and the shortest path to the title’s picker. Let a swipe continue through the wrap point. Test a second title tap, keyboard navigation, empty space beside the enlarged frame, and returning to the same bench chapter.
3. Match the silhouette to the destination. Brutalist uses a chamfered concrete miniature with a lit stair and an asymmetric arch. Preserve real openings and disable backdrop filters on hit targets. New hosts register a unique title selector and dispatch `world-picker` with `detail.visible` on entry and exit. Check the default destination slot against the other objects on both orientations. Keep the host and other destinations rendered until the selected world completely covers them. Never scale the iframe or fade the background.

   For the casting hall, vary silhouette, screen position and actual camera depth. All profiles need a broad flat sole. Level pitch before impact. Accelerate through the drop, stop within the last few percent and hold the landing without rebound or sliding. Use a short local dust puff at the joint. Avoid a full-screen effect, physics simulation and persistent particle systems. Hold the projection fixed. The solid cores overlap from 2.22 to 2.35 seconds. Switch at 2.28 under verified opaque coverage only. Wait on the wall for late assets, then move the same pieces into the building. Test projected coverage with `node island/check-cast.mjs`, inspect every frame from each host and check for intrusions through the workbench, including during close-ups.
4. Verify the transition geometry and every tap target in portrait and landscape. Use `island/check-cast.mjs` for the packed index bounds, wall budget and coverage proof. Repeat with actual frames and both themes. Shared `study/visit.mjs` handles direct station and courtyard flights. Use the existing torii lens for Kumiko.
5. For this room the idle preview is capped at 180,000 pixels and the active renderer at 1,550,000. On screens over 720 CSS pixels on both axes, a settled single-frame inspection may use up to 3,500,000 pixels. Restore the room budget on exit. The ten view meshes total 121,216 triangles under the 150,000 wall limit. Rebuild with `node brutalist/decode.cjs` then `blender -b -t 3 -P brutalist/pack.py`. Keep production files separate. These limits do not establish device frame rate. Profile on a phone before claiming parity. Keep retired unreferenced module pairs in `louvre/legacy` outside the deployment.

## Decide what to reuse

Classify each feature before writing code. When the same behavior is needed twice, look for one implementation with small inputs for the differences. Extend an existing module where practical. Record a specific constraint if a renderer needs a local implementation.

### A. Reuse the implementation

| Owner | What it supplies | What the new world provides |
| --- | --- | --- |
| `island/theme.html` and `louvre/connect.py` | Shared light and dark preference, control, keyboard and cross-document updates | Register the entry page. Bind the local lighting response. Day means light and night means dark. Keep picker placement, focus, touch area and keyboard behavior consistent. |
| `dist/orb-motion.js` | Selected-object approach, bounded animation clock, projection and handoff helpers | A small adapter for the local renderer, a projected anchor, the covering landmark and destination camera. Use one entry path per destination across all origins. |
| `dist/study/workshop.mjs` and `louvre/workshop.py` | Printer toolhead, drive, adhesive applicator, paths and common instructions | Supply renderer constructors, mounting coordinates, dimensions, materials and local controls. Check the existing machine and assets before commissioning anything. |
| `dist/study/surfaces.mjs` | Shared finish properties, contact shading and light response | Select a palette and calibrate the actual surfaces under both lighting states. |
| `dist/study/instant.mjs` and `instant.css` | Photo selection, camera, crop, development, commit, cancellation and reset | Import `editFilm`, load the stylesheet in each entry page and supply the actual texture, stable frame owner, slot orientation, exchange and gallery refresh. |
| Catalogue, printable files and production notes | Product identity, physical parts, units, photo crop, permissible material combinations and downloads | Use the same selected part and colours in the gallery, inspection, workshop, editor and downloads. Check exceptions against actual geometry. |

### B. Follow the same behavior with local staging

| Pattern to preserve | Freedom in the new setting | Regression to catch |
| --- | --- | --- |
| Continuous inspection and return | A museum display, floating mount or joinery fixture | Originals move, a second copy flashes, an empty area traps scrolling, or close resets the view. |
| Free travel around a room | Floor plan and camera easing | Doors or scenery force an extra stop, a turn reverses at the seam, or a button is needed to leave a normal room. |
| One anchored miniature per other world | Position, support, reflection and lighting | The current world links to itself, a second image appears in a reflection, a neighbour draws on top, or the hit area drifts off axis. |
| Progressive arrival | The physical entrance, local assembly and guest behavior | An unfinished room appears, an object pops in, a late load consumes the motion, or the parent room leaks through. |
| One real making sequence | Plaque, hologram, cabinet, bench, machine housing and special finish | The art implies the wrong two parts bond, tools miss the surface or the instructions contradict the selected kit. |

### C. Design for this collection alone

Choose the architecture, historical cues, silhouette, colour language, mood, signature view, camera choreography, ornaments, finishing techniques and understated character moments. The Louvre pyramid belongs beyond the salon window. The alien belongs in the diner. The occasional koi belongs in Kumiko. Decide what serves the new world before adding a mascot, animation, mechanism or stop.

## Build in this order

Each row names the earliest evidence that can settle the decision. Share it when the brief calls for review. Otherwise use it for internal verification and proceed. Avoid spending on finished assets before the problematic view or action works.

| Stage | Produce | Move on when |
| --- | --- | --- |
| 1. Brief and inventory | The short brief, reference views, real kit and reuse choices | We know what is distinct, what is inherited and what still needs an answer. |
| 2. Layout | A measured blockout with hero, gallery, bench, view, shelf and a [title study](#design-the-collection-title) | A thumb can travel both ways without getting trapped. Every important sightline works in portrait and landscape. |
| 3. Crossing prototype | A phone-sized moving test from an existing world into the new one and back | Review the full approach one frame at a time. At least one submitted frame completely hides the departure room before revealing the new background. |
| 4. Representative slice | One finished frame, one inspection, one tool action, return, same-angle day and night renders | The photo leads, lighting reads correctly, controls work and the tool hits the right material. Compare performance with the baseline. |
| 5. Complete collection | All designs, finishes, colour choices, downloads, reciprocal links, local environmental detail and recovery paths | All pieces use the verified pattern. Every older collection can enter the new one. |
| 6. Review and release | Route matrix, device results, visual evidence and regression checks | Critical failures are corrected and retested. State what remains unverified. Keep the existing audience and release instructions. |

## Keep corrections from recurring

For every correction, classify the cause before changing the implementation.

1. **Shared implementation.** Fix the owner once, add a failing example where feasible and rerun every consumer. A toolhead contact error belongs in shared mechanics if the geometry is wrong across worlds.
2. **Shared experience.** Write the observable rule here and test it across implementations. A complaint about seeing the previous ceiling through the new sky applies to every route, even when only one screenshot was supplied.
3. **Local art or product choice.** Record the decision with that world and keep its specific visual test. Separately extract the transferable lesson. Kumiko’s exact grass height is local. Matching the camera rise to physical terrain is transferable.
4. **Open experiment.** Keep speculation separate from defaults. Real washi is a production experiment until prototyped. The current guide still shows a printed face joined to the back.

Update the active instruction where someone will look for it. Remove contradictory steps, keep the old evidence in history, and record the smallest test that would have caught the issue. For a visual defect include the source, destination, angle, theme, viewport and first bad frame. Replay the original case and at least one other relevant route. Preserve the reason for an exception so the next collection does not inherit it accidentally.


## Shared behavior for every new world

Use this checklist before building the art and again before release. It supersedes earlier build notes wherever they describe a retired control or interaction. Keep the collection-specific atmosphere, imagery and camera choreography. Preserve the same actions across rooms.

| Visitor action | Expected result |
| --- | --- |
| Open a collection directly | Start in its normal view. Reserve inter-world flybys for deliberate orb selections. |
| Turn horizontally | The camera follows the finger continuously. Support both directions, a slow look between views, a decisive flick, wheel and keyboard. Wrap through 360° without reversing at a seam. |
| Look toward the entrance | Show the actual exterior framed by the opening. The camera stays inside. Allow passage past doors, visitors and trees without forcing a detour. |
| Look at the workshop | Place the printer and bench in their own bay. Swiping past the bench continues the turn. Use the instruction controls to advance steps. Preserve the design and progress on return. |
| Select a frame | Keep every wall original in place. Open the collection’s inspection treatment with a separate copy already inside it. Drag the copy to rotate in both axes. Close in place. |
| Find another world | Offer every other live collection once. Omit the current collection from the scene, hit tests and keyboard order. Clicking or tapping the collection title always brings the visitor to the collection picker. Repeating the action keeps the picker in view. Keep the theme on arrival. A visible X belongs to a dismissible detail, never to an entire world or a routine flight. Provide retry and return on a real failure. |
| Change theme | Start with the selected theme before loading assets. Preserve it across the parent, destination and return trip. A URL override must not rewrite the saved preference. Animate local light sources and shadows according to the scene. Keep the selected frame readable and test reversal during dusk. |

### Plan the room as a loop

**Permanent controls rule for every collection.** Never show a replay button, a replay icon, an entrance restart, a Gallery button or a previous / location / next bar. Do not substitute a renamed control. Keep the collection title as the route to the other worlds. Use swipes, scrolling and keyboard navigation to move around the room. Keep chapter selection inside the workshop and frame rotation on the enlarged object. Tap outside or press Escape to return from inspection.

**Snap at every station.** Register each bearing once. A deliberate short swipe must settle at the adjacent stop even when it begins over a frame or destination. A tap must still select that object. A small accidental movement settles in place. Test both directions across the wrap, every stop, a drag starting over a tile, wheel input and arrow keys. A swipe must never activate the tile underneath it or reset the room to its first stop.

**Grid and detail.** The gallery grid has no selected frame. Show only collection downloads there. Never mark the current or last viewed frame with a badge, outline or pressed state. Keep keyboard focus visible. Open the individual view on activation and offer frame-specific actions there. Highlight the physical object with a subtle lift, light and contact shadow. Avoid rectangular hover outlines. Ease from the selected wall position to inspection and reverse that movement on dismissal. Respect reduced motion. Load fine surface detail only for the selected object and release it on exit. For Brutalist regenerate the ten 896 px close-ups with `node brutalist/bake-room.mjs --detail`.

**Check every mounted print.** Review the lower rows at night against the wall. Keep display lighting and corner shading out of workshop materials. Calculate clearance from the scaled rear of the assembled frame to the wall. Keep contact shadows behind the backing. Verify each photo through its actual aperture at rest, on hover and enlarged, including the deepest reliefs on wide screens and on both sides of layout breakpoints. Check both themes. A successful texture load alone cannot detect wall occlusion.

**Keep the flight continuous in every host.** Tie background motion to submitted frames. Stop rendering hidden scenery while entering another world. On sustained slow turns, reduce the moving drawing buffer and recover full detail at rest. Provide a touch counterpart to the long courtyard flight’s Escape shortcut, outside the inert gallery. Keep a lit landmark on the Brutalist blocks without opening a gap during the change of scene. Prepare preview art as the room loads. Project miniatures from the same anchors as their plinths throughout turns and drags. Enable taps at the stop. On hover change the camera angle or use successive rendered angles with real parallax. Start the approach from that pose. Maintain forward motion during a cold load and match speed at the handoff. Keep adjacent worlds loaded until covered. When a separate layer cannot depth-test, move it out of the sightline before overlap and restore it on cancellation. Never leave a torii, cube or hit area on top of the selected destination. Clear the incoming room’s own picker layers before its first live draw and suppress projection during boarding, including cached returns. Check every source and destination on phone and desktop in both themes. Scrub the turn, hover, tap, slow wait, full coverage and first live frames. Test a 6.5 second delay, cancellation and retry.

**Give each miniature feedback.** Load the shared motion code before any deferred consumer or portal module. Check cold and cached loads with the registry returning before the motion script. Show the destination name on hover and keyboard focus, then clear it during travel. Use OrbMotion.watch on the fixed hit target. Lift and turn the miniature gently toward the pointer. Let its own details respond, such as mist shifting around the gate or light catching the stairs. Apply OrbMotion.accent only while drawing a 3D preview and restore the pose before picking or starting the flight. Keep the iframe and camera fixed. Check pointer edges, keyboard focus, touch press and cancellation. A single tap still enters. Use light alone with reduced motion. Stop requesting feedback frames once settled. Verify clearance at maximum lift and tilt in each layout.

**Keep interactive scenery clear.** Before placing a world, mark doors, windows, Easter eggs, moving characters, and every active control in both orientations. Leave the entire feature and its hit area open. Check the visible silhouette and transparent tap targets separately. In Space Age keep every destination above the airlock, its visitor windows and the photo tube. Hide frame downloads at that stop. Size each destination to its own clear space. Include the Torii roof, moving mist and koi in its bounds. Reduce the model and its matching tap area together instead of masking the scenery. In Kumiko use a row on the lintel in portrait and the side bays on wide screens. Leave the open doorway and lake clear. In Rococo use the paneling to the left of the window and keep the courtyard, shutters and cat targets accessible. In Brutalist and Greco-Roman reserve one dedicated plinth per other world. Capture every picker in portrait and landscape for review. Test a real tap on each feature, including a cold load and after changing theme. Recheck the approach, settled pose and exit whenever adding a destination.

**Picker readiness.** Project each destination during the turn, starting on the same frame as its neighbors. Never wait for the camera to settle to request a preview. Crop the idle target to the object, preserve projection when entering and never enlarge the iframe. For Brutalist, bake both themes from the actual entry camera with `CHROMIUM=/path/to/chromium python brutalist/bake-picker.py` after geometry, light or slot changes. Test a cold cache with a delayed world response, theme change and tap during loading. Inspect staircase edges and compare the first live pose with the preloaded image.

**Recover from interrupted trips.** Only the latest selection may enter. Keep preview readiness separate from permission to enter. Exercise the following in both themes with real inputs.

- Delay the Greco-Roman preview. Select it, then Brutalist. Release the preview while the Brutalist gallery is still loading. Return and select Greco-Roman again. It must enter on that click without a second readiness event.
- Block a casting preview script, restore the connection after timeout and select it again. A missing poster must leave a visible destination. Stall a gallery asset after preview activation. Return must be available after 6.5 seconds, before the host disappears. A direct casting page offers Reload instead. Truncate a frame file once and retry. Count one target and one model per design.
- On direct trips from a casting room or Kumiko to the salon or diner, press Escape during loading and let the old request finish. Check focus and sibling positions. Repeat with the delayed Return control. A failure message from an unrelated frame must have no effect.
- In Kumiko, delay the tree scan beyond terrain readiness. Check that every fallback spray starts at its own growing twig. Interrupt the phone movie after movement begins. Offer Return or a live retry. Never treat a stalled decoder as arrival. Switch apps for five seconds and return. A deliberate door hold or background pause must not cause a failure.
- In a casting workshop, pause mid-layer and change orientation. The cut plane must still meet the print head. In Greco-Roman, hold the pointer still and verify the workshop panel stays visible. Drag six pixels in either direction and check it disappears on the first moving frame. Release a short drag and verify the panel returns with the same chapter, progress and play state. Complete a swipe and check it stays hidden at the next stop. During frame inspection, compare an off-frame tap, swipe and system cancellation. Only a tap should dismiss back to the same wall.

Start with a visitor standing at one eye point. Draw a circle around that point on the floor plan and mark the directions that matter. The circle describes the turn. The walls can follow the architecture of the story. Block out the room with a real perspective camera, floor, ceiling, openings, foreground occluders and coarse depth before adding surface detail.

| Decision | Default | When to vary it |
| --- | --- | --- |
| Where to stop | Gallery, workshop and entrance with the other collections. Keep the same order when turning right and reverse it when turning left. | Give a large collection a separate overview and single-piece display when both need space. A view, visitor or window can pass between stops. |
| Where to look | Keep a common eye height and a continuous full turn. Place anchors at measured bearings. Check the last to first turn in both directions. | Use a short local move for inspection or bench work. Return to the same selection and bearing. |
| What needs depth | Model the frames, printer, tools, miniature worlds and anything crossed, touched or seen from several angles. | Bake distant scenery and lighting where parallax is small. A circular room like Space Age suits a station. A rectangular salon or timber house can use the same controls. |
| How to grow | Start with one bay, a second bay around a corner and the route back. Use the existing editor, theme, inspection keys, workshop mechanics and orb motion. | Add a second camera rig or renderer only after a measured failure of the simpler plan. Avoid running a second room while idle. |

For a new room, record each stop's bearing, visual landmark, active controls and entry and exit behavior in the brief. Include one daylight and one night view from the narrowest phone and the widest desktop. Test one slow lap, a fast reversal across the seam and a title jump during return from inspection. A visible, enabled title must accept the first tap. At the picker, Escape returns to the gallery. On an enlarged frame, Shift plus the arrow keys rotates the object and Home faces it forward. Keep typing and native range controls isolated from room navigation. Save the active design, method and step when leaving the workbench, including via the title.

### Review the room in motion

1. Mark the frame wall, bench, open sightline and shelf on a measured floor plan. Walk the entire loop in a plain model before commissioning assets. Check the spaces between views. A centre column, hanging light, reflection plane or near clipping plane can obscure the printer or an orb. Test wide landscape and narrow portrait.
2. Fit every frame, photo, mat and colour choice to the catalogue. Validate the worker and fallback with the same units. Load the hero image first and reserve space for late pieces. Give updates a local motion, such as simultaneous teleports in the diner or hanging a frame in the salon.
3. Plan the workshop alongside the room. Adapt the shared machine to the collection. Source only missing local parts, simplify them and load detail on approach. Keep the print, casting where applicable, finishing and assembly instructions tied to the chosen kit. Check nozzle and brush contact, recessed glue channels, masking and peeling, assembly order and photo clearance from several angles.
4. Render miniature and destination from the same set. Prepare the active theme early. Keep one target anchored while the room and neighbours show camera movement. Test a long wait, then join moving views at a matching landmark, heading, exposure and speed. Gate the first indoor sightline on painted art. Stage secondary assets and visitors later. Use sections 3 and 4 for the handoff.
5. Test two full laps in both directions, interrupt a turn, reverse through the seam, inspect a frame, return to its printer, then change theme, resize and visit every other live collection. Verify opening views do not vanish when indoor culling starts. Stop reflection passes when the exterior is occluded.
6. Record the complete cold route and the return on touch, desktop and available hardware. Compare a 30 fps camera scrub with actual presentation under CPU and network throttling. Review individual frames at every seam. Document time to first changed pixels, longest gap, gallery readiness, transfer sizes, failures, retries and coverage limits. Reproduce reported regressions as tests and update this checklist when a fix generalizes.

## 1. Plan the setting and aperture

1. Choose a real architectural reference and a viewpoint. Gather views of the facade, room, fixtures, surfaces and shadows from compatible angles. Record source, rights, scale, camera height, horizon, light direction and focal length. Match day and night to one projection.
2. Block out the floor, openings, neighboring rooms, station positions, table and camera in metres. Mark which way the print enters, the front surface and the contact plane. Convert millimetres once at the model boundary. Keep a diagram or coordinates with the asset.
3. Render the miniature from the shelf camera. Give it a real passage into the destination. Rococo uses its existing window, with the opening courtyard shot mapped only to the glass. Keep glazing bars, depth and occlusion. Check that exterior landmarks remain outside.
4. Save the first full-size camera pose and render it for the miniature in both lighting states. Compare the pane, the expanding portal and the first live frame side by side. Match the horizon, bearing, exposure and projected landmark size. Check narrow portrait and wide landscape crops.

## 2. Make a convincing room on a phone

- Prototype one finished bay. Put geometry where a moving camera reveals depth, such as jambs, moldings, recesses, sills, hinges and raised ornament. Avoid overlapping surfaces. Align UVs to edges, add mipmaps, and inspect rooflines in motion for shimmer. Keep a continuous surface behind every opening.
- For generated assets, review the source render first. Simplify a copy, preserve silhouette and openings, bake texture detail, then compare it at shelf distance and in close-up. Check normals, scale, UV seams, material names, pivot, rigs and clips. Keep the original and a repeatable export recipe.
- Match texture color space, roughness, reflected light and contact shadows. Compare the same camera in both light and dark themes, plus dusk when the room supports it. Warm interior fixtures should illuminate nearby surfaces. Dim reflective labels at night. Keep one room and coordinate the light sources that exist there. In a windowless room use luminaires and their bounce. Reverse the transition mid-flight to catch jumps.
- Verify decoded pixels and the alpha opening. Test a corrupt image, transparent decode, opaque window, context restore and app resume. Provide a small independent reserve. In Rococo, the phone uploads checked pixels and reuses a wall texture on opposing sides. See `louvre/wall-texture.js` and `louvre/twilight.js`.

### Match a reference at every camera stop

Use this process for new rooms and substantial revisions. Repeat it after a correction to the look or motion.

1. **Freeze the comparison.** Record build, viewport, pixel ratio, theme, selected frame, finishes, camera pose and time. Capture each settled stop in light and dark mode, including the operating printer. Keep the same lens and crop. Also capture halfway between stops. If the source is a frame from a renderer, identify it as such and check the result in the browser separately.
2. **Make a target.** Give ImageGen the same-angle captures. Keep the architecture, count and positions of the frames, photo subjects, cutouts, tools and destinations fixed. Ask for one physical light source for each visible pool of light, grounded objects, tactile surfaces and a coherent exposure. Reject invented controls, changed proportions, obstructed openings or an extra window. A generated redesign is a lighting and material reference. Keep the live photos, hit regions, moving mechanisms and orbitable geometry.
3. **Decide what must move.** Model silhouettes, reveals, openings, parallax, moving belts, print head, cable and parts. Put fine hardware detail on the corresponding faces with UVs. Bake shallow cavities, fixed contact shadows and blurred reflections of fixed lights on the receiving surface. Keep highlights from moving tools local to the tool. Avoid attaching a wall shadow to the spinning inspection mesh or reflecting a moving object in a static texture.
4. **Compare again.** Make one sheet per theme. Show the previous build, approved target and new build in that order. Use identical columns for the stops. Check the objects at full resolution, then scrub every frame of the turn. Look for light leaks, missing surfaces, texture seams, hovering feet, black halos, repeated highlights, clipping and shadows that move with the camera. Recheck extreme aspect ratios, daylight legibility and the darkest exposure.
5. **Measure before accepting.** Compare the same frames, repeated in alternating build order, after warming textures and shader programs. Record median and p95 separately for stops, turns and the active printer. Report the device, resolution, sample count, actual draw calls, triangles and texture bytes when available. Compare cold load separately. A software render can catch regressions but cannot certify phone frame rate. Test touch and sustained frame pacing on a physical phone before claiming parity. Keep a record of remaining differences and change this checklist when a correction applies across collections.

**Brutalist implementation.** The windowless triangular room has three 120° stops, in order gallery, workshop and picker. Day uses broad ceiling panels. Night uses narrow amber pools with local bed lighting. The room has no interior sunlight. The floor suggests blurred fixture reflections and does not mirror the moving worlds. Preserve that distinction when changing lights. Bind fixed finishes to receiving surfaces and batch stationary opaque meshes within each bay. Keep responsive tiles, transparent surfaces, lamps and moving parts independent.

After rebuilding the ten fronts or changing the casting relief, run `node brutalist/bake-room.mjs` from the project root with ImageMagick available. The bake uses the same negative as mould playback. It produces a five-by-two relief atlas, one padded contact mask and two finish maps with separate strips for the floor, plinths, worktop and recessed support. Keep plate UVs, catalogue order and index count in sync. Reuse the maps across all frames. Run `node island/check-foundry.mjs`, `node island/check-cast.mjs`, `python check-worlds.py` and `python check-worlds.py --matrix`. Inspect all ten frames, rotate one away from the wall, change finish, run both making routes and return to the gallery. The cast and print steps must keep their own materials.

## 3. Load in the order the visitor sees things

| Moment | Prepare | Keep off the critical path |
| --- | --- | --- |
| First paint | Inline collection mark, animated detail, accessible status, small posters for every orb | Large meshes, unselected destinations |
| Shelf in view | Decode the posters, align pick targets, prepare the relevant miniature when appropriate | Running a second visible animation loop. Limit warm-up to one likely destination, skip it on constrained connections |
| Tap | Start motion and fetch destination code, textured exterior and first visible frame together | Workshop, visitors, remaining gallery |
| Exterior | Draw one coherent textured shot, use the same hero pose for poster and mesh, prepare the room while flying | Background enhancements and offscreen reflections |
| Room | Decode remaining portraits in batches, animate newcomers in, load alternate lighting before blending | Visitors until idle, print and casting details until needed |

Use network traces and decoded memory together. An RGBA texture needs roughly width × height × 4 bytes before mipmaps. Reference file sizes in build 203 are about 151 KiB for the salon miniature, 95 KiB for its first frame, 694 KiB for the remaining seven and 1.7 MiB for the station. These are comparison points, not download targets. Inspect transfer sizes on a cold load.

## 4. Direct the camera through the transition

1. **Register the room.** Add its page to the theme integration in `louvre/connect.py`. Supply a unique collection title, direct URL, workshop link, source and destination handlers, day and night miniatures and an offline reserve. Alias pages count once. Add the destination to every existing room and vice versa. Verify each visual, touch and keyboard target.
2. **Plan the crossing early.** Mark the shelf pose, largest close-up, last source frame and first destination frame. Identify a solid surface that can fill even the corners of tall and wide screens. Prototype it before finishing textures. Keep the miniature’s silhouette open. No enclosing sphere, sky disk or duplicate reflected target.
3. **Move on tap.** Preload while the selected miniature reacts, turns and approaches. Use `OrbMotion.start` and the shared pose. The 1.08 s approach is a timing reference. Test both isolated stalls and sustained slow rendering against the destination timeout. Keep an isolated stall bounded to 40 ms of approach motion. After three consecutive intervals over 50 ms, let the approach advance by up to 120 ms per submitted frame until cadence recovers. Preserve the final pose and the option to return. Never stop on a centered portrait before beginning a second zoom. Carry sideways displacement, bank and forward velocity across readiness, even if loading runs late. Use one smooth approach. Keep tap feedback in forward travel. Never stack a wobble, pulsing scale, alternating roll and sideways sway. Track the direction of rotation as well as speed. Use a single sweep into the destination angle. Keep moving through the handoff. Scrub the counter and alien in Space Age for a stall or reversal as the live camera takes over, and compare frame displacement before and after the join. Keep the room and iframe at native size. Preserve the anchor, depth order and camera-facing projection. Restore temporary transforms even on interruption.
4. **Hide the old room with geometry.** Build the destination vista into the miniature. Submit at least one fully covered frame before removing the source. Inspect all four corners, alpha holes and reflections. A transparent window can still show the wrong wall. Never use a dissolve, feathered reveal, expanding circle, black flash or whole-page zoom to hide the change. Inspect without motion blur before adding any.
5. **Match the cameras.** Use the actual first destination pose to render the close-up. Align a landmark’s centre, projected size, direction, apparent speed, exposure and lighting across the change. Hold back the incoming image until a textured frame is ready. Drive both cameras from the same bounded clock. Waiting for shaders, a network response or a hidden tab must not advance travel.
6. **Land, interrupt and return.** Continue gentle movement while waiting, then resume from the displayed pose. Delay the first indoor sightline until the hero is painted. Keep the room usable after a failed texture, cancelled trip, retry, context restoration or background resume. Restore navigation, focus and selected state. Reduced motion skips the flight. A direct visit or restored workshop has its own entry.
7. **Try the third-room case.** The active room can be an iframe inside a different collection. Test returning to the parent and entering a third room. Only the chosen source and destination can be visible. Check picking, temporary render order and stale callbacks again on repeat visits.

### Current examples and local exceptions

| Destination | What covers the old room | What happens next | Where to verify |
| --- | --- | --- | --- |
| Space Age | The actual ship grows beyond the screen diagonal. Close portholes over the departure room. | Keep the projected counter and alien aligned. Track lateral travel across the join, since zoom alone can conceal a stationary camera in numeric tests. Use one inward turn all the way from the hull to the gallery. Measure both camera azimuth and heading, plus projected scale. A zoom followed by a corrective pan fails even if the radius never stops changing. Match the last miniature perspective, whether baked or live. Keep the visitor in frame through the glance, blink and wide-eyed reaction. Check that the head tracks the lens before it passes and the gallery comes up without popping. Run the camera checks for portrait and landscape. At 402 × 662 and DPR 3, exercise the live sky turn from 74% through landing. Require no exceptions, a continuous bearing into 268° and entering=false. Run `louvre/check-boarding.mjs` on the pinned module. | `dist/study/counter.js`, `dist/study/view.js`, `louvre/bake-station.py`, `louvre/bake-turn.py` |
| Rococo | The salon wall fills the view before the casements open. Survey the arch in the same coordinates used for the glass. | Continue into the courtyard, past the pyramid, then through the actual window. Check both wall thickness and sightline. | `louvre/salon-orb.js`, `louvre/orb.js`, `louvre/arrival.js` |
| Kumiko | Register the gate roof, posts and waterline at skim(0). Start at water level with the real lake already visible between the near posts. Pass through the gate without ever looking down on the island. Use the same eye height from both host rooms. | Stay above the lake. Dismantle the gate in parts, grow the tree and assemble the house. Stay low until the grass and rise without stretching the flight. | `dist/island-orb.js`, `dist/island.js`, `island/bake-waterline.py`, `island/bake-flight.py` |

For Kumiko, run `CHROMIUM=/path/to/chromium python island/bake-waterline.py` after changing the lake or gate. It renders both themes from the live first pose and the physical torii mesh. Keep a rounded submerged volume under the lake with directional light, pale caustics and a deep lower edge. A flat reflective ellipse loses the depth cue. Bake asymmetric mist with `island/threshold-depth.js`. Wrap the posts with a wider bank behind the gate and thinner wisps crossing in front at different heights. Pack both into a single themed image and move them slowly at different speeds. Use compositor transforms on the shelf. On tap, carry the same positions through the existing approach clock. Never restart drift on tap or disturb the gate camera. Keep reduced motion still and skip the atlas for data saver. Compare the shelf and entry with the previous version on a narrow viewport, check taps at different drift phases, confirm the mist clears the screen before handoff and check that return visits leave no duplicate layers. Leave the gate opening and waterline clear. Mist belongs to the miniature and travels out of frame with the posts. Never use a fog overlay to conceal the handoff. The near posts and their reflection frame the real view from the shelf onward. Keep the distant torii, waterline and mountain ridges registered. The foreground moves faster than the distant shore. Maintain forward movement, clear all four corners and move the reflection below the frame before handing over. Match the destination field of view on phones and wide screens. Never tilt overhead, zoom back out, grow the ocean, animate the horizon, add mountains during entry or change background opacity. Check at native size for seams above the lintel, under the feet and across the reflected beam. Compare the final pixels with the movie and live camera. Keep the fish lightweight and the house and tree reserved for assembly. If a proposed crossing fails, capture the exact frames from both origins that demonstrate why.

## 5. Design the interactions around the objects

- Keep the collection name prominent. A small animated motif can communicate loading. Use the title to return to the orbs, swatches for collection colors, and the physical printer for the workshop. Keep the bottom of the room clear. Test swipes, wheel, keyboard and focus after dismissing each dialog.
- Give the grid stable hit targets. Only the single frame should spin freely. A gesture that begins outside it should travel to the next wall. Allow passage past doors without snapping to them. Test pointer cancellation and a change of orientation.
- Keep the current frame and its two filament choices across the wall, workbench, color editor and download. Assign the ornament, mat and structural backing separately. Inspect the outline around fine leaves against dark and light backgrounds. Fit both paper and frame through the entire insertion path.
- Give each collection its own way to introduce late items. Space Age starts both jukebox teleports together. Rococo hangs a frame with a settling motion. Check the first and last frame of each replacement for accidental pops.

### Choose frame materials inside the room

Every collection needs an in-world way to discover and change its frame colours. Place a recognizable sample of the current combination near the gallery. Echo it beside the enlarged frame. Keep the day and night switch separate. Lighting changes how a finish looks, never the selected colour.

1. **Start with the object.** Use a prop that belongs in the setting. Show a short action label such as “Materials” until the purpose is clear. Provide a named keyboard and touch control with a visible focus ring, a target at least 44 CSS pixels square, and a selected state conveyed by shape or text as well as colour. Leave the frame and surrounding travel gestures usable.
2. **Share selection rules.** Use a collection palette and optional overrides keyed by design ID. Open the collection controls from the wall and the individual controls from inspection. Name the scope before applying. Preview on the real frame, offer coordinated combinations first, then let visitors change each independent material. Support cancel, undo and reset. Resetting one frame restores inheritance. Changing the collection preserves individual overrides unless the visitor explicitly clears them. Preserve custom photos throughout.
3. **Map choices to real parts.** Record which parts share a spool and which finishes are applied afterward. Avoid promising a separate colour for parts printed together. Keep the wall, close-up, printer, assembly and export instructions consistent. Identify simulated materials, distinguish a preview from a verified filament match and explain any limits on colour data in downloads.
4. **Protect the phone budget.** Share geometry and textures. Isolate mutable material settings for an edited frame so neighbouring frames stay unchanged. Update the preview on input and release temporary resources on close. Check both lighting states with the same selection.

**Shared tray.** Use `dist/study/materials.mjs` for collection defaults and per-design overrides. Give each world its own storage key, part names, sample colours and coordinated pairs. Supply a render callback that refreshes both the wall and a prepared kit. Test an override, change the collection, cancel a preview, undo, then restore inheritance. Verify the photo survives. Space Age and Rococo keep their own editor skins.

**Kumiko.** The lattice sample opens Nara (cedar and ivory), Mist (cypress and mist blue) or Sakura (walnut and blush), with independent wood and washi controls. These are printed colours. Glue joins the finished front to the standard back. Real paper remains an experiment.

**Casting collections.** Default both the collection download and the individual design to mold files. Keep a reversible switch to direct frame printing. Verify all 18 designs in both directions on mobile and desktop. For all eight Greco-Roman designs, lead with printing the silicone mold box and master for the undercuts, then casting in plaster or mineral stone and printing Back-Flat. Use the Greco-Roman workshop as the reference for a flexible negative made from a printed master. Never present the printed box as a mold ready to fill with cement or plaster.

**Brutalist.** Cast, Kiln and Signal control the relief and separate back. The graphite dual-spool printer uses the shared single-front bench, bed origin and live station scale. Keep the nozzle, layer clip and head light registered during resize. Show the machine, then the bed, then the mould with the whole stream and jug in view. Open on mold printing. Offer “Print frame instead” and reset to the first step on either switch. Read the undercut flag in the casting catalog whenever a design changes. For B01, B02, B03, B05 and B06, print the open TPU 95A cavity directly. For the other five, print the PLA mold box base and wall before printing the selected master and making a silicone mold. Keep the photo opening solid in the negative. Show removal of the master only on the silicone route. Show the progressive fill with fine lightweight cement, cure, release and fit checks, then print Back-Flat. Check a cured swatch before suggesting optional cement-compatible charcoal pigment. Keep pigment separate from filament selection. Continue with the shared three magnets, adhesive path, joining and insertion. Preserve the cast finish through assembly. Run `node island/check-foundry.mjs` for all ten apertures and both routes. The visual negative is illustrative. Validate the thinnest rib, undercuts, weight, shrinkage, release, bond and fit on physical samples before specifying mix ratios or cure times.

**Animate theme changes in every room.** The stored day or night preference is the destination. Use one reversible clock for the visible sky, ambient light, water, warm fixtures, reflections and the icon. In an outdoor view, move the sun down and the moon up on arcs. Remove baked celestial bodies from the animated sky and check every opening in a single shot for duplicates. In a windowless room, use the fixture sequence and reflected light. Keep the stored preference on initial load. Honor reduced motion and do not restart the room, printer or camera. Test a reversal partway through, and capture 0%, 25%, dusk, 75% and the endpoint from the same camera. Judge the actual pixels as well as the control state.

**Greco-Roman.** Use the same engine as Brutalist for stops, gestures, detail view, material selection, printing and casting. Keep the gate and architecture in `greco/bath.mjs`, the sky in `greco/sky.mjs` and both water surfaces in `greco/water.mjs`. Check the last closed-door frame at the widest aspect and the first open frame on a tall phone. The doors must cover all four corners before releasing the source. Track the jambs until they clear the lens. Check the pool through the opening, below the quay and under the printer. An open worktop mesh needs a replacement top even when a room omits the baked texture.

**Greco-Roman joins.** End the fresco and workshop at solid jambs. Crop the painted artwork to the inset mosaic and marine frieze. Build the piers, cornice and vault as geometry. Maintain a dry route between the pool coping and each workstation. Leave the side bays open to the same sea. Avoid painted windows, clipped fountains and architectural images wrapped around shafts. Inspect the joins from both sides at eye level, zoom in on column capitals and bases, and check each bench foot against the paving in both themes. Check the bearings at 79° and 161° for clearance from the workshop piers. Align the contact shadows to the square plinths. Look straight up through the oculus and inspect the whole drum for gaps between coffers. A small panorama alone can hide a gap or a texture seam.

**Greco-Roman stone.** Keep material shading in `greco/stone.mjs`. Reuse the pool’s column bearings and sky beam for the paving shadows and reflection directions. At low viewing angles, inspect the bay, then each workshop pier. Shadows must meet the feet and fall away from the luminous disc. Check that they fade during the changeover. Preserve the contact shading at dusk. Use more polish on the pool coping than on the porous walking surface. Check mineral veins on the flutes at full size and avoid large, repeated marks. Reflections, bounced light and transmission at thin marble edges are local approximations.

**Greco-Roman atmosphere.** Share the water clock and one repeating cloud map between the open bay and oculus. Keep the distant haze behind the boats. Let the nearer wisps rise outside the parapet and drift toward the sea. Preserve clear gaps around the sails, preserve the distant lights and check that cloud edges stay off the mountain. Inspect both views at noon, twilight and night. Reduced motion must freeze the drift. Use that clock for reflected pool light and thermal mist too. Check the oculus shaft from below, keep the gallery clear at eye level and confine the indoor mist to the pool. At night the mosaic must remain visible through the vapour.

**Greco-Roman mobile checks.** Swipe through both sides of the picker on a cold cache, then reverse midway. All four previews should enter gradually with the camera, including the two DOM overlays. Keep the cover visible while the second renderer starts. Submit at most one drag update per display frame and restore the resting resolution after settling. Compare the horizon at noon, dusk and night. Fade the distant waves and glints into the same haze as the sky and check the wet contact line at the pool wall.

**Greco-Roman water.** Reserve the panoramic image for the distant land and sky. Model the sea and the boats together. Keep each boat to three material batches. Pin the linen to its yard and use the water clock for cloth movement and stern lanterns. Follow each hull past a column in both directions. Its waterline must rise with the swell, its wake must trail the stern and its reflection must break across ripples. Check the bay at a low angle. Wave crests should lift and pitch the hulls, with highlights following the slope. Lay the pool coping and paving in concentric courses with staggered joints. Keep the bright moving network of refracted light visible over the submerged tiles. Check that reflections follow the position of the columns and break with the ripples. Tilt down over the pool and check that the submerged mosaic meets the side wall and shifts with viewing angle. Reverse the theme halfway through sunset. Both highlights should fade as the disc disappears and track it on return. Repeat with reduced motion and verify that the water and boats stay still between interactions.

For every new frame set derive the grid from catalogue length and aspect. Verify the mounted front and back separately using the design’s exact stock offset and loading edge. Run `python greco/verify.py` for the eight openings. Verify insertion and rotation with an asymmetric photo. Use the shared film editor and check reset. The palette controls the preview. A physical finish still needs a test casting.

## 6. Choreograph the workshop

Use `dist/study/workshop.mjs` for the toolhead, its drive, the glue applicator, bead paths and common instructions. Supply the scene’s own renderer classes, materials and fixture heights. Keep local finishes, step controls and camera choreography in the collection. See `dist/cedar-bench.js` and the two bundle adapters in `louvre/workshop.py`. Run `python -B louvre/connect.py` after updating the salon or diner bundles. Check the imports in the fingerprinted output.

In Kumiko the ivory field and cedar lattice form a single printed front. Trace the adhesive on the separate back and lower the whole front onto it. Keep adhesive off the slot. Verify all eight variants with `node island/check-bench.mjs` and run the Louvre glue, gilding and press checks.

1. Watch real examples of the process and note contact, force, dwell, material change and release. Use the selected frame geometry throughout. Put machinery, tools, molds and assembly space on distinct parts of a continuous bench. Pan between them without swapping props under the camera.
2. Align the printer bed, tool head, spools and display. Put the directions on a readable physical plaque. Verify face angle, mounting, screw depth, percentage alignment and nighttime glare. Test casting as the first selected route as well as a switch from printing.
3. Derive nozzle, brush and tape paths from actual surface coordinates. Test the tool tip and deposited material separately. The glue used to hang in the air because the back used signed height values. Check edge distances, openings and springs on every variant. Lift between passes.
4. For gilding, follow the real mat contour, overlap tape strips, prime, apply size, lay leaf in overlapping pieces, press into relief, peel tissue, brush excess away, seal as appropriate and remove tape in reverse order. Bend bristles at contact. Vary torn edges, flake timing and adhesion. Avoid a straight wipe. Keep process timings distinct from animation duration.
5. Compute every pose from step and local time. Scrub forward and backward across each boundary, jump directly to the final operation and repeat after changing the design. Compare against sequential playback. Use `louvre/bench.js`, `press.js`, `gilding.js`, `check-glue.mjs` and `check-gilding.mjs` as examples.

## Production recipes

Use these at layout, before commissioning models, then again with the shipped build. Record the responsible source module and the output path once per asset. Give every collection its own printer housing and one reusable 3D destination model. Keep the mechanism, gestures and navigation rules shared.

### Design the collection title

**Never add a subtitle to a collection.** The title shows the collection name alone. Keep setting names, taglines, translations and secondary lines off the title artwork, loading screen, picker and gallery. A mark may accompany the name. Give the picker action its own accessible description. Check every title at phone and desktop widths in both themes.

1. **Name the collection.** Preserve an established name and capitalization in the catalogue, browser title and accessible label. For an unnamed world, generate short candidates from the defining craft, place or period. Say them aloud, check them against the other collections and recommend the one visitors can remember. Confirm unfamiliar language with a reliable reference before using it.
2. **Draw two directions at actual size.** Start with the objects in the scene. Borrow stroke shape, proportions or a joint from one of them. Try lettering alone and one version with a meaningful mark. Compare both over the busiest and quietest backdrops. Choose the simplest design that still identifies the collection when the rest of the scene is cropped away. Avoid generic placeholder fonts, ornamental scripts unrelated to the craft and invented characters.
3. **Make the artwork local and the behavior shared.** Space Age uses a swept chrome badge, Rococo a gilded inscription, Kumiko a six-part lattice seal and tapered capitals, and Brutalist a heavy black sign with a signal-orange bar. In `dist/island.html`, the inline vector changes from dark ink outdoors to ivory on timber and at night. Reuse the title button, theme state and route to the other worlds. Leave each collection its own artwork. Keep the name out of the 3D scene and preserve the opening and inspection visibility rules.
4. **Use the whole title as the collection picker shortcut.** In every world, make the lettering and emblem one native button. Clicking, tapping or pressing Enter or Space on the focused title moves directly to the same orb view reached by ordinary navigation. Show every other live collection once and leave the choice to the visitor. Keep the current theme and selection. Activating the title again stays at the picker. Use a count-free accessible description such as “Choose another collection”. Respect reduced motion.
5. **Ship a small, legible asset.** Keep editable paths or a high-resolution master. Prefer inline SVG for flat geometry, with explicit proportions and a text alternative. For textured lettering, optimize the alpha image and inspect it at phone pixel density. Avoid a new font download, continuous animation or render pass for a static title. Record asset weight and source.
6. **Verify the title in context.** Capture daylight, night, the entrance, gallery and workshop. Check contrast at the theme change and safe-area clearance on a 320 px phone, landscape and desktop. Keep the interactive area at least 44 × 44 CSS pixels. Test tap, keyboard focus and activation, disabled states, and a swipe immediately outside the title. Save the selected treatment and the reason in the brief.

### Show all frames, inspect one and return

1. **Start with the catalogue.** Lay out every design in a readable wall, grid or equivalent physical arrangement. Reach the overview through ordinary travel without a hidden button. Fit the full set or make every row reachable. Check the visible IDs against the catalogue for omissions, duplicates and placeholders. Allow a visitor to pass straight through.
2. **Select by tapping or clicking the piece.** Bring the selected design smoothly into an unobstructed single view. Keep the display in place. Reuse its mesh and materials where possible, isolating mutable transforms and colour overrides. Preserve scroll position, camera pose, selected ID and palette. Never rotate the entire wall.
3. **Every individually viewed frame rotates.** Drag across the object to inspect front, relief, edges and back by touch or mouse. Provide keyboard rotation and a way to restore the front. Bind the gesture to where it started, capture only an intentional object drag and release on cancellation. Swiping beside the object continues the journey. A small finger movement during a tap must not fling the frame.
4. **Return along the same path.** Restore the exact viewing position and selection without a duplicate flash. Open the workshop from the individual view and verify that the same kit, back, colours and files arrive. Return through the gallery, select another design and repeat. Check every ID in both themes, including the first, last and unusual orientations. Record failures by ID.

### Choose and change the photographs

Review the whole wall as a photo editor before approving individual crops. For human subjects, include varied skin tones, ages, bodies and family structures. Give queer couples and older adults central, affectionate everyday moments. Avoid defaulting to young white heterosexual couples. Check actual openings with the prints in place, especially eyes, faces and gestures. Reserve the most obstructed openings for details or architecture. In Brutalist, use colour neighborhood photographs and angular compositions. Keep the same curation check for every new collection with people.

**Preserve Instax Mini proportions.** The complete sheet is 54 × 86 mm and the exposed image is 46 × 62 mm. Rotate both together for landscape, including the wide margin. Use the design’s stock offset and loading direction. Never approximate the paper with fixed pixel borders or add a floating duplicate to compensate for a narrow opening. Inspect the real aperture at phone and desktop sizes.

**Every collection uses instant colour film.** Apply `dist/study/film.mjs` once on decode for default prints, including preview and upgraded textures. The shared editor develops a custom crop once before insertion. Preserve the original source for reset. Use lifted cool shadows, warm highlights, slight exposure variation near the edges and fine static grain. Keep skin tones legible in day and night. Never filter the room, border or UI. Check the same print on the wall, enlarged, in the workshop and after a reset.

1. **Curate the set before building the wall.** Assign a default to every design ID. Space Age has midcentury Riviera snapshots, Rococo has painted court cats and Kumiko has Japanese travel and craft photographs. Keep the originals local and compressed. Check faces and details through the actual openings, including landscape slots with the wide border on either side. Use the same image and crop at every distance.
2. **Make every close-up interactive.** Drag the full-size object to see the back. At 180 degrees check for an opaque print reverse inside an open back. Keep the untrimmed stock aligned with the channel and move it with the image. A tap on the print or a visible Photo control opens the shared editor. Keep a keyboard route. A drag must never open the picker. While editing, arrows adjust the crop and Escape cancels only the editor. Closing returns to the same design and position.
3. **Develop and insert.** Let visitors choose a file or take a photo, pan, pinch, zoom, turn in quarter turns and choose again. On Use photo, develop the print from dark to full colour. Supply an exchange with duration, pose and dispose methods. Turn the frame, withdraw the old print through its real slot, insert the developed one and face front. Animate only the inspection copy. Reduced motion commits directly.
4. **Keep the original recoverable.** Key edits by the stable frame record if the model is rebuilt. Save the original texture source, repeat and offset through multiple replacements. A late detail download may upgrade the saved original without overwriting an edit. Restore original appears only on a changed frame and must recover its exact crop. Refresh the wall and close-up together. Preserve colours and other designs. Keep photos in memory in the current world only. Never upload them or include them in logs. Release object URLs, temporary geometry and textures on completion or cancellation.

### Build a collection printer

**Release check for every collection.** Commission a distinct textured Meshy chassis before presenting the printer for review. Primitive blockouts and a machine image pasted onto panels are layout aids only. Never ship them as a fallback. Reuse the working bed, carriage, cable, nozzle and print sequence. Keep the previous scene intact while loading the model. Record both Meshy tasks, source and packed hashes, counts and sizes. Register the real packet in the budget test and load it in the station test.

**Inspect the details before accepting the mesh.** Compare the raw model, reduced model and in-room light and dark captures at phone size. Inspect both upper corners against the reference. Inspect the bare housing with the moving assembly hidden before repairing any corner. In Kumiko the source contained a fixed head, rails and torn corner braces. Remove that whole assembly, extend the clean posts to the lid and preserve the live carriage as the only head. Mirroring a corner can duplicate broken geometry. Rotate the camera above and below the lid, inspect the unlit texture for painted shadows and check UVs across triangle interiors and edges. Remap continuous grain onto the lid and split normals at hard seams. Verify the empty carriage volume in the packed asset. Replay the first pass, middle layer and parked pose in light and dark. Check from a three-quarter angle too. Keep filament spools recognizable as ordinary hardware across collections. Match the reference reel size, round thin flanges, open hub, support, winding and filament colour. Avoid themed sculpture or solid discs. In Brutalist the room and chassis carry the style. Use the standard vented reel profile in `island/printer_repair.py` after reducing the housing to preserve round rims. Run `python island/printer_repair.py` to generate the shared rack. Keep the metal bracket and mounting foot separate from the wooden lid, with distinct edges and normals. The rack adds one draw call and uses no extra texture. Count all repairs in the shipped geometry and byte budget.

**Use the selected filament on every printer.** Start with the active design’s resolved palette, including its override. Apply those same colors to the windings and the printed layers. Never bake the filament color into the chassis. Keep metal, reel flanges and the room independent of the user’s choices. Verify both modes with distinctive non-default colors, then switch designs, reset, undo and reload. Check a slow initial load as well as changes after the printer is mounted.

**Trace the filament from reel to nozzle.** Map each print pass to a physical spool in order. Use `feedAngle` in `dist/study/workshop.mjs` to accumulate only the passes assigned to that spool. Drive it with print progress. Preserve the angle of every idle reel, even across a color change or a pause. Keep the axle and mount fixed. Route the colored strands to a fixed guide, then flex one strand to the actual moving head in local coordinates. Match the outgoing strand and the layer being deposited. Share geometry and reuse buffers on mobile.

**Check the motion in both themes.** Record the first layer, both sides of each material change, the back, and the parked head. Follow one spoke or witness mark frame by frame. Check for idle rotation, snapping back, a detached tip at carriage extremes and motion during casting or assembly. Test a repeated color and a one-color job. Run `node island/check-reels.mjs` and `python check-worlds.py`.

| World | Mapping |
|---|---|
| Space Age | The selected frame’s ordered recipe determines the distinct spools and any reuse. |
| Rococo | The first reel supplies the relief. The second supplies the base and back. |
| Kumiko | Left is wood for lattice and back. Right is washi for the first layer. |
| Brutalist | Use one centered reel when the front or master and back match. Otherwise use left for the front and right for the back. Casting finishes stay separate. |

Kumiko and Brutalist share `dist/garden/reels.bin` and `reels.mjs`. The shared rack adds 2,576 triangles and 42,364 bytes to the bare housings below. Check the combined budgets, 4,845 triangles and 143,022 bytes for Kumiko, 7,875 triangles and 254,918 bytes for Brutalist.

**Shared motion and source audit.** Register each world in `island/printers.json`. Download the textured Meshy GLB, count indexed triangles and match its base colour atlas to the runtime texture. Compare the decoded RGB images at 64 × 64, inspect the UV layout and record both hashes. Keep the source GLB outside the site. The legacy Meshy names for Space Age and Rococo describe the housing silhouette. Check the actual model and texture before replacing an asset.

| Collection | Meshy source triangles | Shipped triangles | Housing bytes including maps |
|---|---:|---:|---:|
| Space Age | 913,276 | 36,000 | 960,828 |
| Rococo | 2,245,420 | 15,716 | 396,818 |
| Kumiko | 12,500 | 2,269 | 100,658 |
| Brutalist | 48,000 | 5,299 | 212,554 |

Use `printSample`, `toolhead` and `drive` in `dist/study/workshop.mjs`. Space Age supplies cumulative travel from saved slicer paths. For geometry previews use `contourDriver` with the host vector class, bounds and phase progress. Rococo, Kumiko and Brutalist use this adapter. Only recalculate a section when the model or height changes. Keep the collection’s spool order and finishing steps local. A visual preview cannot serve as a printer instruction file.

Run `python check-worlds.py` including the motion and asset checks. Compare all eight browser views in one phone-format MP4 with light above dark, matched progress, the same camera for each pair, and the first and last layers visible. Check the head against the opening, reverse seek and replay. Decode the whole MP4 before delivery. Separately measure performance on physical phones.

**Workshop steps are shared.** Match Space Age and Rococo. Use a single readable panel for the selected method, numbered step and total, action title, instructions, overall progress, Prev, Pause or Play and Next or Done. Keep both manufacturing options visible when applicable. Distinguish the active option. Vary type, finish and lighting by collection. Never substitute a lone switch or float a slider over scenery. Verify contrast against the backing, 44 px buttons, keyboard operation, reduced motion, long instructions, seeking and changing methods. Keep the nozzle and the entire working area clear of the panel in portrait and landscape.

**Test the embedded entry before release.** Click the actual miniature from every other room. A direct room URL bypasses preview sizing. On the first submitted entrance frame, the cover frame, the settled gallery and after rotation, check that the canvas starts at the viewport origin, fills both axes and preserves the camera aspect. Reset preview CSS independently of the camera offset. An earlier camera update may already have cleared that offset. Run `island/check-brutalist-entry.py` with Playwright after camera, workshop or canvas changes.

**Audit the first approach.** Record the first scroll from the gallery with assets both cold and cached. Inspect every submitted frame from before the turn through the first layers. Preload the mechanism with the assembly hidden. Set the chapter pose before its first draw. Reject a finished part or photo flashing on the side bench, including when returning after assembly or switching designs. Run `python island/check-workshop-ui.py` with Playwright and Chromium for Brutalist. Set `CHROMIUM` to the browser executable to include this in `check-worlds.py`. Pass a screenshot directory to the standalone check to inspect the printer and pour in both themes. Repeat this audit for each new workshop.

**Brutalist reference.** See `brutalist/printer.json`. In a clean directory D save the textured GLB as `cast-printer.glb`. Run `python island/pack-landscape.py D --cast-printer`, then `blender -b -P island/reduce-garden.py -- --cast-printer D`, then repeat the first command. This seats the upper plate, preserves UV seams and reduces 48,000 triangles to 5,299 with one 1024 px WebP (212,554 bytes total). Keep the full PBR source outside the site. Check both themes from the side and at print height. A generated second plate hid the first layers even when the head moved correctly. Run `python island/check-printer.py` and `node island/check-foundry.mjs` to check the packet and bed clearance.


1. **Fit the mechanism first.** Block out the selected kit at scale, bed plane, two spool mounts, rail travel, nozzle clearance and camera space. Mark the full swept volume of the carriage and the visitor’s view of the first and last layers. Save a front and three-quarter reference. Resolve a blocked sightline before generating artwork.
2. **Create a new Meshy housing.** Use a styled render of that blockout as image input when proportions matter. A text brief works when exploring silhouettes. Example for Kumiko — “Compact open-front desktop 3D printer, pale cedar enclosure, precise dark metal joinery, clear rectangular working bay, unobstructed bed opening, empty side mounts, neutral studio light, three-quarter view. Exclude tools, spools, lettering, scenery and printed objects.” Change the materials and silhouette for each room. Inspect the untextured mesh from the back and above before texturing. Remove generated duplicates of working parts. Save reference, prompt, task IDs, textured GLB and export settings outside the deployed assets.
3. **Reduce and mount.** Follow the packaging recipe below. Check the reduced shell in the actual renderer at the bench. Align origin, scale, bed normal, rail limits, spool pivots and nozzle tip in one local coordinate system. Exercise all four bed corners and maximum print height. Reject a blocked opening, floating machine, clipped frame or visible second nozzle.
4. **Use one mechanism.** Mount `toolhead` and call `drive` from `dist/study/workshop.mjs` through the local adapter. Show the selected colours on the spools, home the head, trace the selected part at bed height, build successive layers beneath the tip, change material where the kit does, then park clear and reveal the finished part. Keep feed, nozzle, deposited geometry and progress on one clock. Preserve the active design through removal and assembly. A decorative housing or themed progress display must never change the print logic.
5. **Compare all rooms.** At the same progress points capture an empty bed, first pass, material change if applicable, final layer and parked head. Compare contact, order and completion across rooms. Scrub backwards, interrupt and change designs mid-step. Check that the old print disappears and each tool resets. Keep the visualization distinct from manufacturing toolpaths.

### Extend assembly for a particular kit

Build an ordered step list from the actual parts and production notes. For each step record prerequisites, part IDs, contact surface, tool and path, material before and after, completion pose, reverse or reset behavior, real dwell time and local explanation. Reuse `standardSteps` and `applicator` where the hardware matches. Insert special operations at the moment their surface is accessible. Keep a single source for the instructions and the scene order. Skip unsupported operations entirely.

| Kit | What the visitor should see | Check at the boundary |
| --- | --- | --- |
| Standard back | Seat magnets where specified, trace beads on the separate back rails, join the complete front, cure, then insert the photo | Open slot and springs stay clear. Seat pegs before pressing. |
| Rococo gilding | Protect the mat, prepare the ornament and apply leaf using the sequence in section 6 while the relief is accessible | Leaf adheres only to prepared relief. The finished surface persists into assembly. |
| Kumiko today | Print the simulated washi field and lattice as one front. Apply glue to the separate back | The field never peels off or receives an adhesive pass. |
| Kumiko with real washi, if adopted | Add a separate paper part and a distinct attachment step before closing the frame. Illustrate alignment, fastening and trimming in the order established by the tested sample | Verify paper clearance, wrinkles, edge lift and photo travel on a physical sample first. Keep this option out of current instructions until validated. |

### Build one navigable miniature per destination

1. **Design from the arrival shot backwards.** Pick the identifying silhouette, the opening or solid surface that will fill the screen and the first destination camera. Render the intended close view in both themes. At phone shelf size the silhouette should still identify the world. Keep the model open and dimensional, without a containing sphere.
2. **Choose a construction path.** Reuse simplified scene geometry when the architecture already exists. For an original sculptural miniature, compose a clean three-quarter render with visible depth and a plain background, generate a Meshy mesh from it, inspect all sides, repair the unseen rear and cut real openings before texturing. Use hand-built geometry for precise window reveals, water lips or hulls. A baked view can supply distant detail behind the geometry. Rotate the model to confirm parallax and inspect the nearest pass for blurry textures.
3. **Package once.** Share the destination mesh, materials and entry path across origins. Each host supplies an anchor, local lighting and hit target. Register the destination in every other collection and add all existing destinations in the new room. Exclude the current ID including URL aliases. Check both directions around the room for duplicate projections, stray reflections, distortion and incorrect hit areas.
4. **Rehearse the flight.** Keep every neighbouring miniature visible at its original position and opacity during preload and approach. Disable input only. Layer the approaching model in front so it occludes its neighbours naturally. Hide them only after full coverage, and restore them on cancellation. In Space Age, tap Rococo with a delayed courtyard and verify Kumiko through the window dive, including reduced motion. A transparent open dialog is not coverage. Use the shared tap response and preload. Move and turn the object until its geometry covers every corner. Continue through the matching destination camera according to section 4. Check the waterline, window jamb or station hull at full size. Reject an exterior fade, whole-page zoom, visible seam or a resolution jump. Test a delayed arrival as well as a warm return.

### Reduce, package and measure

Keep a clean master. Remove hidden interiors only after checking all reachable angles. Simplify a copy in stages, protecting silhouettes, UV seams, thin rails, hinge edges and openings. Bake small relief into maps, merge compatible static materials, instance repeated details and keep moving parts separate. Compare the reduced version with the master from the same shelf, approach and inspection cameras in both themes. Restore detail only where the comparison shows a loss.

**Reproducible Kumiko example.** The original 12,500-triangle printer GLB occupied 10,690,648 bytes. The shipped packet contains 2,269 triangles and a 768 × 768 WebP in 100,658 bytes. Treat these as a reference for a comparable housing. Set separate measured budgets for other models.

Use a disposable checkout and a fresh export folder containing only the matching `printer.glb`. The first pass writes an intermediate packet and extracts the mesh. Blender creates the reduced mesh. The second pass consumes it. A stale `printer-small.npz` will override a new export.

```sh
python island/pack-landscape.py EXPORT_DIR --printer
blender -b --factory-startup --python island/reduce-garden.py -- --printer EXPORT_DIR
python island/pack-landscape.py EXPORT_DIR --printer
python island/check-printer.py
```

These commands target Kumiko’s `dist/garden/printer.bin`. For another world parameterize the shared exporter and register its own output, loader and limits before running it. Check GLB primitives, buffer offsets, index width and texture bindings against the actual export. Likewise `louvre/pack-orb.py` assumes specific buffer positions and writes the salon model. Never run either recipe blindly on another model. Keep intermediate exports out of the web build.

For each asset log **source → shipped** triangles, vertices, transferred bytes, texture dimensions, decoded memory and draw calls. Check the network trace for duplicate URLs, repeated downloads and unused masters. Share decoded resources where the renderer permits. Load close detail only for the selected destination, ready before it becomes visible. Release abandoned loads and verify memory settles after repeated trips.

On the same phone, build settings and viewport, compare baseline and candidate over at least three repeat runs per theme. Measure cold and warm starts separately, scrolling the gallery, rotating one frame, printing and entering another world. Record median and p95 frame time, long stalls, time to first usable interaction and peak memory where available. Investigate repeatable regressions by phase. Reduce unseen geometry, texture cost or duplicate rendering first. Recheck the close-up after every change. Label simulator and desktop results separately and leave missing device measurements open.

## 7. Make visitors belong to the room

Load optional characters at idle. Use supplied animated meshes and match stride length to root travel. Start behind a real occluder. Reserve separate destinations across the room, leave paths between them, and plan a glance or reaction before a second character enters. Ground feet with contact shadows and consistent reflections. Check door intersections from both sides.

In Rococo only Squash trots. Suede should get a response from Squash. At night the cat passes first, then the guard investigates after a pause. Activate the lantern out of sight. These are scene-specific behaviors. Choose an equivalent small story for the next collection.

## 8. Verify before release

### Release checklist

- [ ] **Material selection.** Find the control without entering the workshop. Preview a collection pairing, override one frame, change the collection again, cancel a preview, undo and reset the individual frame. Verify the photo survives, other designs stay independent and the same choices reach the bench. Repeat across light and dark on mobile and desktop. Check rotation, scrolling and rendering cost while the picker is available.

- [ ] **Title to picker.** From each gallery and workshop where the title is active, tap the title on a phone and activate it by mouse and keyboard on desktop. In light and dark themes, verify the orb view shows every other live collection once and excludes the current one. Activate the title again and confirm the picker stays open. Choose each destination in turn and check the arrival theme against the route matrix.

- [ ] **Photos and rotation.** Run `MOTION=1 python island/check-photos.py` with Playwright and Chromium. Add each new room to the test. On a phone, check camera and file selection, cancellation, pinch, two replacements, closing and reopening, and Restore original. Compare the overview and both sides of the enlarged frame before and after. Rotate again after reset. Check neighbouring frames, portrait and landscape, reduced motion and both themes. Confirm photo edits send no requests.

- [ ] **Production recipes.** Attach a per-design rotation and return check, printer contact views, kit-specific assembly order, miniature turntable and source-to-shipped measurements. Verify all destinations from every host.
- [ ] **Collection title.** Verify the [title recipe](#design-the-collection-title) against the actual room. Check spelling, local lettering, visual contrast, safe areas, input and navigation to the other worlds in both themes.
- [ ] **Inventory and feel.** Match every frame, photo, colour, backing and download to the approved set. Review the same viewpoints in day and night, including a mid-transition reversal. Resolve an explicit URL choice, saved preference and system fallback in that order.
- [ ] **Routes.** Run `python check-worlds.py --matrix` to print the expected directed routes. Compare with the intended live collection list, including any new page. Test each row in both themes. Four worlds mean 12 directed trips and 24 themed cases. Include direct URLs, nested returns and the route that previously failed.
- [ ] **Motion.** Check actual tap response and normal playback, then scrub each submitted frame at the crossing. Look for an uncovered corner, doubled object, colour jump, backwards motion or sudden detail change. Review both ends of a cancelled trip.
- [ ] **Interaction.** Try a slow drag, flick, mouse wheel, keyboard, interrupted swipe, two laps both ways, off-frame scroll and a full inspection-to-workshop return. Check portrait, landscape, resize, safe areas and the narrowest button.
- [ ] **Making.** Follow one design from selection through printer, finish, bonding, cure and photo insertion. Scrub every boundary both ways. Test atypical designs, the back, slot and mechanism separately. Verify actual tool contact and preserve the original frame on the wall.
- [ ] **Recovery and cost.** Measure cold, warm, repeated and interrupted trips with the same baseline. Test delayed assets, unavailable assets, reduced motion, data saver and storage denial. Fix reproducible regressions before adding visual detail. Record devices and conditions that remain untested.
- [ ] **Review every transition frame before sharing.** Inspect a contact sheet of every source frame in every direction. Inspect weak spots at native size. Compare with the low Kumiko approach for detail. Reject a featureless blue field, smeared close-up, jump in framing, background leak or mid-flight pause. Run `python review-reel.py dist/orb-dives.mp4` for the 384 × 708 comparison format. Check the encoded file frame by frame for contrast, edges, blue coverage and duplicates. Separate replay frames and intentional endpoint holds from actual motion. Fix and recapture failed routes before delivery.
- [ ] **Station assets.** Run `CHROMIUM=/path/to/chromium python louvre/bake-turn.py` to render both themes from the station rig. Reuse the 48-view turn across hosts. Request the last 16 views at 608 px only on selection, skip the extra request on data saver, and verify the base strip still works when detail arrives late. Check for depth flicker on the counter at full resolution. Keep the near plane just outside the hull during distant shots, then reduce it for interior travel. Compare cold and warm frame times and memory on a phone.
- [ ] **Handoff.** Identify the tested revision. Supply a working private link, one stitched video of changed routes at normal speed and half speed, and paired day and night views when appearance changed. Label frame-stepped footage and omitted waits. Deliver the stitched MP4 as a direct file link. Skip player pages and embedded chat previews. Keep past links working across builds. Verify the file identity, media response, play and seek when signed in. A login page or a local decode alone cannot establish remote playback. Report unverified steps and include a separate saved-file fallback. Avoid relying on chat embeds. Record any new correction here before closing.

### Automated and browser checks

The three scripts under `review/` exercise shipped functions with simulated events, timing and network failure. They run in `check-worlds.py`. Their results cover logic only. For the [capture plan and remaining release gates](RELEASE-REVIEW.md), use fresh contexts, preserve failed cases and inspect the footage between stops.

See the [build 252 audit](ROOM-AUDIT.md) for the original three rooms’ stop order, what was exercised and the remaining device checks. Extend `room-matrix.html` and `check-layouts.py` for every additional room. The responsive run checks the first title tap after inspection, every other destination, theme reversal and the same workshop chapter on return. Run a separate full-motion test on hardware.

Edit source fragments and the unversioned page or modules. Regenerate pinned files with `python -B louvre/connect.py`. Never edit only a hashed copy. Rebuild the standalone Louvre preview with `python louvre/build.py --site-only` if that preview changed.

Use Python 3 with Pillow and Node.js. From the repository root run

```sh
python check-worlds.py
python check-worlds.py --matrix
git diff --check
```

The runner discovers the island and Louvre Node checks and runs the shared room, touch, study and alpha coverage checks. Add the new world’s suite to the runner when introducing its directory. The matrix lists expected journeys. It does not navigate them. Compare it with the visible targets, hit tests and actual arrival logs. A missing world in the matrix can indicate missing theme registration.

With Playwright installed and `CHROMIUM` pointing to the browser executable, run the relevant browser checks from the repository root.

```sh
python check-layouts.py
python island/check-launch.py
python island/check-stream.py
python island/check-portal.py
python island/check-scroll.py
python island/check-bays.py
```

Add equivalent tests for the new world. Cover camera direction and continuity, a deliberately late room, first-frame visibility, masks, real attachment coordinates, interrupted returns, toggling light twice, fallback textures and asset cleanup. Check generated output too. A working source module can still be absent from the pinned page.

| Run | Evidence to collect |
| --- | --- |
| Cold and warm round trips, three times each way | Tap to first motion, first textured shot, window crossing, interactive landing, requests, bytes and long tasks |
| Slow network, CPU throttling, then both | Separate download, decode, shader compile and draw time. Capture median and p95 frame interval, longest pause, draw calls, texture count and renderer dimensions |
| 390 × 844, 402 × 671, phone landscape and desktop | One screenshot each second plus samples immediately before, during and after each handoff. Compare horizon, parallax, contact, exposure and clipping |
| Physical iPhone Safari and in-app webview | Check first tap, horizontal gestures, safe areas, orientation, background and resume, repeated world changes, power saving and context restoration |
| Missing assets, reduced motion and data saving | Confirm no invisible destination, black room, locked dialog or automatic replay. Attempt retry and exit |
| Lighthouse mobile and desktop | Record build, route, cache state, throttling and report. Use a separate performance trace for gestures and flights |

Record failures with the exact scene, time, direction, device and reproduction steps. Compare against the previous build under the same conditions. A viewport simulation does not establish phone GPU performance. Distinguish measured results from planned tests. Keep source assets, unpublished work and necessary recovery copies. Remove disposable captures, generated duplicate archives and temporary checkouts after verification.


### Fifth room regression checks

Run `python check-worlds.py` and `python check-worlds.py --matrix`. With CHROMIUM set, the browser checks cover entries into both casting rooms and workshop first approaches. Inspect the screenshots in addition to the control bounds. Include the entire reel, its feed to the only moving head, the platen, all instruction controls and the first frame after switching methods. Scrub to the silicone and mineral pour stages separately. A successful step change cannot prove the camera framed the printer correctly.

Check the station as a physical place. In Greco-Roman the pool belongs in the gallery. The printer needs a continuous dry floor, worktop and masonry support. Inspect feet, trim, spool path, back wall and lamps at the closest camera in both themes. Mount shadows under their owners, never as permanent marks on the table. Visit an empty table, print, scrub to pour, scrub back, change method and return after leaving. No residual mold, finished frame or contact shadow may remain. In both casting rooms use a continuous liquid front following the cavity and a stream that meets the lip and pool. Review the first drop, partial fill and release. Never reveal a grid one cell at a time.

For the bath, inspect the hinged bronze panels at full size and the pool edge during opening. Do not let the pool render in front of closed leaves. Check boats in motion on both sides of the colonnade. Keep their motion inexpensive, pause when hidden, and disable it for reduced motion. Judge the shore at final camera magnification. A wide texture can still look blurry when cropped into a narrow opening.

For the Greco-Roman chassis, export the textured Meshy task in island/printers.json as tide-printer.glb. Run island/pack-landscape.py with the source directory and --tide-printer, then Blender with island/reduce-garden.py and arguments --tide-printer followed by that directory, then the same pack command. Calibrate the native platen before reduction only once. Verify the resulting budget with the reel attached. Recheck both narrow and wide framing whenever that asset changes.

### Inspect the space between stops

- Turn through 360° in increments of 20° or less in both themes, on portrait and landscape screens. Check the horizon, ceiling, floor, contacts and silhouette between stops as closely as the hero views. For circular rooms use one continuous floor and rim around the camera. Avoid overlapping wall ends, doubled columns, plinths over water and rectangular cutoffs. Trace every stream to a basin. Confirm each lamp has a mounting surface, each boat sits at the waterline and each shadow has a visible owner.
- Check an orb from the side, on hover and during the first half of departure. Adjacent worlds must move out of the flight path continuously and recover their original positions after cancellation. Check both the initial thumbnail and the moving geometry. Inspect the door surround, hinges and opening from the closest camera. At the workshop, inspect the scanned printer trim for stretched decoration and use fitted detail where needed.
- Scrub every construction sequence before the final materials conceal intermediate geometry. For Kumiko, inspect the bare trunk, first buds, open crown and reflection from the low waterline at desktop width and phone width. Buds must originate on connected branches. Never expose a fan of straight twigs, isolated triangles or pink cards. Run island/check-garden.mjs on the packed mesh after simplification.
- After changing the live flight, run island/bake-flight.py day night with CHROMIUM set. Inspect both encoded phone flights alongside the live scene, including 30 fps and WebM delivery. Check for still or black intervals, verify duration and update cache keys for both assets and loaders. A desktop fix alone leaves cached phone footage unchanged.

### Verify the layer and the destination

Use one projected coordinate system for the image and hit area of each destination. Test each pair of targets for overlap in CSS pixels after rotation and viewport changes, with a minimum 44 px touch area. A correct projected center alone cannot detect two orbs covering one another. Check longitudinal texture seams with mipmaps on, especially behind the picker at night.

On any printable solid, check the top surface at 10%, 50% and 90% of the layer sequence. A clipping plane can remove the entire top and leave only the sides. Height-field mold tooling can follow an immutable contour while the visible mesh stops at the nozzle. Confirm the photo aperture and the hollow wall remain open. Scrub backward, rotate the phone and repeat with the printer paused. Inspect the surface in a render as well as testing vertex heights.

Keep the evidence outside public/. Run review/render.py for doorway bounds and review/gallery.py for matched gallery captures, then review/tour.py for one continuous visit. Each takes an empty output directory and a baseline public directory. Check every saved image for failed loads and every route result for the expected destination and theme. Do not compare recorded software rendering times against a phone budget.

### Match assembly to the download

Validate the hardware in the back's local coordinates for every design and method. Trace each magnet to a pocket ring, check its depth, and sample the entire glue path against the mating rail. Portrait orientation alone cannot determine the loading edge. Use the actual stock offset and inspect both top and bottom entry. Switching to a flat casting back must change the mesh, pocket locations, applicator height and instructions together. Run `python3 review/pack-back.py --check` against the repository download after any casting kit change. Never modify printable geometry to match a demonstration.
