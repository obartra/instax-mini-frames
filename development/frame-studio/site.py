from reduce import *
from PIL import Image, ImageOps
import os, base64, csv

root = Path(os.getenv("FRAME_ROOT", "../repo"))
data = json.load(open("data.json"))
kits = {r["key"]: r for r in json.load(open("cat.json"))["designs"]}
out = Path("out")
(out / "offline").mkdir(exist_ok=True)
for label, w, h in [("wide", 620, 460), ("tall", 460, 620)]:
    ImageOps.fit(Image.open("coast.png").convert("RGB"), (w, h)).save(
        out / ("coast-" + label + ".jpg"), quality=91
    )
index = {}
catalog = []
ledger = []
for d in data["designs"]:
    k = d["key"]
    a = json.load(open("cache/" + k + ".scene"))
    info = json.load(open("cache/" + k + ".qa"))
    z = Path("kits/" + k + ".zip")
    kit = ZipFile(z)
    model = (out / (k + ".glb")).read_bytes()
    faces = sum(p["f"] for p in a["parts"])
    src = sum(i["tri"] for i in info)
    new = sum(i["new"] for i in info)
    assert all(sha(kit.read(i["file"])) == i["sha"] for i in info)
    assert all(g.removeprefix("back:") in data["colors"] for g in a["groups"])
    a.update(
        units="mm",
        modelUnits="m",
        license="CC0-1.0",
        download=(
            k + ".zip"
            if (out / (k + ".zip")).exists()
            else "https://obartra.github.io/instax-mini-frames/downloads/"
            + kits[k]["portable"]
        ),
        kitSha256=sha(z.read_bytes()),
        recipe=({**d["recipe"], "Front": "Warm ivory, then Antique gold after layer 3 (0.36 mm)"} if d["family"] == "rococo" else d["recipe"]),
        modelSha256=sha(model),
        modelBytes=len(model),
        partsAudit=[{key: v for key, v in i.items() if key != "file3d"} for i in info],
        angles=[
            dict(
                file=k + str(j) + ".png",
                sha256=sha((out / (k + str(j) + ".png")).read_bytes()),
            )
            for j in range(3)
        ],
    )
    catalog.append(a)
    index[k] = {
        name: a[name]
        for name in ["key", "title", "groups", "sheet", "photo", "download"]
    }
    (out / "offline" / (k + ".js")).write_text(
        "window.localModel["
        + json.dumps(k)
        + ']="'
        + base64.b64encode(model).decode()
        + '";'
    )
    ledger.append(
        [
            k,
            d["title"],
            src,
            new,
            faces,
            sum(x["srcBytes"] for x in info if x["idx"] == 0),
            len(model),
            sum((out / (k + str(i) + ".png")).stat().st_size for i in range(3)),
            sum(bool(i.get("retained")) for i in info),
            "Revised" if a["download"] == k + ".zip" else "Unchanged",
            a["kitSha256"],
            a["modelSha256"],
        ]
    )
assert len(index) == 57
with open(out / "Frame-migration.csv", "w") as f:
    w = csv.writer(f)
    w.writerow(
        [
            "Frame",
            "Title",
            "Source tris per unique part set",
            "Display tris per unique part set before color splits",
            "Installed tris before splits",
            "3MF bytes",
            "GLB bytes",
            "Three masks bytes",
            "Retained components",
            "Print geometry",
            "Kit SHA256",
            "GLB SHA256",
        ]
    )
    w.writerows(ledger)
print([sum(i[j] for i in ledger) for j in range(2, 9)])
(out / "manifest.json").write_text(
    json.dumps(dict(version=1, frames=catalog), indent=1)
)
s = (root / "tools/filaments.html").read_text()
s = (
    s[: s.index("// Orthographic Front")]
    + Path("preview.js").read_text().replace("/*MANIFEST*/null", json.dumps(index))
    + "\n"
    + s[s.index("function button(parent") :]
)
s = s[: s.index("function showView")] + """function showView(canvas,r){
 paint(canvas,r,angle==='original',null,angle==='oblique'?1:angle==='low'?2:0)
}
""" + s[s.index("function render(){") :]
s = s.replace("A vivid mat may show at the inner edge.", "The bright border draws attention away from the carving.")
s = s.replace("The mat sits behind the carving. The wide inner rim is part of the frame.", "Print the separate mat and the first three layers of the front in this color.")
s = s.replace("function printRecipe(r){", """function rococoRecipe(r, get){
 const mat=get(r.recipe.Mat),frame=get(r.recipe.Front),back=get(r.recipe.Back,true);
 const label=c=>c.name+' ('+c.hex+')';
 const front=mat.hex.toLowerCase()===frame.hex.toLowerCase()?'Front · '+label(frame)+' throughout':
  'Front · Start with '+label(mat)+'. Change to '+label(frame)+' after layer 3 (0.36 mm), before layer 4. Use a 0.20 mm first layer and 0.08 mm thereafter.';
 return [front,'Separate mat · '+label(mat),'Back · '+label(back)]
}
function printRecipe(r){
 if(r.family==='rococo')return rococoRecipe(r,(n,back=false)=>match(r,n,back));""")
s = s.replace("/*DATA*/null", json.dumps(data)).replace(
    "<!--SITE_STYLES-->",
    """<style>body{background:#eaf0ed;margin:0;--sans:Arial,sans-serif;color:#16201e}main{max-width:1320px}h1{font:900 28px var(--sans);transform:rotate(-1.2deg);margin:8px 0 24px}h1 span{padding:3px 13px;background:#ffda43;box-shadow:0 4px 6px #16201e22}#plan [hidden]{display:none!important}#plan #spin canvas{max-width:100%}#spin{margin:auto;width:min(100%,47vh);aspect-ratio:1}#plan #turnTools{justify-content:center}#plan #turnTools button{font-size:14px;flex:auto}#plan .card canvas{transition:transform .18s}#plan .card:hover canvas{transform:scale(1.04)}@media(prefers-reduced-motion:reduce){#plan .card canvas{transition:none}}</style>""",
)
s = s.replace("function render(){", "function render(){\n window.dropFrame?.();")
s = s.replace(
    "if(f!==$('family').dataset.last)",
    "if(!id)active3D=false;if(f!==$('family').dataset.last)",
)
s = s.replace(
    "const u=url();u.searchParams.set('collection',f);u.hash=id;",
    "const u=url();if(location.protocol!=='file:')u.searchParams.set('collection',f);else window.offFamily=f;u.hash=id;",
).replace("const requested=url()", "const requested=window.offFamily||url()")
s = s.replace("const src=angles", "const src=angles").replace(
    "angle=id;refresh()", "angle=id;active3D=false;refresh()"
)
s = s.replace(
    '<small id="caption"></small>',
    """<button id="rotate">Rotate in 3D</button><small id="caption"></small><div id="spin" hidden></div><div id="turnTools" class="bar" hidden><button data-pose="[0,0]">Front</button><button data-pose="[0.23,-0.63]">Angle</button><button data-pose="[1.25,0]">Edge</button><button data-pose="[0,3.14159265]">Back</button><button data-pose="[0.2,0.3,1.65]">Detail</button></div>""",
)
s = s.replace(
    "$('kit').href='../downloads/#'+r.key;",
    "$('kit').href=assets[r.key].download;$('rotate').onclick=()=>{active3D=!active3D;refresh()};",
)
s = s.replace(
    "for(const b of $('angles').children)",
    "mount3D(r);for(const b of $('angles').children)",
)
s = (
    s.replace("angle==='front'?'Current palette", "angle!=='original'?'Current palette")
    .replace("if(angle!=='front'){", "if(angle==='original'){")
    .replace("if(angle!=='front')while", "if(angle==='original')while")
)
s = s.replace(
    "showView(b.firstChild,x);",
    """showView(b.firstChild,x);
   if(matchMedia('(hover:hover) and (pointer:fine)').matches&&angle==='front'){
    b.onpointerenter=()=>paint(b.firstChild,x,false,null,1);
    b.onpointerleave=()=>paint(b.firstChild,x);
   }""",
)
s = s.replace("let wall=false", "let wall=true").replace(
    "wall=false, filterReady", "wall=true, filterReady"
)
s = (
    s.replace("Download the original kit", "Download the matching kit")
    .replace("Estimated front colors", "Preview colors")
    .replace(">Filaments</span>", ">Frame studio</span>")
    .replace("Rotate in 3D", "Rotate in 3D ↗")
)
s = s.replace("angle=id;active3D=false;refresh()", "angle=id;active3D=false;refresh()")
s = s.replace("<!--SITE_NAV-->", "").replace("<!--SITE_FOOTER-->", "")
(out / "index.html").write_text(s)

art = {
    p.name: "data:image/"
    + ("jpeg" if p.suffix == ".jpg" else "png")
    + ";base64,"
    + base64.b64encode(p.read_bytes()).decode()
    for p in out.iterdir()
    if p.suffix in [".png", ".jpg"]
}
(out / "offline" / "art.js").write_text("window.localArt=" + json.dumps(art) + ";")
(out / "offline.html").write_text(
    s.replace("<body", '<script src="offline/art.js"></script><body', 1)
)
