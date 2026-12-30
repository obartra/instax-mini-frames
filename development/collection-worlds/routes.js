export const names=['Space Age','Greco-Roman','Catalan balconies','Brutalist','Rococo','Kumiko']
const pages=[
 ['Front door and galleries',[
 ['Home','/','Choose a collection. Keep downloads and assembly directly accessible.'],
 ...['Space Age','Greco-Roman','Catalan balconies','Brutalist','Rococo','Kumiko'].map((n,i)=>[n,['/space-age/','/greco-roman/','/mediterranean-balconies/','/brutalist/','/rococo/','/kumiko/'][i],['15 shapes. Compare photo masks and layer changes.','8 entrances. Inspect relief and photo orientation.','8 façades. Compare open, closed and exploded views.','10 structures. Check cantilevers and shadows from the side.','8 carvings with their own detail pages.','8 lattices. Inspect the border and the pattern.'][i]])]],
 ['Plan, make and care',[
 ['Filaments','/filaments/','Choose a brand or enter owned colors. Compare mappings, missing spools and shopping options.'],
 ['Downloads','/downloads/','Filter by collection and printer. Choose a single kit or a collection.'],
 ['Assembly and care','/guide/','Supplies, photo channel, printing, assembly, changing photos and questions.'],
 ['Casting','/casting/','Choose the shared back and get the mold files or illustrated guide.'],
 ['Casting steps','/casting/guide.html','Prepare the two mold halves, pour, close and finish.'],
 ['Credits','/license/','Design, code, artwork and reuse terms.']]],
 ['3D studio and guides',[
 ['World selector','/studio/','Enter a world, browse its gallery, inspect a frame or open the spool cabinet.'],
 ['Studio planner','/studio/planner.html','Edit part colors and preview the shelf across designs. Shares a job with the filament planner.'],
 ['Space Age cabin','/studio/cabin.html','Earlier diner and jukebox experience. Keep the working controls in the new workshop.'],
 ['Workshop guides','/studio/journeys.html','Choose a making lesson, inspect steps and consult the short notes.'],
 ['Tour','/studio/tour.html','Compare one photo across the collection.'],
 ['Interiors','/studio/interiors.html','Inspect the workshop environments. Keep as a review tool.']]],
 ['Rococo details and redirects',['acanthus-gallery','botanical-garland','canted-octagon','cushion-cartouche','floral-corners','landscape-oval','portrait-oval','segmental-arch'].map(slug=>[slug.replaceAll('-',' '),'/rococo/frames/'+slug+'/','Keep /frames/'+slug+'/ as a redirect. Preserve direct entry and return to the selected carving.'])],
 ['Review builds and aliases',[
 ['Earlier studies','before.html · orbit.html · space.html · through.html','Comparison builds in the reviewed workshop export. Keep them outside the visitor navigation.'],
 ['Private workshop','/ · /#gallery','Current Cinema I prototype, gallery, field guide and performance tests.'],
 ['Earlier prototypes','/original.html · /cinema-v1.html','Retain as references. Old-cuts and carousel links resolve to their respective comparisons.'],
 ['Design review','/atlas.html','This page. Use it to review the route inventory, flows and art direction.']]]
]
export function map(){
 return '<div class="path"><span>Worlds</span><span>Collection</span><span>Frame</span><span>Workshop</span><span>Kit</span></div><h2>What exists today</h2>'+pages.map(([title,rows],i)=>'<details '+(!i?'open':'')+'><summary>'+title+'<span>'+rows.length+'</span></summary>'+rows.map(([name,path,note])=>'<div class="line"><h3>'+name+'</h3><code>'+path+'</code><p>'+note+'</p></div>').join('')+'</details>').join('')+'<h2>One home for shared tasks</h2><div class="line"><h3>Collection</h3><em>Gallery and guide</em><p>All designs together. Show the photo crop and one shared guide. Keep dimensions and print settings behind the selected piece.</p></div><div class="line"><h3>Workshop</h3><em>Color and make</em><p>One shelf for owned filaments. One recipe per frame. One kit picker for both a single piece and the collection.</p></div><div class="line"><h3>Return</h3><em>Reverse the last move</em><p>Restore the exact gallery position, design, crop, colors and time of day. Direct links land on the same object.</p></div><p class="endnote">Inventory from the workshop source at 1f23e30 and its local export. Generated studio routes are listed separately. This is a source review, not a live link check.</p>'
}
export const worlds=[
 ['The orbital diner','The frame dissolves into a point of light. The next one forms around it.','Jukebox','A selector opens the rack. A filament carriage sweeps over the top color band.',
 'Compare the 15 frames with the same picture. Show the whole print on request.','Use the arrow keys to teleport between shapes. Tap to nudge or drag to turn. The camera stays still.','Keep the original PLA bands. Match each distinct spool once, preview substitutions across all 15, then override individual bands.','Use the selected kit’s layer schedule. Apollo Egg needs its own shell settings.','Seat the back, check its channel and slide the print through the indicated edge.'],
 ['The sea temple','A stone portal turns into the sun. Its shadow travels across the mouldings.','The mason’s bench','A low sidelight picks out the relief. Separate the façade and back along the viewing axis.',
 'Walk the colonnade. Compare eight silhouettes and entry directions.','Turn the portal to see the mouldings in profile. Reveal the photo mask.','Try one matte stone color. Compare the same spool on all eight façades.','Choose a single design or the set. Keep original dimensions and consult its support settings.','Dry-fit the shared back, then follow the marked loading edge.'],
 ['The street','The façade swings into view. Pick a window to enter its own room.','The window table','Each of the eight façades opens onto a different worktable. Inspect the hardware from the side.',
 'Browse eight square façades. Compare shutters, awnings and railings with the same photo.','Move from street to the selected interior. Show open, closed and side views where applicable.','Assign plaster, iron, tile and wood separately. Preview shared spools before changing an individual part.','Use the selected balcony’s parts list. Isolate the wall, rail, pivots, awning and trim that belong to this model.','Dry-fit the moving leaves and check their travel before bonding. For fixed designs, follow the awning or blind sequence instead.'],
 ['The concrete hall','A slab slides into a shaft of light. Turn it to read the recess in shadow.','The casting table','A grazing lamp reveals the grain. Isolate the shared back to choose a printed or cast version.',
 'Compare ten structures in the same shaft of light.','Turn one slab from front to edge to compare overhangs and window depth.','Start with one stone gray. Preview another opaque material across the collection.','Choose the front kit and print the back, or open the shared back casting guide.','Check the channel and magnet recesses. Keep the image opening clear as the back seats.'],
 ['The silk salon','The frame turns under chandelier light. Gold relief catches the light around a white mat.','The gilding bench','Follow the edge of the ornament to its color change. The mat stays in the front.',
 'Pass eight carvings along a picture rail. Keep the individual detail links.','Inspect the relief under raking light, then compare the picture opening and mat.','Start with antique gold and white. Edit them independently or try one spool.','Print the integrated mat and carving together. Use the kit’s change point, then print the back separately.','Check the entry edge. Segmental Arch loads at the top and Canted Octagon at the left.'],
 ['The lantern room','A lattice turns slowly across the light. Fine lines cast a second pattern.','The joiner’s bench','A lantern traces the difference between the base and the raised lattice.',
 'Compare eight patterns against the same photograph.','Tilt the lattice to separate the border from the raised pattern. Return to front to judge the crop.','Use one spool or assign contrasting colors to the base and lattice.','Preview the single layer change for a two-color front. Print the back separately.','Protect the narrow ribs during assembly. Test the photo path before bonding.']
]
export function flow(i,data){
 const w=worlds[i],f=data[i]
 const stages=['Browse','Inspect','Plan colors','Make','Assemble']
 const exits=['Remember the gallery position.','Save the design and view. Back returns to its place.','Undo or restore originals. Share the collection plan.','Choose a printer profile or portable kit. Keep the recipe with the files.','Change the photo, choose another design or return to the world.']
 return '<div class="path"><span>'+names[i]+'</span><span>'+f.items.length+' designs</span><span>'+w[2]+'</span></div>'+stages.map((s,k)=>'<div class="line"><em>'+s+'</em><p>'+w[k+4]+'</p><p>'+exits[k]+'</p></div>').join('')+
 '<details><summary>Shared routes</summary>'+[
 ['Whole set','Pick a collection, preview every design, check what you own, choose the full set or a subset and download.'],
 ['My spools','Add brand colors or hex values. Compare one or two spools, flag lost contrast, then see what an extra spool changes.'],
 ['One frame','Use a saved plan or start from defaults. Change one part, undo, reset or share. Keep other pieces unchanged.'],
 ['Back and magnets','Choose print or casting. Show the channel, magnet pockets and loading edge. Offer the illustrated guide alongside the motion.'],
 ['Return later','Reopen a shared link or saved look. Restore the selected frame, shelf, time of day and position.'],
 ['Accessible route','Offer still views, keyboard selection, printable notes and direct downloads without requiring motion or WebGL.']
 ].map(([n,t])=>'<div class="line"><em>'+n+'</em><p>'+t+'</p></div>').join('')+'</details><div class="walk" style="margin-top:24px"><button style="background:#ffe3b8;color:#2b190d" id="view">See in 3D</button><a href="https://obartra.github.io/instax-mini-frames/'+f.id+'/">Collection</a></div>'
}
