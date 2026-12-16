"""Reference motif checks; run before rebuilding the balcony meshes."""
from pathlib import Path
from xml.etree import ElementTree as ET

from shapely.geometry import Polygon
from shapely.ops import unary_union

HERE = Path(__file__).resolve().parent

def motif(id):
    doc = ET.parse(HERE / "tile-art.svg")
    path = doc.find(f".//{{*}}path[@id='{id}']")
    polygons = []
    for item in path.get("d").split("Z"):
        if not item.strip():
            continue
        pts = [tuple(map(float, t.split(","))) for t in item.strip()[1:].split()]
        p = Polygon(pts)
        assert p.is_valid, (id, "invalid contour")
        assert p.area > .10, (id, "small relief")
        polygons.append(p)
    result = unary_union(polygons)
    assert result.is_valid
    a, b, c, d = result.bounds
    assert a >= -6.25 and c <= 6.25 and b >= -5.75 and d <= 5.60
    # No entire isolated island should disappear under a nominal 0.42 mm
    # extrusion. This is a conservative geometry check, not a slicer proof.
    for part in getattr(result, "geoms", [result]):
        assert not part.buffer(-.21).is_empty, (id, "too narrow")
    return result

if __name__ == "__main__":
    for id in ("leaf", "curl", "urn"):
        shape = motif(id)
        print(id, round(shape.area, 2), "mm²")
        if id != "urn":
            assert shape.area >= 55, (id, "scroll pattern too sparse")
