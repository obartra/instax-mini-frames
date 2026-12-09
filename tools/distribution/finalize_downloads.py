"""Standard consumer packages: native Bambu3MF, universal3MF+STL, process settings.
Geometry is reused; model color/part metadata is retained. No cached Gcode.
"""
from pathlib import Path
import sys,json,zipfile,hashlib,copy,re,xml.etree.ElementTree as ET,subprocess
P=Path(__file__).parent;RAM=Path('/Volumes/FrameFormatsRAM/exports');SITE=Path('/Volumes/FrameFormatsRAM/site/.sites-checkout');D=json.loads((P/'DOWNLOADS.json').read_text());R=Path('/Users/os/Documents/Codex/2026-11-18/new-realtime-voice-chat');CORE='http://schemas.microsoft.com/3dmanufacturing/core/2015/02';ET.register_namespace('',CORE)
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
frames={family:{f['id']:f for f in json.loads((SITE/'dist'/family/'frames.json').read_text())}for family in ['rococo','kumiko','space-age']}
with zipfile.ZipFile(SITE/'dist/kumiko/downloads/K4-P2S-Front.3mf')as z:TEMPLATE=json.loads(z.read('Metadata/project_settings.config'))
def native_s(raw,title,part,record):
 cfg=copy.deepcopy(TEMPLATE);component_colors=record['material_colors'];colors=list(dict.fromkeys(component_colors));cfg.update(record['process_settings']);cfg.update(filament_colour=[c[:7].upper()for c in colors],print_settings_id=title+' '+part,print_compatible_printers=D['models'])
 count=len(colors)
 # Expand material vectors by slot; machine/extruder vectors remain official P2S.
 for k,v in list(cfg.items()):
  if isinstance(v,list)and len(v)==2 and (k.startswith('filament_')or k in ['filament_settings_id','nozzle_temperature','nozzle_temperature_initial_layer','bed_temperature','bed_temperature_initial_layer','textured_plate_temp','textured_plate_temp_initial_layer']):cfg[k]=[v[min(i,1)]for i in range(count)]
 cfg['filament_colour']=[c[:7].upper()for c in colors];cfg['flush_volumes_matrix']=['0'if i==j else'140'for i in range(count)for j in range(count)];cfg['flush_volumes_vector']=['140']*(2*count);cfg['filament_settings_id']=['Generic PLA @BBL P2S']*count
 n=len(component_colors)+2;meta=ET.Element('config');obj=ET.SubElement(meta,'object',id=str(n))
 def data(e,k,v):ET.SubElement(e,'metadata',key=k,value=str(v))
 data(obj,'name',title+' '+part);data(obj,'extruder',1)
 for i in range(len(component_colors)):
  p=ET.SubElement(obj,'part',id=str(i+2),subtype='normal_part');data(p,'name',part+' color '+str(i+1));data(p,'extruder',colors.index(component_colors[i])+1);data(p,'matrix','1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1')
 plate=ET.SubElement(meta,'plate');data(plate,'plater_id',1);data(plate,'plater_name',title+' '+part);inst=ET.SubElement(plate,'model_instance');data(inst,'object_id',n);data(inst,'instance_id',0);data(inst,'identify_id',100)
 extras={'Metadata/project_settings.config':json.dumps(cfg,indent=2).encode(),'Metadata/model_settings.config':ET.tostring(meta,encoding='utf-8',xml_declaration=True),'Metadata/custom_gcode_per_layer.xml':b'<?xml version="1.0"?><custom_gcodes/>','Metadata/filament_sequence.json':json.dumps({'plate_1':{'nozzle_sequence':[0]*count,'optimal_assignment':[0]*count,'sequence':list(range(1,count+1))}}).encode()}
 import io
 out=io.BytesIO()
 with zipfile.ZipFile(io.BytesIO(raw))as z,zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED,compresslevel=6)as q:
  for name in z.namelist():
   b=z.read(name)
   if name=='3D/3dmodel.model':b=b.replace(b'<resources>',b'<metadata name="Application">BambuStudio-02.09.02.65</metadata><metadata name="BambuStudio:3mfVersion">1</metadata><resources>',1)
   q.writestr(name,b)
  for name,b in extras.items():q.writestr(name,b)
 return out.getvalue()

def native_existing(path):
 import io
 out=io.BytesIO()
 with zipfile.ZipFile(path)as z,zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED,compresslevel=6)as q:
  for name in z.namelist():
   if name.endswith(('.gcode','.gcode.md5'))or name.endswith('slice_info.config'):continue
   with z.open(name)as src,q.open(name,'w')as dst:
    while b:=src.read(1024*1024):dst.write(b)
 return out.getvalue()

def readme(row,title,kind):
 complete=row['complete_pair'];text=title+'\n\n'+('Includes the front and its matching back. Keep the pair together.\n'if complete else'Front model only. No matching back for this revision is included.\n')
 text+='\nUnits: millimeters. Keep original size and orientation. Center the model on your actual printer plate before slicing.\n'
 if kind=='Bambu-3MF':text+='\nOpen the 3MF as a project in the latest Bambu Studio. The saved starting machine is P2S,0.4mm. Select your actual official Bambu printer/nozzle profile, replacing machine settings, then import the JSON matching your design, part and printer from Bambu-Settings. Select your PLA and plate, assign your loaded colors, and slice again. No cached printer toolpaths are included.\n'
 else:text+='\nUniversal/ contains slicer-neutral3MF files with registered components and material grouping. STL/ contains color/geometry components at their shared origin. STL carries no units or color: import all front components together as parts of ONE front. Do not separately auto-drop upper color parts onto the bed. The back is a separate printed piece when supplied. Assign your colors and use PRINT-SETTINGS.json as the design-specific process guide.\n'
 text+='\nLayers: '+', '.join(p['part']+' '+p['process_settings']['layer_height']+' mm'for p in row['parts'])+'. First layer0.20mm; supports, prime tower, raft and brim off. Use the included design-specific infill and shell settings.\n'
 if row['family']=='rococo':text+='\nFor a two-color front, finish the mat/base through Z=0.36mm, then change filament before the next layer at Z=0.44mm. Choose your own colors; the separate back uses one color.\n'
 if complete:text+='\nAssemble the empty front and matching back, keep glue clear of the photo channel and flexible slots, and insert the uncut photograph after curing. Use three6x3mm magnets.\n'
 text+='\nDesigns:CC0 1.0. Code/tools:MIT. Assembly guide:https://instax-frame-collections-preview.obartra.chatgpt.site/guide/\n';return text

def main():
 final=[]
 for row in D['designs']:
  fam,sid=row['family'],row['id'];title=frames[fam][sid]['title'];row['title']=title;basename=fam+'-'+re.sub('[^a-z0-9]+','-',title.lower()).strip('-');old=row['packages'];targets={k:RAM/(basename+'-'+k+'.zip')for k in ['Bambu-3MF','Universal-3MF-STL']};settings=RAM/old['Printer-Settings']['name'];setting_members={}
  with zipfile.ZipFile(settings)as z:
   for name in z.namelist():
    if name.endswith('.json'):
     v=json.loads(z.read(name));v['name']=title+' '+Path(name).stem.split('-')[0]+' @ '+v['name'].split(' @ ')[-1];setting_members[name]=json.dumps(v,indent=2).encode()
  with zipfile.ZipFile(RAM/old['3MF']['name'])as source,zipfile.ZipFile(targets['Bambu-3MF'],'w',zipfile.ZIP_DEFLATED,compresslevel=6)as native:
   for part in row['parts']:
    p=part['part']
    if fam=='space-age':data=native_s(source.read(p+'.3mf'),title,p,part)
    else:
     src=Path(part['source']['path'])if fam=='rococo'else SITE/'dist/kumiko'/frames[fam][sid]['files'][p]['url'];data=native_existing(src)
    native.writestr(p+'.3mf',data);del data
   for name,b in setting_members.items():native.writestr(name,b)
   native.writestr('README.txt',readme(row,title,'Bambu-3MF'));native.writestr('PRINT-SETTINGS.json',json.dumps({p['part']:p['process_settings']for p in row['parts']},indent=2))
  with zipfile.ZipFile(RAM/old['3MF']['name'])as models,zipfile.ZipFile(RAM/old['STL']['name'])as stls,zipfile.ZipFile(targets['Universal-3MF-STL'],'w',zipfile.ZIP_DEFLATED,compresslevel=6)as universal:
   for name in models.namelist():
    if name.endswith('.3mf'):
     with models.open(name)as src,universal.open('Universal/'+name,'w')as dst:
      while b:=src.read(1024*1024):dst.write(b)
   for name in stls.namelist():
    if name.endswith('.stl'):
     with stls.open(name)as src,universal.open(name,'w')as dst:
      while b:=src.read(1024*1024):dst.write(b)
   universal.writestr('README.txt',readme(row,title,'Universal'));universal.writestr('PRINT-SETTINGS.json',json.dumps({p['part']:p['process_settings']for p in row['parts']},indent=2));universal.writestr('MATERIALS.json',json.dumps({p['part']:p.get('material_colors','Use your chosen color; Rococo can change by height')for p in row['parts']},indent=2))
  # Replace the standalone settings pack with the same consumer title/instructions.
  newsettings=RAM/(basename+'-Printer-Settings-Final.zip')
  with zipfile.ZipFile(newsettings,'w',zipfile.ZIP_DEFLATED)as z:
   for name,b in setting_members.items():z.writestr(name,b)
   z.writestr('README.txt',readme(row,title,'Bambu-3MF'))
  packages={}
  for kind,path in {**targets,'Printer-Settings':newsettings}.items():
   with zipfile.ZipFile(path)as z:assert z.testzip()is None
   packages[kind]={'name':path.name,'bytes':path.stat().st_size,'sha256':sha(path)}
  row['packages']=packages;final.append(row);(P/'FINAL-DOWNLOADS.json').write_text(json.dumps({**{k:v for k,v in D.items()if k!='designs'},'designs':final},indent=2)+'\n')
  for p in old.values():(RAM/p['name']).unlink()
  print('FINAL',fam,sid,flush=True)
  if fam=='rococo'and '--publish-rococo'in sys.argv:
   # Existing release, new asset names only. Completed CRC/hash-checked artifacts.
   subprocess.run(['gh','release','upload','v0.4.0-rc.2','--repo','obartra/baroque-instax-frames',*[str(RAM/p['name'])for p in packages.values()]],check=True)
   for p in packages.values():(RAM/p['name']).unlink()
   print('PUBLISHED',sid,flush=True)
 print('FINAL25',flush=True)
if __name__=='__main__':main()
