"""Generate the standalone renderer from the existing Three.js dependency."""
from pathlib import Path
src=Path('dist/study/atelier.js').read_text()
three=src[src.index('\n')+1:src.index('var _p=new N,Rh=')]
exports="""kr as Renderer,Ai as Scene,Zt as Camera,N as V,Ze as Color,rt as Group,Qe as Mesh,Rn as Box,gn as Cone,Si as Sphere,Mt as Standard,_t as Basic,xn as Shader,Qn as Sun,cs as Sky,us as Lamp,Do as Instances,Mn as Texture,lt as Geometry,nt as Attribute,Fo as Points,Er as PointMaterial,un as Target,tn as Plane,Xt as Node,ve as Vec2,ut as FloatAttribute,ko as Capsule,Fi as Lathe,Wt as Physical,Vn as Torus,Pr as Shape,Ko as Extrude,Un as ClipPlane"""
Path('dist/island-engine.js').write_text(three+'\nexport {'+exports+'}\n'+src[src.index('/*! Bundled license information:'):])
