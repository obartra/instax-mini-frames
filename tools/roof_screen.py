# SPDX-License-Identifier: MIT
"""Necessary stock screen only. Does not certify sockets or infer assembly pose."""
import argparse
from io import BytesIO
from itertools import product
from pathlib import Path
import re
from zipfile import ZipFile
import numpy as np
from back_registry import ROOT, read, LEDGER, require, subjects


def triangles(path):
    with ZipFile(path) as z:
        data = z.read('Universal/Front.3mf')
    with ZipFile(BytesIO(data)) as z:
        raw = z.read('3D/3dmodel.model')
    require(not re.search(rb'<component [^>]*transform=',raw),path)
    for mesh in re.findall(rb'<mesh>(.*?)</mesh>',raw,re.S):
        verts = re.findall(rb'<vertex x="([^"]+)" y="([^"]+)" z="([^"]+)"',mesh)
        faces = re.findall(rb'<triangle v1="(\d+)" v2="(\d+)" v3="(\d+)"',mesh)
        require(len(verts)==mesh.count(b'<vertex ') and len(faces)==mesh.count(b'<triangle '),path)
        yield np.array(verts,float)[np.array(faces,int)]


def highest(tris,x,y):
    a,b,c = tris.transpose(1,0,2)
    u,v = b-a,c-a
    dx,dy = x-a[:,0],y-a[:,1]
    det = u[:,0]*v[:,1]-u[:,1]*v[:,0]
    with np.errstate(divide='ignore',invalid='ignore'):
        s = (dx*v[:,1]-dy*v[:,0])/det
        t = (dy*u[:,0]-dx*u[:,1])/det
        inside = (s>=-1e-9)&(t>=-1e-9)&(s+t<=1+1e-9)
        return (a[:,2]+s*u[:,2]+t*v[:,2])[inside].max(initial=-1)


def screen(path, origin, portrait, offsets):
    # At nine points inside each B2 socket ceiling, ask whether even the
    # highest exterior surface could support a 0.4 mm roof over Z 1.9.
    step = np.array([29,30] if portrait else [30,29])
    stencil = list(product(*([(-.7,0,.7),(-1,0,1)] if portrait else [(-1,0,1),(-.7,0,.7)])))
    options = list(product(offsets,repeat=2))
    minima = np.full(len(options),np.inf)
    meshes = list(triangles(path))
    require(meshes,path)
    for signs in product((-1,1),repeat=2):
        center = origin + step*signs
        local = []
        for m in meshes:
            xy = m[:,:,:2]
            radius = max(offsets)+1.1
            keep = ((xy.min(axis=1)<=center+radius)&(xy.max(axis=1)>=center-radius)).all(axis=1)
            local.append(m[keep])
        near = np.concatenate(local)
        for i,offset in enumerate(options):
            minima[i] = min(minima[i],min(highest(near,*(center+offset+p)) for p in stencil))
    print(path.name, len(options), int((minima>=2.3-1e-6).sum()), options[minima.argmax()],
          round(float(minima.max()),3),flush=True)


if __name__=='__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('folder', type=Path)
    args = parser.parse_args()
    for key,row in read(LEDGER)['pairs'].items():
        if key.startswith('rococo-'):
            path = args.folder/Path(row['downloads'][0]).name
            # Bounded hypotheses around original plate center, not recovered film poses.
            origin = np.array([128.,128.])
            portrait = key in ('rococo-portrait-oval','rococo-segmental-arch')
            offsets = [-3,0,3]
        elif key.startswith('greco-roman-'):
            path = ROOT/'website/downloads'/row['downloads'][0]
            a = row['assembly']
            origin = np.array(a['film_center_xy_mm'])
            portrait = a['film_dimensions_mm'][0]==54
            offsets = [-.5,0,.5]
        else:
            continue
        require(subjects(path)[0]==row['members'],key)
        screen(path,origin,portrait,offsets)
