"""Check the actual textures at the last pose before the world changes."""
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw

def alpha(path):
 return Image.open(Path("dist") / path).convert("RGBA").getchannel("A")

for i,theme in enumerate(("day","night")):
 # One circle covers all four corners at every aspect ratio.
 assert alpha(f"study/station-turn-{i}.webp").size==(2048,1536)
 assert alpha(f"study/station-near-{i}.webp").size==(2432,2432)
 ship=alpha(f"study/station-card-{i}.webp")
 size=ship.width
 radius=size*.5*.66
 mask=Image.new("L",ship.size)
 ImageDraw.Draw(mask).ellipse((size/2-radius,size/2-radius,size/2+radius,size/2+radius),fill=255)
 assert not ImageChops.subtract(mask,ship).getbbox(),theme
 # The lake spans the aperture and extends beyond the arrival frustum.
 gate=alpha(f"threshold-{theme}.webp")
 assert gate.size==(1536,1536)
 # The water must extend beneath the reflected ellipse and taper at depth.
 assert gate.getpixel((768,1410))==255 and gate.getpixel((310,1410))==0
 for x in [220,1100]:
  mist=gate.crop((x,490,x+216,750))
  assert sum(mist.histogram()[15:240])>3600,theme
 assert Path(f"dist/threshold-{theme}.webp").stat().st_size<350000
 atlas=alpha(f"mist-{theme}.webp")
 assert atlas.size==(448,448)
 for top in [0,224]:
  # Even at the maximum 2.3% drift, the central 20% stays clear.
  assert not atlas.crop((169,top,279,top+224)).getbbox()
  for a,b in [(0,169),(279,448)]:
   assert atlas.crop((a,top,b,top+224)).getextrema()[1]>100
 assert sum(Path(f"dist/{name}-{theme}.webp").stat().st_size for name in
            ('threshold','basin','mist'))<300000
 assert alpha(f"skim-{theme}.webp").getextrema()==(255,255)
 assert not gate.crop((601,580,935,956)).getbbox()
 assert alpha(f"basin-{theme}.webp").getpixel((240,291))==255
print("Both waterline cameras have opaque scenery and an unobstructed final view")
