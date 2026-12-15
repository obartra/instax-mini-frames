#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Regenerate ten reviewed source-specific standard Fronts. No CAD optimization, slicer or network."""
from pathlib import Path
import argparse,gzip,hashlib,io,json,math,struct,zipfile,xml.etree.ElementTree as ET
NS='{http://schemas.microsoft.com/3dmanufacturing/core/2015/02}'
IDENTITY=[1.,0.,0.,0.,1.,0.,0.,0.,1.,0.,0.,0.]
def sha(data):return hashlib.sha256(data).hexdigest()
def digest_vertices(v):return sha(b''.join(struct.pack('<ddd',*p)for p in v))
def digest_faces(f):return sha(b''.join(struct.pack('<qqq',*p)for p in f))
def read_3mf(data):
 with zipfile.ZipFile(io.BytesIO(data))as z:r=ET.fromstring(z.read('3D/3dmodel.model'))
 if r.get('unit','millimeter')!='millimeter':raise ValueError('Non-millimeter source')
 resources=r.find(NS+'resources');objects={o.get('id'):o for o in resources.findall(NS+'object')};meshes=[]
 def walk(oid,transform=None,stack=()):
  if oid in stack:raise ValueError('Cyclic source component')
  if transform and list(map(float,transform.split()))!=IDENTITY:raise ValueError('Unexpected nonidentity source pose; review a new recipe')
  o=objects[oid];m=o.find(NS+'mesh')
  if m is not None:
   v=[[float(e.get(k)) for k in 'xyz']for e in m.find(NS+'vertices')];f=[[int(e.get(k))for k in ['v1','v2','v3']]for e in m.find(NS+'triangles')];meshes.append((v,f))
  for c in o.findall(NS+'components/'+NS+'component'):
   if any(k.endswith('path')for k in c.attrib):raise ValueError('External source resource not in this reviewed contract')
   walk(c.get('objectid'),c.get('transform'),stack+(oid,))
 for b in r.findall(NS+'build/'+NS+'item'):walk(b.get('objectid'),b.get('transform'))
 if len(meshes)!=1:raise ValueError('Expected one built source mesh')
 v,f=meshes[0]
 if not all(math.isfinite(x)for p in v for x in p):raise ValueError('Nonfinite coordinate')
 if any(len(set(t))!=3 or min(t)<0 or max(t)>=len(v)for t in f):raise ValueError('Invalid source face index')
 return v,f

def write_3mf(path,v,f,title):
 ET.register_namespace('',NS[1:-1]);r=ET.Element(NS+'model',unit='millimeter');res=ET.SubElement(r,NS+'resources');obj=ET.SubElement(res,NS+'object',id='1',type='model',name=title);mesh=ET.SubElement(obj,NS+'mesh');vv=ET.SubElement(mesh,NS+'vertices');ff=ET.SubElement(mesh,NS+'triangles')
 for p in v:ET.SubElement(vv,NS+'vertex',**{k:repr(x)for k,x in zip('xyz',p)})
 for p in f:ET.SubElement(ff,NS+'triangle',**{k:str(x)for k,x in zip(['v1','v2','v3'],p)})
 ET.SubElement(ET.SubElement(r,NS+'build'),NS+'item',objectid='1');members={'[Content_Types].xml':b'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>','_rels/.rels':b'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>','3D/3dmodel.model':ET.tostring(r,encoding='utf-8',xml_declaration=True)}
 with zipfile.ZipFile(path,'x',zipfile.ZIP_DEFLATED)as z:
  for name,data in members.items():
   info=zipfile.ZipInfo(name,date_time=(2026,1,1,0,0,0));info.compress_type=zipfile.ZIP_DEFLATED;z.writestr(info,data)

def write_stl(path,v,f):
 with path.open('x',encoding='ascii',newline='\n')as out:
  out.write('solid reviewed_standard_front\n')
  for tri in f:
   out.write('  facet normal 0 0 0\n    outer loop\n')
   for i in tri:out.write('      vertex '+' '.join(repr(x)for x in v[i])+'\n')
   out.write('    endloop\n  endfacet\n')
  out.write('endsolid reviewed_standard_front\n')

def regenerate(repo,bundle,sid,out,stl=False):
 manifest=json.loads((bundle/'manifest.json').read_text());row=next(r for r in manifest['frames']if r['id']==sid)
 target=out/(sid+'-Front.3mf')
 if target.exists() or target.is_symlink():raise FileExistsError(target)
 if stl and ((out/(sid+'-Front.stl')).exists() or (out/(sid+'-Front.stl')).is_symlink()):raise FileExistsError(out/(sid+'-Front.stl'))
 for asset in manifest['engineering_assets']:
  if sha((bundle/asset['path']).read_bytes())!=asset['sha256']:raise ValueError('Engineering operand integrity failure: '+asset['path'])
 archive=repo/row['source_archive'];blob=archive.read_bytes()
 if sha(blob)!=row['source_archive_sha256']:raise ValueError('Source archive differs; this recipe requires independent review for a new source')
 with zipfile.ZipFile(io.BytesIO(blob))as z:source=z.read(row['source_member'])
 if sha(source)!=row['source_3mf_sha256']:raise ValueError('Source member differs')
 sv,sf=read_3mf(source);recipebytes=(bundle/row['recipe']).read_bytes()
 if sha(recipebytes)!=row['recipe_sha256']:raise ValueError('Patch recipe differs')
 recipe=json.loads(gzip.decompress(recipebytes))
 if digest_vertices(sv)!=recipe['source_vertices_float64_le_sha256']or digest_faces(sf)!=recipe['source_faces_int64_le_sha256']:raise ValueError('Source ordered arrays differ')
 added=[[float.fromhex(x)for x in p]for p in recipe['new_vertices_hex']];v=[sv[i]if i>=0 else added[-1-i]for i in recipe['vertex_origin']];f=recipe['faces']
 if digest_vertices(v)!=row['vertices_float64_le_sha256']or digest_faces(f)!=row['faces_int64_le_sha256']:raise ValueError('Regenerated target differs from independently reviewed ordered geometry')
 out.mkdir(parents=True,exist_ok=True)
 write_3mf(target,v,f,row['name']);vv,ff=read_3mf(target.read_bytes())
 if digest_vertices(vv)!=row['vertices_float64_le_sha256']or digest_faces(ff)!=row['faces_int64_le_sha256']:raise ValueError('Saved 3MF readback differs')
 if stl:write_stl(out/(sid+'-Front.stl'),v,f)
 return {'id':sid,'source_archive_sha256':sha(blob),'source_3mf_sha256':sha(source),'recipe_sha256':sha(recipebytes),'saved_3mf_sha256':sha(target.read_bytes()),'vertices':len(v),'faces':len(f),'ordered_geometry_matches_reviewed_target':True,'native_pass_inferred':False,'public_adoption':False}

def main():
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('--repo',type=Path,required=True);p.add_argument('--bundle',type=Path,default=Path(__file__).resolve().parent);p.add_argument('--id',required=True);p.add_argument('--out',type=Path,required=True);p.add_argument('--stl',action='store_true');a=p.parse_args();print(json.dumps(regenerate(a.repo.resolve(),a.bundle.resolve(),a.id,a.out.resolve(),a.stl),indent=2))
if __name__=='__main__':main()
