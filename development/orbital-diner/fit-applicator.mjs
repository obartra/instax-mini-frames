// node fit-applicator.mjs Meshy_AI_One_precision_glue_squeeze_bottle_20261223_generate.glb
import fs from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
const glb=await new GLTFLoader().parseAsync(new Uint8Array(fs.readFileSync(process.argv[2])).buffer,'')
const geo=glb.scene.getObjectByProperty('isMesh',true).geometry
geo.center();geo.computeBoundingBox()
const {max}=geo.boundingBox
console.log(max)
const points=geo.attributes.position
const bins=Array.from({length:160},()=>[])
for(let i=0;i<points.count;i++){
 const z=(1-points.getY(i)/max.y)*.5
 bins[Math.round(159*z)].push(Math.hypot(points.getX(i),points.getZ(i))*17/max.y)
}
const radii=bins.map(row=>Math.round(row.sort((a,b)=>a-b)[Math.floor(row.length*.68)]*100)||0)
console.log(radii.join(','))
fs.writeFileSync('applicator-profile.js','// Meshy precision glue bottle, radial sections in hundredths of a millimetre. See fit-applicator.mjs.\nexport default '+JSON.stringify(radii)+'\n')
