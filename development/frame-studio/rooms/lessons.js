// One set of step IDs powers the workshop, browser history and the index.
function makeLessons(frame,edge,wide){
 const {key,family,recipe}=frame,items=[];
 let chapter='At the bench';
 function step(id,title,scene,action,body,materials,ref='',tool=null){
  items.push({id,title,scene,action,body,materials,ref,tool,chapter})
 }
 const tile=family==='mediterranean-balconies',roc=family==='rococo',space=family==='space-age';
 const side=edge||'the entry edge shown in the kit';
 const border=wide?'the '+wide:'the side shown in the kit';
 const invitation=tile?'Build the clay wall in layers, then fit '+(recipe['Shutter-outer-L']?'the moving shutters':'the façade details')+(recipe.Slab?' and ironwork':'')+'.':
 roc?'Fit the white mat under the carving. You can add cotton and gold leaf along the way.':
 space?'Build the curved shell in bands of color, then clear the rim and fit the back.':
 family==='kumiko'?'Print the fine lattice with its surround. The first raised lines tie the pattern together.':
 family==='brutalist'?'Print the relief in PLA. You can also try the texture in cement on a separate sample.':
 'Print the relief, then use a dry brush to pick out the high points if you like.';
 step('start',frame.title,'start','Scroll to build',invitation+' Keep your photo aside until the glue cures.','Frame kit · 0.4 mm nozzle · opaque PLA · three 6 × 3 mm magnets · compatible glue · spare Instax Mini photo');
 chapter='Print';
 const print=tile?'Use either the 3MFs or the STLs. Follow the quantities in BOM.json. Keep the supplied orientations. Start at 0.20 mm, then use 0.12 mm for the wall and details. Turn supports off. Use a brim only for the striped awning.':
 space?'Place one front on the plate. Start at 0.18 mm, then use fixed 0.08 mm layers. Choose Arachne, three walls, 15% gyroid and automatic supports. Turn arc fitting off. '+(key.endsWith('R08')?'Set 20 top shell layers.':'Keep the supplied orientation.'):
 roc?'Keep the front components together at the supplied origin. Start in white at 0.20 mm, then use 0.08 mm layers. Switch to the carving color after layer 3. Print the mat separately, flat without supports. Use Arachne, three walls, 15% gyroid and no arc fitting for the mat.':
 family==='kumiko'?'Open the front 3MF as one assembly. Keep the base and lattice aligned. Start at 0.20 mm, then use 0.08 mm layers, 82 top shell layers and no supports.':
 'Keep the supplied orientation. Start at 0.20 mm, then use '+(family==='brutalist'?'0.16 mm layers and three walls':'0.08 mm layers')+'. Choose 100% zigzag infill. Turn off supports, raft and brim. Open PRINT-SETTINGS.json in the kit for the remaining settings.';
 step('print','Build the front','print','Raise the layers',print,'Opaque PLA · 0.4 mm nozzle · 100% scale');
 if(tile){
  const id=key.slice(-3),folding=!!recipe['Shutter-inner-L'];
  const notes={
   C01:'Glue the two stepped cornices into their slots. Fit the roof tongues into Cornice-upper with the curved tile edges facing out.',
   C02:'Seat the black disc in the round pocket. Glue only the rim of the pierced rosette to the disc. Fit String across the wall, then the fluted corbels and the cornice.',
   C03:'Print the awning upright on its end with a 5 mm outer brim. Start yellow and alternate with ivory after layers 59, 119, 178, 238, 298, 357, 417 and 477. Remove the brim. Thread the first arm, awning and second arm onto the bar. Seat the tongue and feet. Center the bar and glue the tongue, feet and bar ends.',
   C04:'Glue the small frame into its square seat above the opening. Fit the flower plaque inside, vase at the bottom and raised pattern facing out.',
   C06:'Dry-fit the shell and acanthus lintel in its shaped recess. Glue the flat back only. Leave the leaf tips clean.',
   C07:'Seat the single brick course and key the eaves into it. Fit the spiral ends to the square pegs. Glue the rolled blind in its seat and press both cord tabs into the right-hand slots.',
   C08:'Arrange tiles 1 to 7 from left to right, urn in the middle. Fit the tabs into the rear notches of Frieze-sill. Glue the sill keys and tile backs to the wall. Fit the terracotta cornice, then the roof in its two sockets.'
  };
  step('tile','Reveal the clay edge','tile','Build the wall','Use three walls and 100% zigzag infill for the 104 mm wall. '+recipe.Wall+'. '+(id==='C05'?'The arch prints with the wall. ':'')+'Keep the rear lip intact. Dry-fit the back and slide in a spare print from below. Remove both before assembly.','Change after each listed layer · see Materials for all parts');
  chapter='Build the balcony';
  if(recipe['Shutter-outer-L']){
   const fold=folding?'Interleave each pair of leaves. Insert a 6.60 mm pin at both ends of each fold. Use Pivot-cap at upper left and lower right, Pivot-cap-reverse at the other two corners. Glue only the rectangular keeper keys. ':'';
   const motion=folding?'Swing the pairs straight to 160°, then fold the inner leaves back. Unfold before closing.':'Swing both leaves out to 160° and close them again before the glue sets.';
   step('shutters','Hang the shutters','shutters','Open the leaves',fold+'Use four 6.85 mm pins, one at each end of each outer leaf. Slip a shoe over each pin. Check the swing. Glue only the shoe tongues to the wall. '+motion,'Smooth 0.90 mm steel pins · four pivot shoes · left and right as seen from the front');
  }
  if(notes[id])step('trim','Fit the façade','trim','Seat the details',notes[id],'Dry fit first · fine glue applicator');
  if(recipe.Slab){
   const comb=recipe['Rail-comb']?'Lay Rail-comb flat, slots up. Seat all 13 hooks facing out. Glue the flower strip to the lugs and keep the feet parallel. ':'';
   const right=recipe['Rail-return-R']?'Put Rail-return-R on the right. ':'';
   step('rail','Join the ironwork','rail','Dock the balcony',comb+right+'Dry-fit the front and both returns in the slab. Slide the slab tabs and rear rail keys into the wall together. '+(recipe['Shutter-outer-L']?'Check the shutter swing. ':'')+'Glue the feet, corners and wall keys.','Railing · slab · two returns');
  }
 }
 if(space){
  step('bands','Set the color changes','bands','Reveal the bands','In the slicer, add the changes for this front. '+recipe.Front+'. Change after the listed layer finishes and before the next one starts. Purge clear of the frame.','Slicer preview · chosen spools');
  step('rim','Finish the rim','trim','Turn the shell','Let the plate cool. Free the supports from the underside in small sections. Leave the rim attached. Hold the shell under a low light to spot any remaining strands.','Soft brush · flush cutters · eye protection');
 }
 if(family==='kumiko'){
  step('lattice','Trace the lattice','bands','Reveal the pattern','Assign ivory to the base and honey wood to the lattice, or use one spool for both. Preview the first raised lines. Each diagonal should reach the next joint without a gap.','Base and lattice · slicer preview');
  step('light','Check the joints','trim','Turn toward the light','Wait for the plate to cool. Lift by the surround. Use a soft brush to clear stray strands, working along each rib toward a junction.','Soft brush · side light');
 }
 if(family==='greco-roman'){
  step('stone','Find the shadow lines','trim','Turn the relief','Let the plate cool. Lift the frame by its outer edges and hold it under a low light. Brush loose strands out of the recesses. Leave the crisp edges of the mouldings intact.','Warm ivory PLA · soft brush');
  chapter='Optional paint';
  step('patina','Bring out the high points','brush','Pass the brush','Optional finish. Test a compatible water-based acrylic on scrap. Wipe most of it from a flat brush and skim just the raised edges. Keep paint off the mating face and let it dry fully.','Pale stone acrylic · scrap · flat brush');
 }
 if(roc){
  chapter='Fit the mat';
  step('mat','Register the mat','mat','Lower the mat','Print REGISTER.svg at actual size. The wide edges of the mat and film both go on '+border+' as seen from the front. Dry-fit without glue. The flared side faces the carving. Keep all four sockets facing the back.','Separate white mat · register sheet');
  chapter='Optional textile & leaf';
  step('linen','Stretch the cotton','linen','Set the weights','After printing, test a scrap under the carving. If the cotton disappears or changes the fit, skip to masking. Lay fine white cotton over the loose mat on a steel work surface. Hold the excess outside the part with covered magnets. Keep magnets away from children and pets. Seek emergency care immediately for suspected ingestion.','White cotton lawn · steel board · covered magnets','magnets');
  step('cut','Cut the window','cut','Trim the fabric','The rectangle illustrates the cut. Trace only the exposed band on your own mat. Remove the weights and cut on a cutting mat. Test a thin film of fabric adhesive on scrap before bonding the band. Keep edges, pegs and sockets clear. Let it dry and test the fit again.','Cutting mat · sharp blade · fabric glue');
  step('mask','Protect the recess','mask','Lay the mask','Set the fabric mat aside. Cover the opening with paper, then lay low-tack tape on the inner lip of the carving. Test the tape on a hidden area. Keep the rear bonding lands clean.','Paper shield · low-tack tape');
  step('size','Brush on size','size','Spread the size','Test the complete finish on a PLA offcut. Brush a thin coat of compatible gilding size onto the relief. Wait for the tack specified by its maker. Wet size can wrinkle the leaf.','Gilding size · soft flat brush','leaf');
  step('leaf','Lay the gold leaf','leaf','Lower the leaf','Work in small sections. Lower transfer leaf gold-side down, rub the backing gently and lift it away. Overlap the edges a little. Use a soft mop to settle the leaf into the scrollwork.','Imitation gold transfer leaf · gilding mop','leaf');
  step('seal','Seal and rest','seal','Sweep the varnish','After the size cures, brush away loose leaf. Test a compatible imitation-leaf sealer, then coat lightly. Follow its drying and recoat times. Remove the mask carefully. Fit the fabric mat only once the finish has cured.','Leaf sealer · soft brush · dust cover','leaf');
  chapter='Fit the mat';
  step('joinMat','Bond the mat','mat','Seat the mat','Set the front face down on padding. Check REGISTER.svg and the four pegs with the back in place. Remove the back. Bond the flared face of the mat to the carving sparingly. Leave the four sockets open for the back. Wait for a full cure.','Alignment sheet · PLA adhesive · soft pad');
 }
 if(family==='brutalist'){
  chapter='Optional cement study';
  step('master','Make a relief mold','master','Lift the master','Practice on a loose ribbed offcut. This sample is separate from the frame kit. Secure it flat side down in a leakproof box. Test release and silicone compatibility, then mix and pour mold silicone per its safety and technical sheets. Release only after full cure.','Printed master · mold box · mold silicone','silicone');
  step('cement','Mix the mineral cast','cement','Mix the batch','Jesmonite AC730 only. Weigh five parts base for one part liquid. Add base gradually to the liquid and use the specified high-shear blade. Follow the maker’s batch and mixing limits. Control dust and protect eyes and skin.','AC730 · scale · dedicated mixing blade','cement');
  step('face','Brush the first coat','face','Fill the relief','Work the mix into the grooves of the cured silicone first. Fill the sample level and support it flat. For a lighter shell, consult the AC730 lay-up instructions for reinforcement and thickness. Never cast the spring back in cement.','Face mold · AC730 · compatible reinforcement','cement');
  step('cure','Release the sample','cure','Study the relief','Wait for the prescribed demold time. Peel the mold away while supporting the entire casting. Cure as directed. The kit is sized for PLA. Display the mineral study on a stand until weight, registration and bonding have been checked.','Flat support · display stand','cement');
 }
 chapter='Back options';
 const settings=roc||space||family==='kumiko'?'0.20 mm first layer, then 0.08 mm. Use Arachne, three walls, 15% gyroid and no arc fitting.':'0.20 mm layers, including the first. Follow the back settings in your kit.';
 step('back','Print the back','back','Inspect the pockets','For your first frame, print one standard back at 100% without supports. Use '+settings+' Clear the slot and spring tips. Dry-fit with the entry '+(side==='above'?'at the top':side==='below'?'at the bottom':'on the left')+' as seen from the front.','Standard back · 0.4 mm nozzle · PLA');
 chapter='Cast a back';
 step('tools','Print the mold tools','tools','Print tray 01','Optional industrial casting route. Check both product safety sheets and workshop ventilation first. Print at 100% with supports off. Use 0.08 mm layers for 01, 02 and 04, starting at 0.16 mm. Print 03 and two locators at 0.10 mm, two plates and four stops at 0.20 mm. Start those at 0.20 mm.','About 278 g PLA · cavity 01 · lid 02 · guide 03 · stop 04','tools',0);
 step('silicone','Mix the silicone','silicone','Stir the two parts','Mold Star 15 Slow is for industrial use only. Pre-mix each part separately, then measure equal volumes of A and B. Scrape the sides and bottom until streaks disappear. Mix separately for each tray. Test cure and release on the printed material first.','Marked cups · mixing stick · level spill tray','silicone');
 step('cavity','Pour the cavity','cavity','Fill tray 01','Allow about 150 mL mixed silicone. Brush around the forks and thin rails first. Pour slowly into a clear corner and let the level rise. Strike flush. After full cure, roll the rubber off each tine.','Tray 01 · compatible release · soft brush','silicone',0);
 step('lid','Pour the lid','lid','Fill tray 02','Allow about 90 mL mixed silicone. Wet the three magnet wells and four alignment wells before filling to the rim. Cure, peel and dry-fit the two halves. All four keys should settle without force.','Tray 02 · straightedge · clean cups','silicone',1);
 step('resin','Weigh the resin','resin','Blend the resin','EpoxAcast 690 is for industrial use only. Weigh 100 parts A to 30 parts B. Use its technical sheet for minimum batch, mixing and cure. The cavity takes about 4 mL plus dispensing loss. Avoid excess mixed epoxy, which can overheat. Test spring flexibility on one copy.','Gram scale · dry cup · dedicated mixing stick','resin');
 step('fill','Follow the forks','fill','Reveal the resin path','Set the open mold on the lower plate over a spill tray. Use a blunt tip to wet the eight fork recesses, then the four spring arms. Fill the three seats and follow the rail. Keep the middle and the four corner holes dry. Gold traces the path.','Blunt dispenser · side light · spill tray','resin',2);
 step('close','Roll the lid down','close','Close the mold','Wet the magnet cores lightly with resin. Engage two keys at the short end and lower the lid gently. Keep all seven outlets open. Fit the top plate. Hand-tighten evenly to the four 22 mm stops. Wait for the stated demold time.','Two plates · four M5 × 45 mm bolts · eight washers · four nuts','tools');
 step('release','Free the springs','release','Lift the cast','Lift the pocket cores straight out. Ease each fork free. Trim the seven overflow tails away from the spring arms. Allow the resin to cure completely before flexing or bonding.','Trim tool · eye protection · support plate','resin',2);
 step('jig','Use the bonding guide','jig','Lower guide 03','Keep magnets away from children and pets. Suspected ingestion needs emergency care immediately. The view isolates the guide and back. Pad it face down and dry-fit with the slot for entry from '+side+' as seen from the front. Glue fixed contacts only. Fit guide 03 pads down with both locators. Press until cured. Glue a disc in the free pocket, marked side out. Lower stop 04 to its shoulder and remove it. Replace each locator in turn with a disc. Lift the guide before the glue sets.','Guide 03 · two locators · stop 04 · three 6 × 3 mm magnets · adhesive','magnets',3);
 chapter='Assembly & care';
 step('magnets','Seat the magnets','magnets','Lower the discs','Keep magnets away from children and pets. Suspected ingestion needs immediate emergency care. Dry-fit three 6 × 3 mm discs in the printed back. Mark the outward faces, glue flush and let the adhesive cure.','Three disc magnets · compatible adhesive','magnets');
 step('bond','Join the layers','bond','Bring the parts together','Leave the photo out. Dry-fit '+(roc?'all four pegs in the mat sockets':'the back against the front')+'. Face the frame toward you and check the slot for entry from '+side+'. Lay the front face down on padding as shown. Apply glue sparingly to the fixed contact pads only. Keep the rails, springs and slot clear. Hold until cured.','Padded bench · compatible adhesive');
 step('photo','Slide in the photo','photo','Slide the film','After full cure, face the frame toward you. Keep the wide white border on '+border+' and the image facing you. Slide a spare untrimmed print in from '+side+'. Slide it out and back in ten times. Check for binding, scratches and loose magnets before using a favorite photo.','Instax Mini · 54 × 86 mm');
 step('care','Change the view','care','Exchange the photo','Slide the photo out toward the '+(side==='above'?'top':side==='below'?'bottom':'left')+' edge. Leave the back attached. You may see the round magnet seats while the frame is empty. Dust with a soft brush, then slide the new photo in the same way. Keep moisture away from the photo and the finish.','Soft brush · replacement print');
 return items
}
