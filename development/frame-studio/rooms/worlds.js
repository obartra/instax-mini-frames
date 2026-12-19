// The order of the tour is independent of the original film artwork numbers.
window.frameWorlds={
 'space-age':['Space Age',0],
 'greco-roman':['Greco-Roman',2],
 'mediterranean-balconies':['Catalan balconies',3],
 brutalist:['Brutalist',5],
 rococo:['Rococo',1],
 kumiko:['Kumiko',4]
};
window.worldArt=(family,wide,night)=>{
 const id=frameWorlds[family][1];
 return id?(wide?'set':'tall')+id+'.webp':
  'hours/'+(wide?'orbit':'tall')+'-'+(night?'night':'day')+'.webp'
};
