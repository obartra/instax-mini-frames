from pathlib import Path
import json,shutil,zipfile,hashlib,re,os
P=Path(__file__).parent;RAM=Path('/Volumes/FrameFormatsRAM/exports');R=Path('/Volumes/FrameFormatsRAM/site/.sites-checkout');D=R/'dist/downloads';src=json.loads((P/'FINAL-DOWNLOADS.json').read_text());matrix=json.loads((P/'PRINTER-MATRIX.json').read_text());count=0
(D/'files').mkdir(exist_ok=True)
for row in src['designs']:
 fam,sid,title=row['family'],row['id'],row['title'];key=fam+'-'+sid
 if fam!='rococo':
  for kind in ['Bambu-3MF','Universal-3MF-STL']:
   p=row['packages'][kind];path=RAM/p['name'];assert hashlib.sha256(path.read_bytes()).hexdigest()==p['sha256'];shutil.copy2(path,D/'files'/p['name'])
 out=D/'settings'/key;out.mkdir(parents=True,exist_ok=True)
 for machine,inherit in matrix['models'].items():
  model=machine.removeprefix('Bambu Lab ').removesuffix(' 0.4 nozzle');slug=re.sub('[^a-z0-9]+','-',machine.lower()).strip('-')
  with zipfile.ZipFile(out/(slug+'.zip'),'w',zipfile.ZIP_DEFLATED)as z:
   for part in row['parts']:
    p=part['part'];d={'type':'process','name':title+' '+p+' @ '+model,'inherits':inherit['Front'if p=='Front'else'Back'],'from':'User','is_custom_defined':'1','version':'2.0.0.0','compatible_printers':[machine],**part['process_settings']};z.writestr(p+'-'+model.replace(' ','-')+'.json',json.dumps(d,indent=2));count+=1
   z.writestr('README.txt',title+'\n\n'+machine+'\n\nIn the latest Bambu Studio, select this official printer profile,0.4mm nozzle, your PLA and plate. Open the frame3MF project, replace the saved machine settings, then import these matching process JSONs using File > Import > Import Configs. Center the pieces on the plate and slice. Keep color parts together; assign your loaded colors.\n\n'+('Includes settings for the front and matching back.'if row['complete_pair']else'Front only. No matching back is included for this revision.')+'\n')
# Content-address loader/style changes and record an inspectable source binding.
for row in src['designs']:row['models_offered']=list(matrix['models'])
(R/'MODEL-DOWNLOADS.json').write_text(json.dumps(src,indent=2)+'\n')
for p in (R/'dist').rglob('*.html'):
 s=p.read_text()
 def bust(m):
  path=m.group(2);q=(p.parent/path).resolve();return m.group(1)+path+'?v='+hashlib.sha256(q.read_bytes()).hexdigest()[:12]+m.group(3)if q.is_file()else m.group(0)
 s=re.sub(r'((?:src|href)=")([^"?]+\.(?:js|css))(?:\?[^\"]*)?(\")',bust,s);p.write_text(s)
print('Installed',len(src['designs']),'standardized model offers and',count,'individual printer-process settings')
