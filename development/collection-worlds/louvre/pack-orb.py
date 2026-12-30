"""Pack the Meshy GLB for the shelf. Keep the material and mesh UV seams."""
import sys,json,struct,subprocess
from pathlib import Path
from array import array
data=Path(sys.argv[1]).read_bytes()
length=struct.unpack_from('<I',data,12)[0]
model=json.loads(data[20:20+length])
buf=data[28+length:]
out=bytearray()
for i,section in enumerate(model['bufferViews']):
 start=section['byteOffset']
 chunk=buf[start:start+section['byteLength']]
 if i==0:
  chunk=array('H',array('I',chunk)).tobytes()
  model['accessors'][3]['componentType']=5123
 if i==4:
  chunk=subprocess.check_output(['convert','jpeg:-','-resize','768x768','-sampling-factor','4:2:0','-quality','81','-strip','jpeg:-'],input=chunk)
 section.update(byteOffset=len(out),byteLength=len(chunk))
 out+=chunk+b'\0'*(-len(chunk)%4)
model['buffers'][0]['byteLength']=len(out)
meta=json.dumps(model,separators=(',',':')).encode()
meta+=b' '*(-len(meta)%4)
result=struct.pack('<4sIIII',b'glTF',2,28+len(out)+len(meta),len(meta),0x4e4f534a)+meta+struct.pack('<II',len(out),0x004e4942)+out
Path('dist/study/portrait-salon.glb').write_bytes(result)
print(len(result),'bytes',model['accessors'][3]['count']//3,'triangles')
# Mobile unlit mesh. Omit normals and pack both attributes as normalized shorts.
def channel(i):
 v=model['bufferViews'][i]
 return out[v['byteOffset']:v['byteOffset']+v['byteLength']]
pos=array('h',(round(x*32767) for x in array('f',channel(1))))
uv=array('H',(round(x*65535) for x in array('f',channel(2))))
Path('dist/study/salon-detail.webp').write_bytes(subprocess.check_output(['convert','jpeg:-','-unsharp','0x1+0.9+0.02','-quality','92','webp:-'],input=channel(4)))
texture=subprocess.check_output(['convert','jpeg:-','-resize','512x512','-quality','74','webp:-'],input=channel(4))
mini=struct.pack('<II',len(pos)//3,len(channel(0))//2)+pos.tobytes()+uv.tobytes()+channel(0)+texture
Path('dist/study/salon-mini.bin').write_bytes(mini)
print(len(mini),'bytes on shelf')
