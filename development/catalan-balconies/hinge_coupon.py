"""True-scale Catalan balcony shutter hinge coupon, units mm."""
import argparse
import json
from pathlib import Path
from xml.etree import ElementTree as ET
from zipfile import ZipFile, ZIP_DEFLATED
import cadquery as cq
import trimesh
import numpy as np
R, Z, T, L, K = 1.8, 1.95, 1.6, 30.0, 7.0
WIDTH, CONE, SOCKET = 10.0, 1.0, 1.0
V = cq.Vector

def box(x0,x1,y0,y1,z0=0,z1=T):
    return cq.Solid.makeBox(x1-x0,y1-y0,z1-z0,V(x0,y0,z0))

def cyl(radius,lo,hi):
    return cq.Solid.makeCylinder(radius,hi-lo,V(0,lo,Z),V(0,1,0))

def cone(radius,y,sign):
    return cq.Solid.makeCone(radius,0,radius,V(0,y,Z),V(0,sign,0))

def hinge(gap,mark,pin=False):
    a,b=box(-WIDTH,-R-gap,0,L),box(R+gap,WIDTH,0,L)
    for lo,hi in ((0,K),(L-K,L)):
        a=a.fuse(box(-WIDTH,0,lo,hi),cyl(R,lo,hi))
    lo,hi=K+gap,L-K-gap
    b=b.fuse(box(0,WIDTH,lo,hi),cyl(R,lo,hi))
    if pin:
        bore=cyl(1.0,-1,L+1)
        a,b=a.cut(bore),b.cut(bore)
    else:
        b=b.fuse(cone(CONE,lo,-1),cone(CONE,hi,1))
        a=a.cut(cone(SOCKET,K,-1),cone(SOCKET,L-K,1))
    for i in range(mark):
        a=a.cut(cq.Solid.makeCylinder(.9,T+2,V(-WIDTH+2,4+4*i,-1)))
    return a.clean(),b.clean()

def mesh(shape):
    v,f=shape.tessellate(.015,.08)
    m=trimesh.Trimesh(np.array([p.toTuple() for p in v]),np.array(f))
    m.update_faces(m.nondegenerate_faces()); m.remove_unreferenced_vertices()
    assert m.is_watertight and m.is_winding_consistent and m.volume>0
    return m

def write_3mf(path,m):
    model=ET.Element('model',{'xmlns':'http://schemas.microsoft.com/3dmanufacturing/core/2015/02','unit':'millimeter'})
    resources,build=ET.SubElement(model,'resources'),ET.SubElement(model,'build')
    obj=ET.SubElement(resources,'object',{'id':'1','type':'model'})
    geo=ET.SubElement(obj,'mesh')
    vs,fs=ET.SubElement(geo,'vertices'),ET.SubElement(geo,'triangles')
    for x,y,z in m.vertices:
        ET.SubElement(vs,'vertex',dict(x=f'{x:.12g}',y=f'{y:.12g}',z=f'{z:.12g}'))
    for a,b,c in m.faces:
        ET.SubElement(fs,'triangle',dict(v1=str(a),v2=str(b),v3=str(c)))
    ET.SubElement(build,'item',{'objectid':'1'})
    with ZipFile(path,'w',ZIP_DEFLATED) as z:
        z.writestr('3D/3dmodel.model',ET.tostring(model,encoding='utf-8',xml_declaration=True))
        z.writestr('[Content_Types].xml','<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>')
        z.writestr('_rels/.rels','<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>')

def generate(out):
    out.mkdir(parents=True,exist_ok=True)
    report,plate=[],[]
    for index,(gap,pin) in enumerate(((.3,False),(.4,False),(.5,False),(.5,True)),1):
        a,b=hinge(gap,index,pin)
        assert all(s.isValid() and len(s.Solids())==1 for s in (a,b))
        maximum=max(a.intersect(b.rotate((0,0,Z),(0,1,Z),-angle)).Volume() for angle in range(0,181,5))
        assert maximum<1e-6,(index,maximum)
        pull=a.intersect(b.translate(V(1,0,0))).Volume()
        if not pin:
            assert pull>0,'cone did not resist outward displacement'
        meshes=[mesh(a),mesh(b)]
        name=f'{index}-'+('filament-pin' if pin else f'pip-{gap:.1f}mm')
        combined=trimesh.util.concatenate(meshes)
        combined.export(out/(name+'.stl'))
        write_3mf(out/(name+'.3mf'),combined)
        combined.apply_translation((WIDTH+(index-1)*25,0,0))
        plate.append(combined)
        report.append(dict(coupon=name,gap_mm=gap,pin_bore_mm=2.0 if pin else None,max_intersection_mm3=maximum,tested_angles=37,outward_1mm_overlap_mm3=pull,closed_meshes=2))
    combined=trimesh.util.concatenate(plate)
    combined.export(out/'Hinge-Coupon.stl')
    write_3mf(out/'Hinge-Coupon.3mf',combined)
    print(json.dumps(report,indent=2))

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--out',type=Path,default=Path('hinge-coupon'))
    generate(parser.parse_args().out)
