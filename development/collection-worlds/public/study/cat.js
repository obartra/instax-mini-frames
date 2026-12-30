// The supplied file has only a four-beat Walk. Rephase the rear chains
// against the opposite front paws to make a two-beat diagonal trot.
// Resample on a closed loop so no keyframe crosses the clip boundary.
export function clipsFor(name,clips){
 const allowed=clips.filter(c=>c.name!=='Trot')
 if(name!=='squash')return allowed
 let trot=clips.find(c=>c.name==='Trot')
 if(!trot){
  const walk=clips.find(c=>c.name==='Walk')
  trot=walk.clone()
  trot.name='Trot'
  for(const [index,track] of trot.tracks.entries()){
   if(!track.name.startsWith('back_leg_'))continue
   const source=walk.tracks[index],size=source.getValueSize()
   const interpolator=source.createInterpolant(new Float32Array(size))
   track.times=new Float32Array(33)
   track.values=new Float32Array(33*size)
   for(let j=0;j<=32;j++){
    track.times[j]=j*walk.duration/32
    track.values.set(interpolator.evaluate(((j+9)%32)*walk.duration/32),j*size)
   }
  }
 }
 return [...allowed.filter(c=>!['Walk','Run'].includes(c.name)),trot]
}
// Cat: a rigged, recolorable cat for three.js
// Mesh and textures created with Meshy. Skeleton and source clips from Mesh2Motion (CC0).
// Adapted for the bundled Three renderer. Use the supplied clip mixer, gait,
// spine, paw IK and eyes. A local arrival speed replaces the Yuka dependency.
// One skin pass per cat, without instanced shell fur on phones.
export function catController(THREE){
// name, speed in m/s where the gait is fully blended in, stride length in m
const GAITS = [['Walk', 0.4, 0.273], ['Trot', 0.9, 0.326], ['Run', 2.3, 0.657]];
const SPEED = { Walk: 0.4, Trot: 0.9, Run: 2.3 };
const WHEELBASE = 0.22, REAR = -0.04;           // front to hind paws, and hind paws from the origin (m)
const SPINE = [['spine_1', 0.3], ['spine_2', 0.35], ['spine_3', 0.35]], NECK = [['spine_4', 0.2], ['spine_5', 0.3], ['head', 0.5]];
const TAIL = ['tail_1', 'tail_2', 'tail_3', 'tail_4'];
const LEGS = [['front_leg', 'l', 0.0095], ['front_leg', 'r', 0.0095], ['back_leg', 'l', 0.021], ['back_leg', 'r', 0.021]];   // resting height of the paw joint
const HIND_MID = -0.047;                         // where a hind paw rests, from the origin (m)
const UP = new THREE.Vector3(0, 1, 0);
// What each pose does when it ends: loop, or go back to another pose
const POSES = { Sit: 'loop', Sleep: 'loop', IdleAlert: 'loop', Fetch: 'loop', LookUp: 'Sit', ScratchEar: 'Sit', Jump: null, PlayBow: null, ShakeOff: null, Bite: null };

const COATS = {
  original: { recolor: 0 },
  ginger:   { fur: '#e9a565', stripes: '#a4501c', pattern: 1, patches: 0.55, patchColor: '#f6ead9', points: 0 },
  black:    { fur: '#2b2827', stripes: '#0c0b0b', pattern: 0.25, patches: 0, points: 0 },
  white:    { fur: '#f7f3ec', stripes: '#cfc6ba', pattern: 0.1, patches: 0, points: 0 },
  grey:     { fur: '#8f979f', stripes: '#4b525a', pattern: 0.15, patches: 0, points: 0 },
  tuxedo:   { fur: '#2b2827', stripes: '#0c0b0b', pattern: 0.15, patches: 1, patchColor: '#f5f1ea', points: 0 },
  siamese:  { fur: '#eadcc6', stripes: '#c9b394', pattern: 0.15, patches: 0, points: 1, pointColor: '#3b2a22', eyes: '#5b9bd8' },
  silver:   { fur: '#d9dcdd', stripes: '#33373b', pattern: 1, patches: 0.2, patchColor: '#ffffff', points: 0 },
};
// Whole cats matched to photos: cat.setLook(CATS.suede)
const CATS = {
  suede: {                                      // slim slate grey
    coat: { fur: '#5f6064', stripes: '#2b2c30', pattern: 0.02, eyes: '#9aa06a', nose: '#35353a', innerEar: '#3a3233', eyeRim: '#17171a', squint: 0.45, sheen: 0.55 },
    body: { FaceWidth: 0.12, Muscle: 0.15, Cheeks: 0.4, Muzzle: 0.5, Eyes: -0.05, EyeSlant: 0.4, EyeSpacing: 0.2, Ears: 0.4, EarWidth: 0.1, EarPoint: 0.5, EarSpread: 0.6 },
  },
  rufus: {                                      // British Shorthair, blue
    coat: { fur: '#6a6d78', stripes: '#34363e', pattern: 0.02, eyes: '#cda860', nose: '#33353d', innerEar: '#3c3c42', eyeRim: '#141518', squint: 0.36, sheen: 0.7, fluff: 1.45 },
    body: { FaceWidth: 0.8, ShortMuzzle: 0.45, Nose: -0.2, Cheeks: 0.7, Muzzle: 0.55, Head: 0.25, Eyes: -0.12, EyeSpacing: 0.45, Ears: -0.12, EarPoint: 0.2, EarSpread: 0.65, Weight: 0.5, Belly: 0.2, Legs: 0.3, Muscle: 0.3, Tail: 0.5, size: 1.06 },
  },
  tres: {                                       // slimmer than Rufus, light to mid grey
    coat: { fur: '#959597', stripes: '#59595d', pattern: 0.03, eyes: '#bdb068', nose: '#55525a', innerEar: '#57545a', eyeRim: '#242225', squint: 0.28, sheen: 0.45, fluff: 1.25 },
    body: { FaceWidth: 0.42, ShortMuzzle: 0.45, Nose: -0.2, Cheeks: 0.35, Muzzle: 0.45, Head: 0.12, Eyes: 0, EyeSlant: 0.15, EyeSpacing: 0.35, Ears: -0.05, EarPoint: 0.35, EarSpread: 0.5, Weight: -0.1, Belly: 0, Legs: 0.1, Muscle: 0.05, Tail: 0.25 },
  },
  squash: {                                     // ginger tabby with white
    coat: { fur: '#c29263', stripes: '#8a4c22', pattern: 0.6, white: 1, patchColor: '#fbf6ee', eyes: '#aab06c', nose: '#e39a88', innerEar: '#e8bdb0', eyeRim: '#4a2c20', squint: 0.42, sheen: 0.3, fluff: 1.1 },
    body: { Ears: 0.75, EarPoint: 0.15, EarSpread: 0.35, Muzzle: 0.35, Cheeks: 0.25, FaceWidth: 0.1, Eyes: -0.08, EyeSlant: 0.35, EyeSpacing: 0.2, Nose: -0.2, Weight: 0.25, Muscle: 0.3 },
  },
  peanut: {                                     // tortoiseshell
    coat: { fur: '#29282b', stripes: '#0c0c0e', pattern: 0.03, tortie: 1, tortieColor: '#a07c50', paleColor: '#c8aa86', eyes: '#a9cfa8', nose: '#2a2526', innerEar: '#3f3331', eyeRim: '#0f0d0d', squint: 0.16, sheen: 0.5, fluff: 1.45 },
    body: { FaceWidth: 0.12, ShortMuzzle: 0.25, Nose: -0.35, Cheeks: 0.25, Muzzle: 0.2, Eyes: 0.28, EyeSlant: 0.15, EyeSpacing: 0.25, Ears: 0.2, EarPoint: 0.45, EarSpread: 0.35, Weight: 0.05, Tail: 0.2, size: 0.95 },
  },
};
const COAT_DEFAULTS = { recolor: 1, eyes: null, nose: null, innerEar: null, eyeRim: null, squint: 0, sheen: 0, fluff: 1, white: 0, tortie: 0, tortieColor: '#a8672f', paleColor: '#d8b48e', fur: '#b9a58c', stripes: '#2c2622', pattern: 1, patches: 0, patchColor: '#f5f1ea', points: 0, pointColor: '#3b2a22' };

const damp = THREE.MathUtils.damp, clamp = THREE.MathUtils.clamp;
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));

class Cat {
  constructor(model, clips) {
    this.object = new THREE.Group();          // add this to your scene
    this.object.add(model);
    this.mesh = model.getObjectByName('CatMesh'); this.low = model.getObjectByName('CatLow');   // 10,000 and 2,600 triangles
    for (const m of [this.mesh, this.low]) {
      m.castShadow = m.receiveShadow = true; m.frustumCulled = false;
      const g = m.geometry; if (g.attributes._fur) { g.setAttribute('fur', g.attributes._fur); g.deleteAttribute('_fur'); g.setAttribute('bindPos', g.attributes.position); }
    }
    this.low.visible = false; this.low.morphTargetInfluences = this.mesh.morphTargetInfluences;
    this.#setupCoat();

    this.mixer = new THREE.AnimationMixer(model);
    this.actions = {};
    for (const clip of clips) {
      const a = this.actions[clip.name] = this.mixer.clipAction(clip);
      a.play(); a.setEffectiveWeight(0);
    }
    this.weights = Object.fromEntries(clips.map(c => [c.name, c.name === 'Idle' ? 1 : 0]));
    this.gaits = GAITS.filter(g => g[0] in this.actions); this.poses = Object.keys(POSES).filter(n => n in this.actions);
    this.pose = null; this.phase = 0; this.speed = 0; this.heading = 0;
    this.maxSpeed = SPEED.Walk;


    const position=new THREE.Vector3(),velocity=new THREE.Vector3()
    this.arrive={target:new THREE.Vector3(),active:false}
    const target=this.arrive.target
    this.vehicle={position,velocity,getSpeed(){return this.speed},
      update(){this.speed=Math.min(this.maxSpeed,Math.hypot(target.x-position.x,target.z-position.z)/.32)}}

    const bone = n => model.getObjectByName(n);
    this.spine = SPINE.map(([n, k]) => [bone(n), k]); this.neck = NECK.map(([n, k]) => [bone(n), k]); this.tail = TAIL.map(bone);
    this.legs = LEGS.map(([l, e, rest]) => ({ rest, hind: l === 'back_leg', bones: ['upper', 'lower', 'ankle', 'foot'].map(k => bone(`${l}_${k}_${e}`)), lock: null, off: new THREE.Vector3(), from: new THREE.Vector3(), step: 0, lift: 0 }));
    this.touched = [...this.spine, ...this.neck].map(b => b[0]).concat(this.tail, this.legs.flatMap(l => l.bones.slice(0, 3)));
    this.rest = this.touched.map(b => b.quaternion.clone());
    this.nudge = 0; this.yield = false; this.lookTarget = null; this.yaw = this.pitch = this.bend = this.turn = this.swish = 0;
    this.blink = 0; this.nextBlink = 2;
  }

  // ---------- look ----------
  /** setCoat('ginger') or setCoat({ fur:'#aa7744', stripes:'#331100', pattern:1, patches:.5 }) */
  setCoat(coat) {
    const c = this.coat = { ...COAT_DEFAULTS, ...(typeof coat === 'string' ? COATS[coat] : coat) };
    const u = this.uniforms;
    u.uFur.value.set(c.fur); u.uStripes.value.set(c.stripes); u.uPatch.value.set(c.patchColor); u.uPoint.value.set(c.pointColor);
    u.uEye.value.set(c.eyes ?? '#fff'); u.uEyeAmt.value = c.eyes ? 1 : 0;
    u.uNose.value.set(c.nose ?? '#000'); u.uInner.value.set(c.innerEar ?? '#000'); u.uRim.value.set(c.eyeRim ?? '#000');
    u.uSkin.value.set(c.nose ? 1 : 0, c.innerEar ? 1 : 0, c.eyeRim ? 1 : 0, c.sheen); this.squint = c.squint; u.uFluff.value = c.fluff;
    u.uTort.value.set(c.tortieColor); u.uPale.value.set(c.paleColor); u.uMarks.value.set(c.tortie, c.white);
    u.uAmt.value.set(c.recolor, c.pattern, c.patches, c.points);
    this.mesh.material.normalScale.setScalar(c.recolor ? 0.08 + 0.92 * c.pattern : 1);   // solid coats: soften embossed stripes
    return this;
  }

  /** Applies a whole look, such as CATS.suede. Shape keys that the look leaves out go back to 0. */
  setLook({ coat, body }) {
    this.mesh.morphTargetInfluences.fill(0);
    return this.setCoat(coat).setBody(body);
  }

  /** Values run from about -0.6 to 1; 0 is the original cat.
   *  Keys: Weight, Belly, Muscle, Legs, Head, Ears, Cheeks, Muzzle, Nose, FaceWidth, ShortMuzzle, Tail,
   *  Eyes, EyeSlant, EyeSpacing, Ears (size), EarWidth, EarPoint, EarSpread, plus size (1 = real size) */
  setBody({ size, ...shape }) {
    if (!this.mesh.morphTargetInfluences) { if (size) this.object.scale.setScalar(size); return this; }     // already baked
    const { morphTargetDictionary: d, morphTargetInfluences: w } = this.mesh;
    for (const k in shape) if (k in d) w[d[k]] = shape[k]; else console.warn(`Cat: this model has no "${k}" shape`);
    if (size) this.object.scale.setScalar(size);
    return this;
  }

  #setupCoat() {
    const m = this.mesh.material = this.low.material = this.mesh.material.clone();
    const mask = m.aoMap, marks = m.emissiveMap; m.aoMap = m.emissiveMap = null; marks.colorSpace = THREE.NoColorSpace;      // the GLB carries the coat mask in the AO slot
    const u = this.uniforms = { uMask: { value: mask }, uFur: { value: new THREE.Color() }, uStripes: { value: new THREE.Color() },
      uPatch: { value: new THREE.Color() }, uPoint: { value: new THREE.Color() }, uAmt: { value: new THREE.Vector4() },
      uEye: { value: new THREE.Color() }, uEyeAmt: { value: 0 }, uBlink: { value: 0 },
      uMarkMap: { value: marks }, uTort: { value: new THREE.Color() }, uPale: { value: new THREE.Color() }, uMarks: { value: new THREE.Vector2() },
      uNose: { value: new THREE.Color() }, uInner: { value: new THREE.Color() }, uRim: { value: new THREE.Color() }, uSkin: { value: new THREE.Vector4() } };
    const patch = s => {
      Object.assign(s.uniforms, u);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 bindPos;\nvarying vec3 vBind;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvBind = bindPos;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        uniform sampler2D uMask; uniform vec3 uFur, uStripes, uPatch, uPoint; uniform vec4 uAmt; uniform vec3 uEye; uniform vec3 uNose, uInner, uRim; uniform vec4 uSkin; uniform sampler2D uMarkMap; uniform vec3 uTort, uPale; uniform vec2 uMarks; uniform float uEyeAmt, uBlink; varying vec3 vBind;
        #ifndef BRINDLE
        #define BRINDLE .45
        #define BSOFT .4
        #define FURCUT
        #endif
        float furLum(vec3 c){ return pow(dot(c, vec3(.2126,.7152,.0722)), .4545); }`)
      .replace('#include <map_fragment>', `#include <map_fragment>
        vec3 cm = texture2D(uMask, vMapUv).rgb;
        float lum = furLum(diffuseColor.rgb), low = furLum(textureLod(map, vMapUv, mix(1.7, 3., uAmt.y)).rgb);
        float strand = lum - low, cap = mix(.055, 1., uAmt.y);
        float hair = clamp(.62 + clamp(strand, -cap, cap) * mix(5.5, 2.2, uAmt.y), 0., 1.25);                    // fur strands without stripes
        float tone = mix(hair, smoothstep(.16, .64, lum), uAmt.y);              // stripes from the original coat
        vec3 coat = mix(uStripes, uFur, tone);
        coat = mix(coat, uPoint * (.55 + .7 * hair), smoothstep(.15, .85, cm.b) * uAmt.w);
        coat = mix(coat, uPatch * (.55 + .6 * hair), smoothstep(.75 - uAmt.z * .6, 1.05 - uAmt.z * .55, cm.g) * step(.001, uAmt.z));
        vec3 mk = texture2D(uMarkMap, vMapUv).rgb;                              // tortoiseshell hairs, then white markings
        coat = mix(coat, uTort * (.55 + .7 * hair), smoothstep(BRINDLE - BSOFT, BRINDLE + BSOFT, mk.r) * uMarks.x);
        coat = mix(coat, uPale * (.6 + .55 * hair), smoothstep(BRINDLE - .3, BRINDLE + .3, mk.b) * uMarks.x);
        coat = mix(coat, uPatch * (.55 + .6 * hair), smoothstep(.35, .65, mk.g) * uMarks.y);
        vec2 e = (vec2(abs(vBind.x), vBind.y) - vec2(.02090, .27100)) / vec2(.00785, .00700); float r = length(e), front = step(.2415, vBind.z);
        float eye = front * (1. - smoothstep(1.10, 1.17, r));                    // iris plus eyeliner
        float nt = (vBind.y - .24108) / .00975, nose = front * step(.262, vBind.z) * smoothstep(0., .07, nt) * (1. - smoothstep(.95, 1.03, nt)) * (1. - smoothstep(.86, 1.02, abs(vBind.x) / mix(.0012, .0084, clamp(nt * 1.12, 0., 1.))));
        float keep = max(eye, nose); FURCUT
        float my = vBind.y - (.2369 - 18. * vBind.x * vBind.x), mouth = front * step(.255, vBind.z) * max((1. - smoothstep(.0003, .0011, abs(my))) * (1. - smoothstep(.009, .014, abs(vBind.x))), (1. - smoothstep(.0003, .0009, abs(vBind.x))) * step(.2365, vBind.y) * step(vBind.y, .2425));
        coat *= 1. - .45 * mouth;
        diffuseColor.rgb = mix(diffuseColor.rgb, coat, cm.r * uAmt.x * (1. - keep));
        float skin = smoothstep(.08, .55, 1. - cm.r);
        diffuseColor.rgb = mix(diffuseColor.rgb, uInner * (.45 + 1.1 * lum), skin * smoothstep(.294, .302, vBind.y) * uSkin.y);
        diffuseColor.rgb = mix(diffuseColor.rgb, uNose * clamp(lum * lum * 2.5, .05, 1.35), nose * uSkin.x);         // nose leather keeps its own nostrils and shading
        if (eye > 0.) {                                                         // iris keeps its own rings, pupil and glint
          vec3 iris = uEye * clamp(lum * lum * 2.3, .0, 1.5);
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(iris, diffuseColor.rgb, smoothstep(.80, .90, lum)), eye * uEyeAmt * (1. - smoothstep(.95, 1.02, r)));
          diffuseColor.rgb = mix(diffuseColor.rgb, uRim, eye * smoothstep(.97, 1.05, r) * uSkin.z);
          float edge = mix(1.25, -.45 + .3 * e.x * e.x, uBlink) - .22 * e.x * e.x * (1. - uBlink), lid = smoothstep(edge - .05, edge + .05, e.y) * step(.01, uBlink);
          lid = max(lid, smoothstep(.85, 1., uBlink));
          vec3 lidCol = mix(vec3(.20, .15, .10), mix(uStripes, uFur, .55) * .62, uAmt.x);
          diffuseColor.rgb = mix(diffuseColor.rgb, lidCol * mix(.10, 1., smoothstep(.05, .16, abs(e.y - edge))), eye * lid);
        }`);
      // fur tips catch the light at grazing angles
      const tips = s => s.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        if (!gl_FrontFacing) diffuseColor.rgb *= .22;                          // inside of a skin fold
        else diffuseColor.rgb *= 1. + uSkin.w * pow(1. - saturate(dot(normal, normalize(vViewPosition))), 2.5);`);
      s.fragmentShader = tips(s.fragmentShader);
    };

    m.onBeforeCompile=patch
    m.customProgramCacheKey=()=>'salon-coat'
    u.uFluff={value:1}
    this.setCoat('original')
  }
  moveTo(point, maxSpeed = this.maxSpeed) {
    this.maxSpeed = maxSpeed; this.pose = null; this.closest = Infinity;
    this.arrive.target.set(point.x, point.y ?? 0, point.z); this.arrive.active = true;
    return this;
  }
  stop() { this.arrive.active = false; return this; }

  /** Sit, Sleep, IdleAlert, Fetch, LookUp, ScratchEar, Jump, PlayBow, ShakeOff, Bite, or null to stand. */
  play(name) {
    this.stop(); this.pose = name;
    if (name) this.actions[name].time = 0;
    return this;
  }

  /** Head follows an Object3D or Vector3; pass null to let go. */
  lookAt(target) { this.lookTarget = target; return this; }
  setPosition(x, y, z, heading = this.heading) {
    this.vehicle.position.set(x, y, z); this.vehicle.velocity.set(0, 0, 0); this.object.position.set(x, y, z);
    this.object.rotation.y = this.heading = heading; this.speed = this.bend = this.turn = 0;
    this.legs.forEach(l => { l.lock = null; l.off.set(0, 0, 0); l.step = l.lift = 0; }); return this;
  }

  /** Call once per frame with the time step in seconds. */
  update(dt) {
    dt = Math.min(dt, 0.1);
    this.#steer(dt); this.#blend(dt);
    this.applyPose(dt,dt);
  }

  // Authored paths supply the transform and gait phase. Advance breathing
  // and paw locks without running the autonomous steering a second time.
  samplePose(dt) {
    this.#blend(0);
    this.actions.Idle.time=(this.actions.Idle.time+dt)%this.actions.Idle.getClip().duration;
    this.applyPose(0,Math.min(dt,.1));
  }

  applyPose(clipDt,dt) {
    this.touched.forEach((b, i) => b.quaternion.copy(this.rest[i]));    // back to the pure clip pose
    this.mixer.update(clipDt);
    this.touched.forEach((b, i) => this.rest[i].copy(b.quaternion));
    this.object.updateMatrixWorld(true);
    this.#bendBody(clipDt); if (this.detail !== 2) { this.#plantPaws(dt); this.#eyes(dt); }
  }

  // The front paws steer and the hind paws follow, like a real cat (and a bicycle).
  #steer(dt) {
    const v = this.vehicle, o = this.object, size = o.scale.x, L = WHEELBASE * size;
    let want = 0, err = 0;
    const standing = 1 - this.poses.reduce((s, n) => s + this.weights[n], 0);
    if (this.arrive.active && standing > 0.6) {
      const dx = this.arrive.target.x - o.position.x, dz = this.arrive.target.z - o.position.z, dist = Math.hypot(dx, dz);
      err = wrap(Math.atan2(dx, dz) - this.heading + (dist > 0.3 * size ? this.nudge : 0));
      if (Math.abs(err) < 1) this.closest = Math.min(this.closest, dist);
      if (dist < 0.05 * size || (dist < 0.3 * size && dist > this.closest + 0.02 * size)) this.arrive.active = false;
      else {
        v.maxSpeed = this.maxSpeed * size; v.update(dt);
        const sharp = clamp((Math.abs(err) - 0.35) / 1.0, 0, 1);         // slow down for sharp turns
        want = this.yield ? 0 : THREE.MathUtils.lerp(Math.max(v.getSpeed(), 0.16 * size), Math.min(this.maxSpeed, 0.34) * size, sharp);
      }
    }
    this.aim = err;
    this.speed = damp(this.speed, want, want < this.speed ? 7 : 5, dt);
    if (this.speed < 0.006) this.speed = 0;
    const most = Math.asin(clamp(3.6 * L / Math.max(this.speed, 0.01), 0, 0.93));
    this.bend = damp(this.bend, this.arrive.active ? clamp(err * 1.2, -most, most) : 0, 5.5, dt);
    this.turn = this.speed * Math.sin(this.bend) / L;
    const rear = this.speed * Math.cos(this.bend) * dt, k = REAR * size;
    o.position.x += Math.sin(this.heading) * (k + rear); o.position.z += Math.cos(this.heading) * (k + rear);
    this.heading += this.turn * dt;
    o.position.x -= Math.sin(this.heading) * k; o.position.z -= Math.cos(this.heading) * k;
    o.rotation.y = this.heading;
    const vs = this.arrive.active ? v.getSpeed() : 0;                    // arrival speed
    v.position.set(o.position.x, o.position.y, o.position.z);
    v.velocity.set(Math.sin(this.heading) * vs, 0, Math.cos(this.heading) * vs);
  }

  #blend(dt) {
    const goal = {}, A = this.actions, s = this.speed / this.object.scale.x, p = this.pose;
    if (p) {
      goal[p] = 1;
      const a = A[p], next = POSES[p];
      if (next !== 'loop' && a.time > a.getClip().duration - 0.3) { this.pose = next; if (next) A[next].time = 0; }
    } else if (s < GAITS[0][1] || this.gaits.length < 2) {
      const k = THREE.MathUtils.smoothstep(s, 0, 0.15); goal.Idle = 1 - k; goal[this.gaits[0][0]] = k;
    } else {
      const i = Math.max(1, GAITS.findIndex(g => s <= g[1])) || 1, j = s > GAITS[2][1] ? 2 : i;
      const [a, sa] = GAITS[j - 1], [b, sb] = GAITS[j], k = THREE.MathUtils.smoothstep(s, sa + (sb - sa) * 0.15, sa + (sb - sa) * 0.8);
      goal[a] = 1 - k; goal[b] = k;
    }
    let stride = 0, sum = 0;
    for (const n in this.weights) {
      sum += this.weights[n] = damp(this.weights[n], goal[n] ?? 0, n in POSES || p ? 7 : 10, dt);
      const g = this.gaits.find(g => g[0] === n); if (g) stride += (goal[n] ?? 0) * g[2];
    }
    // all gaits share one phase, driven by distance covered
    if (stride > 0) this.phase = (this.phase + s * dt / Math.max(stride, 0.2)) % 1;
    for (const n in this.weights) {
      const w = this.weights[n] / sum;
      A[n].setEffectiveWeight(w < 0.002 ? 0 : w);
      if (this.gaits.some(g => g[0] === n)) { A[n].timeScale = 0; A[n].time = this.phase * A[n].getClip().duration; }
      else A[n].timeScale = n !== 'Idle' && w < 0.002 ? 0 : 1;
    }
  }

  // Rotates a bone around a world axis without disturbing its parents.
  #rotate(bone, q) {
    bone.parent.getWorldQuaternion(Q1);
    bone.quaternion.premultiply(Q2.copy(Q1).invert().multiply(q).multiply(Q1));
    bone.updateMatrixWorld(true);
  }

  #bendBody(dt) {
    const curve = clamp(this.bend * 0.85, -0.8, 0.8);
    if (Math.abs(curve) > 1e-3) for (const [b, k] of this.spine) this.#rotate(b, QA.setFromAxisAngle(UP, curve * k));
    this.swish = damp(this.swish, clamp(-this.turn * 0.28, -0.7, 0.7), 4, dt);          // the tail trails behind
    if (Math.abs(this.swish) > 1e-3) for (const b of this.tail) this.#rotate(b, QA.setFromAxisAngle(UP, this.swish / 4));

    if(this.tailLift){
      const axis=VA.set(Math.cos(this.heading),0,-Math.sin(this.heading));
      for(const b of this.tail)this.#rotate(b,QA.setFromAxisAngle(axis,this.tailLift/4));
    }
    let yaw = 0, pitch = 0; const chest = this.heading + curve;
    if (this.arrive.active) { yaw = clamp(wrap(this.heading + this.aim - chest), -0.9, 0.9); pitch = 0.06; }
    else if (this.lookTarget && (!this.pose || this.pose === 'Sit' || this.pose === 'IdleAlert')) {
      const t = this.lookTarget.isObject3D ? this.lookTarget.getWorldPosition(VA) : VA.copy(this.lookTarget);
      const d = t.sub(this.neck[2][0].getWorldPosition(VB)), y = wrap(Math.atan2(d.x, d.z) - chest);
      if (Math.abs(y) < 2.2) { yaw = clamp(y, -1.15, 1.15); pitch = clamp(-Math.atan2(d.y, Math.hypot(d.x, d.z)), -0.6, 0.5); }
    }
    this.yaw = damp(this.yaw, yaw, 6, dt); this.pitch = damp(this.pitch, pitch, 5, dt);
    if (Math.abs(this.yaw) + Math.abs(this.pitch) < 1e-3) return;
    const right = new THREE.Vector3(Math.cos(chest), 0, -Math.sin(chest));
    for (const [b, k] of this.neck) this.#rotate(b, QA.setFromAxisAngle(UP, this.yaw * k).multiply(QB.setFromAxisAngle(right, this.pitch * k)));
  }

  // A paw that touches the ground stays where it landed. If the body moves too far from it,
  // or the cat stops with its legs apart, the paw lifts and steps back into place.
  #plantPaws(dt) {
    const o = this.object, size = o.scale.x, ground = o.position.y, standing = this.speed === 0;
    const walking = this.weights.Idle + this.gaits.reduce((t, g) => t + this.weights[g[0]], 0) > 0.6;
    const shorter = 1 - Math.cos(this.bend), fx = Math.sin(this.heading), fz = Math.cos(this.heading);
    let busy = this.legs.some(l => l.step > 0);
    for (const leg of this.legs) {
      const [U, K, A, F] = leg.bones, f = F.getWorldPosition(P1), raw = P7.copy(f);
      // in a turn the hind paws cover less ground than the front ones, so shorten their stride to match
      if (leg.hind && walking) { const z = (f.x - o.position.x) * fx + (f.z - o.position.z) * fz - HIND_MID * size; f.x -= fx * z * shorter; f.z -= fz * z * shorter; }
      const down = walking && f.y - ground < (leg.rest + 0.005) * size;
      if (leg.step > 0) {
        leg.step = Math.max(0, leg.step - dt / 0.2);
        const k = leg.step * leg.step * (3 - 2 * leg.step);
        leg.off.copy(leg.from).multiplyScalar(k); leg.lift = Math.sin(Math.PI * leg.step) * 0.016 * size;
        leg.lock = null; if (leg.step === 0) leg.lift = 0;
      } else if (down) {
        leg.lock ??= f.clone().add(leg.off);
        leg.off.set(leg.lock.x - f.x, 0, leg.lock.z - f.z);
        const far = leg.off.length();
        if (far > 0.06 * size) { leg.off.multiplyScalar(0.06 * size / far); leg.lock.copy(f).add(leg.off); }
        if (standing ? far > 0.01 * size && !busy : far > 0.034 * size) { leg.step = 1; leg.from.copy(leg.off); busy = true; }
      } else { leg.lock = null; leg.off.multiplyScalar(Math.exp(-16 * dt)); }
      const move = P8.copy(f).sub(raw).add(leg.off); move.y = leg.lift;
      if (this.tapWeight && leg === this.legs[this.tapLeg]) {
        move.lerp(P6.copy(this.tapPoint).sub(raw),this.tapWeight);
      }
      if (move.lengthSq() < 1e-8) continue;

      const u = U.getWorldPosition(P2), k = K.getWorldPosition(P3), a = A.getWorldPosition(P4);
      A.getWorldQuaternion(QA);
      const l1 = k.distanceTo(u), l2 = a.distanceTo(k), dir = P5.copy(a).add(move).sub(u), d = clamp(dir.length(), Math.abs(l1 - l2) * 1.02, (l1 + l2) * 0.998);
      dir.normalize();
      const side = P6.copy(k).sub(u); side.addScaledVector(dir, -side.dot(dir)).normalize();
      const cos = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), sin = Math.sqrt(Math.max(0, 1 - cos * cos));
      const knee = VA.copy(dir).multiplyScalar(cos).addScaledVector(side, sin);
      this.#rotate(U, QB.setFromUnitVectors(VB.copy(k).sub(u).normalize(), knee));
      const goal = P5.multiplyScalar(d).add(u);
      K.getWorldPosition(P3); A.getWorldPosition(P4);
      this.#rotate(K, QB.setFromUnitVectors(P4.sub(P3).normalize(), goal.sub(P3).normalize()));
      A.quaternion.copy(K.getWorldQuaternion(Q1).invert().multiply(QA)); A.updateMatrixWorld(true);   // keep the paw flat
    }
  }

  #eyes(dt) {
    let shut = this.weights.Sleep > 0.4 ? 1 : this.squint;
    this.nextBlink -= dt; if (this.nextBlink < 0) { shut = 1; if (this.nextBlink < -0.12) this.nextBlink = 2 + Math.random() * 4; }
    this.blink = damp(this.blink, shut, this.weights.Sleep > 0.1 ? 4 : 28, dt); this.uniforms.uBlink.value = this.blink < 0.02 ? 0 : this.blink;
  }
}
const Q1 = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), QA = new THREE.Quaternion(), QB = new THREE.Quaternion();
const [VA, VB, P1, P2, P3, P4, P5, P6, P7, P8] = Array.from({ length: 10 }, () => new THREE.Vector3());

return {Cat,CATS,COATS}
}
