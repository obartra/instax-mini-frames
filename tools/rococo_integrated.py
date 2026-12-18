# SPDX-License-Identifier: MIT
"""Build one bed-supported, height-colored front from the released carving."""
from io import BytesIO
from zipfile import ZipFile, ZIP_DEFLATED
import re
import numpy as np
import manifold3d as md
from scipy import ndimage as nd
from scipy.spatial import Delaunay
from back_registry import mat_assembly, require
from consolidate_pairs import mesh
from kumiko_trials import solid
from compare_carriers import scene

HEIGHT = 2.30
SWAP = 2.68
PITCH = .125


def registration(data, key):
    row = mat_assembly(data, key)
    rot = np.linalg.matrix_power(np.array([[0,-1,0],[1,0,0],[0,0,1]]), row['turns'])
    xy = np.array(data['pairs'][key]['registration']['sheet_center_xy']) + rot[:2,:2] @ row['shift_xy']
    return rot, xy


def triangles(raw, xy):
    """Bound memory even for the 440 MB Botanical source XML."""
    with ZipFile(BytesIO(raw)) as z:
        with z.open('3D/3dmodel.model') as stream:
            tail = b''
            points = []
            while chunk := stream.read(2**20):
                text = tail + chunk
                end = text.rfind(b'>')+1
                tail = text[end:]
                for section in text[:end].split(b'</mesh>'):
                    vertices = re.findall(rb'<vertex x="([^"]+)" y="([^"]+)" z="([^"]+)"',section)
                    if vertices:
                        if isinstance(points, np.ndarray):
                            points = []
                        points.append(np.array(vertices,float))
                    faces = re.findall(rb'<triangle v1="(\d+)" v2="(\d+)" v3="(\d+)"',section)
                    if faces:
                        if isinstance(points,list):
                            points = np.concatenate(points)
                            points[:,:2] -= xy
                            points[:,2] += HEIGHT
                            points = points.astype('f')
                        yield points[np.array(faces,np.int32)]


def relief(parts):
    """Machinable height envelope. Every XY column stands on the bed."""
    world, bindings = scene(parts)
    bounds = np.array([np.abs(p).max((0,1)) for p in parts]).max(0)
    nx,ny = np.ceil(bounds[:2]/PITCH).astype(int)+8
    z = np.zeros((ny*2+1,nx*2+1),'f')
    for j in range(0,len(z),60):
        section = z[j:j+60]
        y,x = np.indices(section.shape,dtype='f')
        origins = np.float32(np.c_[(x.ravel()-nx)*PITCH,(y.ravel()+j-ny)*PITCH,np.full(x.size,32)])
        hit = world.run(origins,np.tile(np.float32([0,0,-1]),(len(origins),1)),output=1)
        section[:] = np.where(hit['geomID']>=0,32-hit['tfar'],0).reshape(section.shape)
    del world,bindings
    # Remove isolated sub-nozzle islands, keep cut-through scrollwork.
    mask = nd.binary_opening(nd.binary_closing(z>0,iterations=2),iterations=1)
    components,n = nd.label(mask)
    mask &= np.bincount(components.ravel())[components] > 40
    missing = mask & (z==0)
    z[missing] = nd.maximum_filter(z,5)[missing]
    z[mask] = np.maximum(z[mask],HEIGHT+.08)
    z[~mask] = -.15
    # Retain the full sampling pitch on contours and fine relief. Flat
    # surfaces only need occasional vertices. Triangulate in the XY plane.
    y,x = np.indices(z.shape,dtype=np.int32)
    edge = nd.binary_dilation(mask) ^ nd.binary_erosion(mask)
    keep = edge | (mask & ((np.abs(nd.laplace(z))>.045) | ((x%2==0)&(y%2==0))))
    yy,xx = np.where(keep)
    uv = np.c_[xx-nx,yy-ny]*PITCH
    # A tiny fixed perturbation removes cocircular ambiguity on the grid.
    uv += np.random.default_rng(28).uniform(-1e-5,1e-5,uv.shape)
    p = np.vstack(([[-100,-100,-2],[100,-100,-2],[100,100,-2],[-100,100,-2]],np.c_[uv,z[keep]]))
    f = Delaunay(p[:,:2]).simplices
    shell = solid(p,np.vstack((f,[[0,2,1],[0,3,2]])))
    return shell.simplify(.013).trim_by_plane((0,0,1),0)


def write(path, template, body):
    data = body.to_mesh64()
    v,f = data.vert_properties,data.tri_verts
    with ZipFile(BytesIO(template)) as src, ZipFile(path,'w',ZIP_DEFLATED,compresslevel=4) as dst:
        for name in src.namelist():
            raw = src.read(name)
            if name == '3D/3dmodel.model':
                with dst.open(name,'w') as out:
                    out.write(raw.split(b'<vertices>')[0]+b'<vertices>')
                    for arr,fmt,end in [(v,b'<vertex x="%.9f" y="%.9f" z="%.9f"/>',b'</vertices><triangles>'),
                                        (f,b'<triangle v1="%d" v2="%d" v3="%d"/>',b'</triangles>')]:
                        for i in range(0,len(arr),10000):
                            out.write(b''.join(fmt%tuple(r) for r in arr[i:i+10000].tolist()))
                        out.write(end)
                    out.write(raw.split(b'</triangles>')[1].replace(b'<item ',b'<item transform="1 0 0 0 1 0 0 0 1 90 90 0" '))
            else:
                dst.writestr(name,raw)


def build(data,key,source,seat,path):
    rot,xy = registration(data,key)
    parts = list(triangles(source,xy))
    art = relief(parts)
    del parts
    # Restore the exact common mating surfaces, including blind pegs,
    # locator and flared aperture. Keep support outside the old mat.
    rim = solid(*mesh(seat))
    outer = max(rim.slice(2).to_polygons(),key=lambda p:np.ptp(p,axis=0).prod())
    blank = md.CrossSection([outer]).extrude(HEIGHT)
    def orient(m):
        return m.rotate((0,0,90*mat_assembly(data,key)['turns']))
    tooling = [m for m in (blank - rim).decompose() if m.volume() < 100]
    require(len(tooling) == 8, 'socket and registration detail')
    body = (art + orient(rim)) - orient(md.Manifold.batch_boolean(tooling, md.OpType.Add))
    pieces = body.decompose()
    biggest = max(pieces,key=lambda m:m.volume())
    lost = body.volume()-biggest.volume()
    print(key, 'islands',len(pieces)-1, 'volume removed',round(lost,2), 'triangles',biggest.num_tri(),flush=True)
    require(biggest.status()==md.Error.NoError and lost<100, key+' integration')
    write(path,seat,biggest)
    return biggest
