"""Current hash-bound frame geometry exports and official-model process adapters.
No design, machine Gcode or printer operation is changed. Scratch stays in RAM.
"""
from pathlib import Path
import sys,os,json,hashlib,zipfile,xml.etree.ElementTree as ET,io,copy,re,struct,plistlib
from array import array
sys.path[:0]=['/Users/os/repos/baroque-instax-frames/.runtime','/Users/os/repos/baroque-instax-frames/source']
import numpy as np
import trimesh
ROOT=Path('/Users/os/Documents/Codex/2026-11-18/new-realtime-voice-chat');REPO=Path('/Users/os/repos/baroque-instax-frames');RAM=Path('/Volumes/FrameFormatsRAM');SITE=RAM/'site/.sites-checkout';OUT=Path(__file__).parent
PROFILES=Path('/Applications/BambuStudio.app/Contents/Resources/profiles/BBL');NS='http://schemas.microsoft.com/3dmanufacturing/core/2015/02';C='{'+NS+'}';ET.register_namespace('',NS)
sha=lambda p:hashlib.sha256(Path(p).read_bytes()).hexdigest()
def bound(r):
 p=Path(r['path']);assert sha(p)==r['sha256'],str(p);return p

def decode(z,name):
 stack=[];objs={};items=[];cur=None;materials={}
 with z.open(name)as f:
  for ev,e in ET.iterparse(f,events=('start','end')):
   tag=e.tag.rsplit('}',1)[-1]
   if ev=='start':
    stack.append(e)
    if tag=='model':assert e.get('unit','millimeter')=='millimeter'
    if tag=='object':cur=e.get('id');objs[cur]={'v':array('d'),'f':array('q'),'components':[],'color':(e.get('pid'),e.get('pindex'))}
    continue
   par=stack[-2]if len(stack)>1 else None
   if tag=='base':materials.setdefault(par.get('id'),[]).append(e.get('displaycolor','#F5F3ED'));e.clear()
   elif tag=='vertex':objs[cur]['v'].extend(float(e.get(k))for k in 'xyz');e.clear();par.clear()
   elif tag=='triangle':objs[cur]['f'].extend(int(e.get(k))for k in ['v1','v2','v3']);e.clear();par.clear()
   elif tag=='component':objs[cur]['components'].append(dict(e.attrib));e.clear()
   elif tag=='item':items.append(dict(e.attrib));e.clear()
   elif tag=='object':cur=None;e.clear()
   stack.pop()
 return objs,items,materials

def matrix(raw):
 m=np.eye(4)
 if raw:a=np.array([float(x)for x in raw.split()]);m[:3,:3]=a[:9].reshape(3,3).T;m[:3,3]=a[9:]
 assert np.allclose(m[:3,:3].T@m[:3,:3],np.eye(3),atol=1e-8),raw
 return m

def read(path):
 with zipfile.ZipFile(path)as z:
  # Small root metadata only; large native XML is streamed in decode().
  raw=z.read('3D/3dmodel.model')if z.getinfo('3D/3dmodel.model').file_size<100000 else b''
  colors={}
  if raw:
   r=ET.fromstring(raw)
   for b in r.findall('.//'+C+'basematerials'):colors[b.get('id')]=[p.get('displaycolor','#B87943')for p in b]
  cfg=json.loads(z.read('Metadata/project_settings.config'))if 'Metadata/project_settings.config'in z.namelist()else{}
  meta=ET.fromstring(z.read('Metadata/model_settings.config'))if 'Metadata/model_settings.config'in z.namelist()else None
  pmeta={p.get('id'):p for p in meta.findall('.//part')}if meta is not None else{}
  roles={k:p.get('subtype','normal_part')for k,p in pmeta.items()};assert all(x in ['normal_part','negative_part']for x in roles.values()),'Unsupported modifier'
  cache={};out=[];outroles=[]
  def resource(n):
   if n not in cache:cache[n]=decode(z,n)
   return cache[n]
  def visit(n,ident,t):
   ob=resource(n)[0][ident]
   if ob['components']:
    for comp in ob['components']:
     member=next((v.lstrip('/')for k,v in comp.items()if k.rsplit('}',1)[-1]=='path'),n);visit(member,comp['objectid'],t@matrix(comp.get('transform')))
   else:
    v=np.frombuffer(ob['v'],dtype='float64').reshape(-1,3);f=np.frombuffer(ob['f'],dtype='int64').reshape(-1,3);v=v@t[:3,:3].T+t[:3,3];assert np.isfinite(v).all()and f.min()>=0 and f.max()<len(v)
    pid,pindex=ob['color'];color=colors[pid][int(pindex or 0)]if pid in colors else '#F5F3ED'
    if ident in pmeta:
     vals={e.get('key'):e.get('value')for e in pmeta[ident].findall('metadata')};slot=int(vals.get('extruder','1'))-1;palette=cfg.get('filament_colour',[])
     if slot<len(palette):color=palette[slot]
    out.append((v,f,color));outroles.append(roles.get(ident,'normal_part'))
  objs,items,colors=resource('3D/3dmodel.model')
  assert items,'No build'
  for item in items:visit('3D/3dmodel.model',item['objectid'],matrix(item.get('transform')))
 if 'negative_part'in outroles:
  import manifold3d as mf
  solids=[];negatives=[]
  for (v,f,c),role in zip(out,outroles):
   mesh=mf.Mesh(v.astype('float32'),f.astype('uint32'));mesh.merge();solid=mf.Manifold(mesh);assert solid.status()==mf.Error.NoError,solid.status();(negatives if role=='negative_part'else solids).append(solid)
  assert len({c for (v,f,c),role in zip(out,outroles)if role=='normal_part'})==1,'Colored modifiers require per-color resolution'
  positive=mf.Manifold.batch_boolean(solids,mf.OpType.Add);negative=mf.Manifold.batch_boolean(negatives,mf.OpType.Add);resolved=positive-negative;assert resolved.status()==mf.Error.NoError and resolved.volume()>0
  mesh=resolved.to_mesh();v=np.asarray(mesh.vert_properties[:,:3],dtype=float);f=np.asarray(mesh.tri_verts,dtype='int64');test=trimesh.Trimesh(v,f,process=False);assert test.is_watertight and test.is_winding_consistent
  cfg['_portable_boolean_resolution']={'positive_components':len(solids),'negative_components':len(negatives),'positive_volume_mm3':positive.volume(),'resolved_volume_mm3':resolved.volume(),'status':str(resolved.status()),'watertight':True,'operation':'union(normals) minus union(negatives); source unchanged'}
  out=[(v,f,out[0][2])]
 return out,cfg

def source_index():
 result=[];hand=json.loads((REPO/'deliverables/slide-in-back-repair-2026-12-02/BACK-REPAIR-HANDOFF.json').read_text());release=json.loads((REPO/'publishing/v0.4.0-rc.2/release-manifest.json').read_text())
 for d in hand['designs']:
  slug=d['design_id'];r=next(x for x in release['designs']if x['id']==slug);front=d['front']['project'];p=Path(front['path'])
  if not p.exists():p=RAM/'recover'/f'{slug}-Front.3mf';assert sha(p)==front['sha256']
  result.append(dict(family='rococo',id=slug,title=r['name'],parts={'Front':{'path':str(p),'sha256':front['sha256']},'Back':d['back_editable']}))
 kroot=ROOT/'output/geometric-frame-prototypes-2026-12-03/k-series-3d/peg-fit';frames=json.loads((SITE/'dist/kumiko/frames.json').read_text())
 for f in frames:result.append(dict(family='kumiko',id=f['id'],title=f['title'],parts={p:{'path':str(kroot/f'{f["id"]}-{p}.3mf'),'sha256':sha(kroot/f'{f["id"]}-{p}.3mf')}for p in ['Front','Back']},settings={p:dict(path=str(SITE/'dist/kumiko'/f['files'][p]['url']),sha256=f['files'][p]['sha256'])for p in ['Front','Back']}))
 b=json.loads((ROOT/'output/space-age-collection-gallery/CURRENT-SOURCE-BINDINGS.json').read_text());current=json.loads(bound(b['manifest']).read_text())
 for f in current['designs']:
  parts={'Front':f['source']}
  if f.get('pair'):
   pair=json.loads(bound(f['pair']).read_text());assert pair['files']['Front']['sha256']==f['source']['sha256'];parts=pair['files']
  result.append(dict(family='space-age',id=f['id'],title=f['name'],parts=parts))
 return result

def system_profiles():
 cache={}
 def resolve(name):
  if name in cache:return cache[name]
  p=PROFILES/'process'/f'{name}.json';d=json.loads(p.read_text());out=resolve(d['inherits']).copy()if d.get('inherits')else{};out.update(d);cache[name]=out;return out
 machines=[]
 for p in (PROFILES/'machine').glob('*.json'):
  d=json.loads(p.read_text())
  if d.get('instantiation')=='true'and d.get('printer_variant')=='0.4':machines.append(d['name'])
 choices={}
 for machine in sorted(machines):
  choices[machine]={}
  for part,height in [('Front',.08),('Back',.2)]:
   candidates=[]
   for p in (PROFILES/'process').glob('*.json'):
    if not p.stem.startswith(('0.08','0.20'))or ' nozzle'in p.stem:continue
    d=resolve(p.stem)
    if machine not in d.get('compatible_printers',[])or abs(float(d.get('layer_height',0))-height)>.00001:continue
    score=(0 if ('Standard'in p.stem if part=='Back'else 'Extra Fine'in p.stem or 'High Quality'in p.stem)else 1,len(d.get('compatible_printers',[])),p.stem);candidates.append((score,p.stem))
   assert candidates,(machine,part);choices[machine][part]=min(candidates)[1]
 return choices

CONTENT=b'<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>'
REL=b'<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>'
def generic(meshes,path,title):
 lo=np.min([v.min(0)for v,f,c in meshes],0);hi=np.max([v.max(0)for v,f,c in meshes],0);offset=np.array([5-lo[0],5-lo[1],0]);assert lo[2]>=-1e-4,(title,lo);assert max((hi-lo)[:2])+10<180,(title,hi-lo)
 with zipfile.ZipFile(path,'w',zipfile.ZIP_DEFLATED,compresslevel=6)as z:
  z.writestr('[Content_Types].xml',CONTENT);z.writestr('_rels/.rels',REL)
  with z.open('3D/3dmodel.model','w')as f:
   def w(s):f.write(s.encode())
   w('<?xml version="1.0"?><model unit="millimeter" xml:lang="en-US" xmlns="'+NS+'"><metadata name="Title">'+title+'</metadata><resources><basematerials id="1">')
   for i,(_,_,color)in enumerate(meshes):w(f'<base name="Color {i+1}" displaycolor="{color[:7]}FF"/>')
   w('</basematerials>')
   for i,(v,faces,col)in enumerate(meshes):
    w(f'<object id="{i+2}" type="model" pid="1" pindex="{i}"><mesh><vertices>')
    for start in range(0,len(v),4000):w(''.join(f'<vertex x="{x:.17g}" y="{y:.17g}" z="{z:.17g}"/>'for x,y,z in v[start:start+4000]))
    w('</vertices><triangles>')
    for start in range(0,len(faces),8000):w(''.join(f'<triangle v1="{a}" v2="{b}" v3="{c}"/>'for a,b,c in faces[start:start+8000]))
    w('</triangles></mesh></object>')
   assembly=len(meshes)+2;w(f'<object id="{assembly}" type="model"><components>')
   for i in range(len(meshes)):w(f'<component objectid="{i+2}"/>')
   w(f'</components></object></resources><build><item objectid="{assembly}" transform="1 0 0 0 1 0 0 0 1 {offset[0]:.17g} {offset[1]:.17g} 0"/></build></model>')
 return {'offset_xy_mm':offset.tolist(),'bounds_mm':[lo.tolist(),hi.tolist()],'size_mm':(hi-lo).tolist()}

def binary_stl_bytes(v,faces):
 # Binary STL carries no units/color; source multipart grouping is retained separately.
 a=v[faces];n=np.cross(a[:,1]-a[:,0],a[:,2]-a[:,0]);lens=np.linalg.norm(n,axis=1);valid=lens>0;n[valid]/=lens[valid,None]
 rec=np.zeros(len(faces),dtype=[('normal','<f4',(3,)),('vertices','<f4',(3,3)),('attribute','<u2')]);rec['normal']=n;rec['vertices']=a
 err=float(np.abs(v-v.astype('float32').astype(float)).max());assert err<.00002
 return b'Instax frame; millimeters; import matching front color parts together'.ljust(80,b' ')+struct.pack('<I',len(faces))+rec.tobytes(),err


def stl_bytes(v,faces,preserve_precision=False):
 if not preserve_precision:return binary_stl_bytes(v,faces)
 # Back exports must preserve narrow stations that float32 can collapse.
 mesh=trimesh.Trimesh(v,faces,process=False)
 raw=trimesh.exchange.stl.export_stl_ascii(mesh).encode('ascii')
 parsed=trimesh.load_mesh(io.BytesIO(raw),file_type='stl',process=False)
 assert np.array_equal(mesh.triangles,parsed.triangles), 'STL coordinate serialization changed a source triangle'
 vertices,index=np.unique(parsed.vertices,axis=0,return_inverse=True)
 literal=trimesh.Trimesh(vertices,index[parsed.faces],process=False)
 cross=np.cross(literal.triangles[:,1]-literal.triangles[:,0],literal.triangles[:,2]-literal.triangles[:,0])
 components=trimesh.graph.connected_components(literal.face_adjacency,nodes=np.arange(len(literal.faces)),min_len=1,engine='scipy')
 assert len(components)==1 and literal.is_watertight and literal.is_winding_consistent and literal.volume>0 and np.all(np.any(cross!=0,axis=1)), 'Back STL is not one valid literal surface; repair source instead of exporting a malformed back'
 return raw,0.0

PROCESS_KEYS=['layer_height','initial_layer_print_height','sparse_infill_density','sparse_infill_pattern','wall_loops','top_shell_layers','bottom_shell_layers','top_shell_thickness','bottom_shell_thickness','bridge_speed','internal_bridge_speed','bridge_flow','detect_overhang_wall','enable_support','enable_prime_tower','raft_layers','brim_type','print_sequence','elefant_foot_compensation','initial_layer_speed','initial_layer_infill_speed','outer_wall_speed','inner_wall_speed','top_surface_speed','gap_infill_speed']
def main():
 scratch=RAM/'exports';scratch.mkdir(exist_ok=True);systems=system_profiles();index=source_index();records=[];presets={};
 families=os.environ.get('EXPORT_FAMILIES','').split(',')if os.environ.get('EXPORT_FAMILIES')else None
 previous=json.loads((OUT/'EXPORTS.json').read_text())['designs']if (OUT/'EXPORTS.json').exists()else[]
 if families:records=[x for x in previous if x['family']not in families];index=[x for x in index if x['family']in families]
 for design in index:
  prior=next((x for x in previous if x['family']==design['family']and x['id']==design['id']),None)
  if prior and prior.get('export_helper_sha256')==sha(__file__)and (scratch/prior['archive']).is_file()and sha(scratch/prior['archive'])==prior['sha256']:
   records.append(prior);print('REUSE',design['id'],flush=True);continue
  sid=design['id'];family=design['family'];name=re.sub('[^a-z0-9]+','-',design['title'].lower()).strip('-');zipname=f'{family}-{name}-3MF-STL.zip';archive=scratch/zipname;partrecords=[]
  with zipfile.ZipFile(archive,'w',zipfile.ZIP_DEFLATED,compresslevel=6)as pack:
   for part,ref in design['parts'].items():
    source=bound(ref);meshes,cfg=read(source)
    if design.get('settings'):cfg=json.loads(zipfile.ZipFile(bound(design['settings'][part])).read('Metadata/project_settings.config'))
    assert meshes
    target=scratch/f'{sid}-{part}.3mf';layout=generic(meshes,target,design['title']+' '+part)
    # 3MF readback: exact vertex/face arrays, only declared build translation changes.
    readback,_=read(target);shift=np.array(layout['offset_xy_mm']);assert len(readback)==len(meshes)
    for (v,f,c),(v2,f2,c2)in zip(meshes,readback):assert np.array_equal(f,f2)and np.max(np.abs(v+shift-v2))<1e-10 and c[:7].lower()==c2[:7].lower()
    pack.write(target,part+'.3mf');target.unlink();stls=[]
    for i,(v,faces,color)in enumerate(meshes):
     raw,error=stl_bytes(v,faces,preserve_precision=part=='Back');member=f'STL/{part}'+(f'-Color-{i+1:02d}'if len(meshes)>1 else'')+'.stl';pack.writestr(member,raw);stls.append(dict(member=member,sha256=hashlib.sha256(raw).hexdigest(),triangles=len(faces),max_float32_error_mm=error));del raw
    settings={k:cfg[k]for k in PROCESS_KEYS if k in cfg};settings.update(layer_height=cfg.get('layer_height','0.08'if part=='Front'else'0.20'),initial_layer_print_height='0.20',enable_support='0',enable_prime_tower='0',raft_layers='0',brim_type='no_brim',print_sequence='by layer')
    # Plain S sources have no native process: retain 15% as a documented starting setting.
    settings.setdefault('sparse_infill_density','15%');settings.setdefault('sparse_infill_pattern','gyroid')
    partrecords.append(dict(part=part,source={'path':str(source),'sha256':sha(source)},geometry_components=len(meshes),material_colors=[c for v,f,c in meshes],triangles=sum(len(f)for v,f,c in meshes),readback_vertex_face_arrays_exact_with_translation=True,layout=layout,STLs=stls,process_settings=settings,boolean_resolution=cfg.get('_portable_boolean_resolution')))
    del meshes,readback
   complete='Back'in design['parts'];readme=design['title']+'\n\n'+('Front and matching Back are separate printed pieces. Keep this pair together.\n'if complete else'This download contains the current front only. A matching back for this revision is not supplied.\n')+'\nAll geometry is in millimeters, at original size. The 3MF files preserve component registration and color grouping and contain no machine-specific Gcode. Open in your slicer with your actual printer selected. For Bambu Studio, use a 0.4 mm nozzle and import the matching design/printer process JSON from the shared Bambu preset pack. Select your own PLA and plate, assign your colors, then slice.\n\nSTL files do not carry colors or units. Import all Front Color files together as parts of ONE front; keep their relative coordinates. The matching Back is a separate piece. Keep source orientation and scale; center XY on your plate. Do not auto-drop each color part separately.\n\nSuggested process: front 0.08 mm, back 0.20 mm, first layer 0.20 mm; supports and prime tower off. Use the included design-specific process settings rather than copying another frame. Material and machine settings come from your selected official profiles. For height-based colors, use a filament change at the original model color boundary.\n\nUse three 6 x 3 mm magnets. Assemble the matching empty parts first, keep glue clear of the channel and flexible slots, and load the uncut photograph after curing.\n\nDesigns: CC0 1.0. Code/tools: MIT.\n';pack.writestr('README.txt',readme);pack.writestr('PRINT-SETTINGS.json',json.dumps({r['part']:r['process_settings']for r in partrecords},indent=2))
  with zipfile.ZipFile(archive)as z:assert z.testzip()is None
  rec=dict(export_helper_sha256=sha(__file__),family=family,id=sid,title=design['title'],complete_pair='Back'in design['parts'],parts=partrecords,archive=archive.name,bytes=archive.stat().st_size,sha256=sha(archive));records.append(rec);print('EXPORTED',family,sid,round(archive.stat().st_size/1e6,2),'MB',flush=True)
  (OUT/'EXPORTS.json').write_text(json.dumps({'scope':'Current geometry formats, no source changes or print dispatch. Generic 3MF, precision-preserving ASCII Back STL and binary Front STL, separate process adapters for each official 0.4mm machine profile.','designs':records},indent=2)+'\n')
 for design in records:
  family=design['family'];name=re.sub('[^a-z0-9]+','-',design['title'].lower()).strip('-')
  for partrec in design['parts']:
   part=partrec['part'];settings=partrec['process_settings']
   for machine,inherit in systems.items():
    model=machine.removeprefix('Bambu Lab ').removesuffix(' 0.4 nozzle');key=f'{family}/{name}/{part}-{model.replace(" ","-")}.json';label=f'{design["title"]} {part} @ {model}'
    presets[key]={'type':'process','name':label,'inherits':inherit['Front'if part=='Front'else'Back'],'from':'User','is_custom_defined':'1','version':'2.0.0.0','compatible_printers':[machine],**settings}
 path=scratch/'Bambu-Printer-Settings.zip'
 with zipfile.ZipFile(path,'w',zipfile.ZIP_DEFLATED)as z:
  for name,d in presets.items():assert not any('gcode'in k for k in d);z.writestr(name,json.dumps(d,indent=2))
  z.writestr('README.txt','Select your actual Bambu printer, 0.4 mm nozzle, plate and PLA in Bambu Studio. Import the JSON matching your design, part and printer using File > Import > Import Configs. Open/import the corresponding frame geometry, assign colors and slice. These are process-only presets inheriting the selected official system process; they do not carry machine startup/end Gcode, temperatures or filament settings. Keep the matching front/back pieces together.\n')
 matrix={'models':systems,'model_count':len(systems),'designs':len(records),'process_presets':len(presets),'profile_archive':path.name,'sha256':sha(path),'BambuStudio_version':plistlib.loads(Path('/Applications/BambuStudio.app/Contents/Info.plist').read_bytes())['CFBundleShortVersionString']}
 (OUT/'PRINTER-MATRIX.json').write_text(json.dumps(matrix,indent=2)+'\n');print('DONE',len(records),'designs',len(systems),'models',len(presets),'presets',flush=True)
if __name__=='__main__':main()
