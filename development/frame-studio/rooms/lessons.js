// One set of step IDs powers the workshop, browser history and the index.
function makeLessons(frame,edge){
 const {key,family,recipe}=frame,items=[];
 let chapter='Print';
 function step(id,title,scene,action,body,materials,ref='',tool=null){
  items.push({id,title,scene,action,body,materials,ref,tool,chapter})
 }
 const tile=family==='mediterranean-balconies',roc=family==='rococo',space=family==='space-age';
 const side=edge||'the entry edge shown in the kit';
 const print=tile?'Keep each part in its supplied orientation. Use a 0.20 mm first layer, then 0.12 mm for the wall and trim. Print the back at 0.20 mm. Only the awning needs a brim.':
 space?'Use a 0.18 mm first layer, then fixed 0.08 mm layers. Use automatic supports on the front, three walls and 15% gyroid. '+(key.endsWith('R08')?'Set 20 top shell layers.':'Keep the rim attached.'):
 roc?'Keep the front components at their supplied origin. Start in white at 0.20 mm, then use 0.08 mm layers. Switch to the carving color after layer 3. Print the mat separately.':
 family==='kumiko'?'Keep both materials registered. Assign the base and lattice in the slicer. Use a 0.20 mm first layer, then 0.08 mm, 82 top shell layers and no supports.':
 'Keep the relief at its supplied scale and orientation. Select the 0.4 mm nozzle profile for your machine. Check the first layer and overhangs in the slicer before printing.';
 step('print','Build the front','print','Raise the layers',print,'PLA · frame kit · 100% scale');
 if(tile){
  const notes={
   C01:'Seat the lower and upper cornices above the walnut shutters. Check that the rippled eaves sit parallel to the terracotta edge.',
   C02:'Place the black disc behind the pierced rosette. Glue just the rim. Seat the string, fluted corbels and cornice in that order.',
   C03:'Stand the awning on its end with a 5 mm outer brim. Start yellow and alternate with ivory after layers 59, 119, 178, 238, 298, 357, 417 and 477. Slide it onto the bar between the arms.',
   C04:'Fit the ceramic plaque above the opening. Keep the cobalt relief facing out. Check the black balusters against the slots in the slab.',
   C05:'Nest the cobalt arch in the curved recess. Check the reveal from both sides before fitting the folding shutters.',
   C06:'Dry-fit the acanthus ornament along the lintel. Match its asymmetrical outline before pressing it home. Keep the window clear.',
   C07:'Seat the single brick course and key the eaves into it. Fit the spiral ends to the rolled blind and press both cord tabs into the right-hand slots.',
   C08:'Lay the blue frieze out in order below the arch. Match the centre ornament first, then work outwards. Keep the curved shutters free.'
  };
  step('tile','Reveal the clay edge','tile','Build the wall','Print the 104 mm wall in this order. '+recipe.Wall+'. Keep the narrow rear lip intact so the white film border stays hidden.','0.20 mm first layer · 0.12 mm thereafter');
  step('trim','Fit the façade','trim','Seat the details',notes[key.slice(-3)],'Dry fit · fine applicator · part list');
  if(recipe['Shutter-outer-L'])step('shutters','Swing the shutters','shutters','Open the leaves','Fit smooth 0.90 mm pins in the knuckles. Glue only the shoe tongues. '+(recipe['Shutter-inner-L']?'Swing both pairs straight to 160°, then fold the inner leaves back. Unfold before closing.':'Move each leaf through its full arc before fitting the ironwork.'),'Pin lengths in the kit · hinge shoes');
  step('rail','Join the ironwork','rail','Dock the balcony','Dry-fit the front and both returns in the slab. Slide the slab tabs and rear rail keys into the wall together. Check clearance, then bond the feet, corners and wall keys.','Black railing · slab · two returns');
 }
 if(space){
  step('bands','Catch the color change','bands','Sweep the color bands','Find the last layer of each color in your slicer. '+recipe.Front+'. Change before the next layer begins. Purge away from the visible face.','Slicer preview · chosen spools');
  step('rim','Finish the rim','trim','Turn the shell','Let the plate cool. Free the supports from the underside in small sections. Follow the outside edge in raking light and leave the locating surfaces untouched.','Soft brush · flush cutters · eye protection');
 }
 if(family==='kumiko'){
  step('lattice','Trace the lattice','bands','Reveal the pattern','Inspect the slicer preview where the first raised lines meet the base. Keep the two bodies together. A missing diagonal here will leave a gap at a junction.','Ivory base · honey wood lattice');
  step('light','Look through the joints','trim','Turn toward the light','Wait for the plate to cool. Lift by the surround. Use a soft brush to clear stray strands, working along each rib toward a junction.','Soft brush · side light');
 }
 if(family==='greco-roman'){
  step('stone','Find the shadow lines','trim','Turn the relief','Stand the front under a low light. Clear support remnants from the recesses with a soft brush. Leave the crisp edges of the mouldings intact.','Warm ivory PLA · soft brush');
  step('patina','Bring out the high points','brush','Pass the brush','Optional finish. Test a compatible water-based acrylic on scrap. Wipe most of it from a flat brush and skim just the raised edges. Keep paint off the mating face and let it dry fully.','Pale stone acrylic · scrap · flat brush');
 }
 if(roc){
  chapter='Textile & leaf';
  step('mat','Register the mat','mat','Lower the mat','Print REGISTER.svg at actual size. Line up the wide mat edge with the wide film margin. The flared side faces the carving. Keep all four sockets facing the back.','Separate white mat · register sheet');
  step('linen','Stretch the cotton','linen','Set the weights','Optional fabric finish, after printing. Lay fine white cotton over the loose mat on a steel work surface. Hold the excess outside the part with covered magnets. Check the added thickness with a scrap first.','White cotton lawn · steel board · covered magnets','magnets');
  step('cut','Cut the window','cut','Trim the fabric','Trace only the visible band. Remove the weights and cut on a cutting mat. Test a thin film of fabric adhesive on scrap before bonding the band. Keep edges, pegs and sockets clear. Let it dry and test the fit again.','Cutting mat · sharp blade · fabric glue');
  step('mask','Protect the recess','mask','Lay the mask','Set the fabric mat aside. Cover the opening with paper, then lay low-tack tape on the inner lip of the carving. Test the tape on a hidden area. Keep the rear bonding lands clean.','Paper shield · low-tack tape');
  step('size','Brush on size','brush','Spread the size','Test the complete finish on a PLA offcut. Brush a thin coat of compatible gilding size onto the relief. Wait for the tack specified by its maker. Wet size can wrinkle the leaf.','Gilding size · soft flat brush','leaf');
  step('leaf','Lay the gold leaf','leaf','Lower the leaf','Work in small sections. Lower transfer leaf gold-side down, rub the backing gently and lift it away. Overlap the edges a little. Use a soft mop to settle the leaf into the scrollwork.','Imitation gold transfer leaf · gilding mop','leaf');
  step('seal','Seal and rest','seal','Sweep the varnish','After the size cures, brush away loose leaf. Test a compatible imitation-leaf sealer, then coat lightly. Follow its drying and recoat times. Remove the mask carefully. Fit the fabric mat only once the finish has cured.','Leaf sealer · soft brush · dust cover','leaf');
 }
 if(family==='brutalist'){
  chapter='Optional cement study';
  step('master','Make a relief mold','master','Lift the master','For a mineral version, first try a small relief sample. Seal the flat back of a spare printed front to a leakproof mold box. Check for undercuts and test silicone compatibility. This needs a separate face mold.','Printed master · mold box · mold silicone','silicone');
  step('cement','Mix the mineral cast','cement','Mix the batch','Jesmonite AC730 only. Weigh five parts base for one part liquid. Add base gradually to the liquid and use the specified high-shear blade. Follow the maker’s batch and mixing limits. Control dust and protect eyes and skin.','AC730 · scale · dedicated mixing blade','cement');
  step('face','Brush the first coat','face','Fill the relief','Brush into the deep corners of the cured face mold first. For a lighter shell, follow the AC730 lay-up guide for glass reinforcement and thickness. Keep the central opening clear. Never cast the spring back in cement.','Face mold · AC730 · compatible reinforcement','cement');
  step('cure','Release the sample','trim','Study the relief','Wait for the prescribed demold time. Peel the mold away while supporting the entire casting. Cure as directed. The kit is sized for PLA. Display the mineral study on a stand until weight, registration and bonding have been checked.','Flat support · display stand','cement');
 }
 chapter='Back options';
 step('back','Choose a back','back','Turn the back','Print the standard back at full scale with supports off. Check that the slot and spring tips are clear. Or take the silicone route to make a resin copy. Both routes use the same printed front.','Standard back · spare Instax Mini print');
 chapter='Cast a back';
 step('tools','Print the mold tools','tools','Lift the tray','Print at 100% with supports off. Use 0.08 mm layers for 01, 02 and 04, starting at 0.16 mm. Print 03 and two locators at 0.10 mm, two plates and four stops at 0.20 mm. Start those at 0.20 mm.','About 278 g PLA · cavity 01 · lid 02 · guide 03 · stop 04','tools',0);
 step('silicone','Mix the silicone','silicone','Stir the two parts','Mold Star 15 Slow only. Pre-mix each part separately, then measure equal volumes of A and B. Scrape the sides and bottom until streaks disappear. Mix separately for each tray. Test cure and release on the printed material first.','Marked cups · mixing stick · level spill tray','silicone');
 step('cavity','Pour the cavity','cavity','Fill tray 01','Allow about 150 mL mixed silicone. Brush around the forks and thin rails first. Pour slowly into a clear corner and let the level rise. Strike flush. After full cure, roll the rubber off each tine.','Tray 01 · compatible release · soft brush','silicone',0);
 step('lid','Pour the lid','lid','Fill tray 02','Allow about 90 mL mixed silicone. Wet the three magnet wells and four alignment wells before filling to the rim. Cure, peel and dry-fit the two halves. All four keys should settle without force.','Tray 02 · straightedge · clean cups','silicone',1);
 step('resin','Weigh the resin','resin','Blend the resin','For EpoxAcast 690 only, weigh 100 parts A to 30 parts B. Use its technical sheet for minimum batch, mixing and cure. The cavity takes about 4 mL plus dispensing loss. Avoid excess mixed epoxy, which can overheat. Test spring flexibility on one copy.','Gram scale · dry cup · dedicated mixing stick','resin');
 step('fill','Follow the forks','fill','Reveal the resin path','Keep the mold open. Use a blunt tip to wet the eight fork recesses, then the four spring arms. Fill the three seats and follow the rail. Keep the middle and the four corner holes dry. The gold shape shows the resin only.','Blunt dispenser · side light · spill tray','resin',2);
 step('close','Roll the lid down','close','Close the mold','Engage two keys at the short end and lower the lid gently. Keep all seven outlets open. Fit the top plate. Hand-tighten evenly to the four 22 mm stops. Wait for the stated demold time.','Two plates · four M5 × 45 mm bolts · eight washers · four nuts','tools');
 step('release','Free the springs','release','Lift the cast','Lift the pocket cores straight out. Ease each fork free. Trim the seven overflow tails away from the spring arms. Allow the resin to cure completely before flexing or bonding.','Trim tool · eye protection · support plate','resin',2);
 step('jig','Use the bonding guide','jig','Lower guide 03','Pad the face and dry-fit the back. Apply adhesive only at fixed contacts. Lower guide 03 pads down with both locators. Press evenly until cured. Seat the free magnet with stop 04, then replace one locator at a time. Lift the guide before the magnet glue sets.','Guide 03 · two locators · seat stop 04','tools',3);
 chapter='Assembly & care';
 step('magnets','Seat the magnets','magnets','Lower the discs','For a printed back, dry-fit three 6 × 3 mm discs. Mark the outward faces and bond them flush. If you used guide 03, check the installed discs instead. Keep loose magnets away from children and pets. Suspected ingestion needs immediate emergency care.','Three disc magnets · compatible adhesive','magnets');
 step('bond','Join the layers','bond','Bring the parts together',(roc?'Bond the mat to the carving first. Seat all four pegs. ':'')+'Check the slot from the front. The photo enters from '+side+'. Bond only the fixed contacts. Keep springs and rails clean. If the cast back is already bonded, check the joint instead.','Padded bench · compatible adhesive');
 step('photo','Slide in the photo','photo','Slide the film','Once the adhesive has cured, insert a spare untrimmed print from '+side+'. Slide it out and back in ten times. Check for binding, scratches and loose magnets before using a favorite photo.','Instax Mini · 54 × 86 mm');
 step('care','Change the view','care','Remove the photo','Use the notch to slide the film back out. Leave the back attached. Dust the frame with a soft dry brush. Keep moisture away from the photo and the finish.','Soft brush · replacement print');
 return items
}
