#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Write an ASCII STL that repeats a single-mesh 3MF model exactly.

Vertex coordinates are copied as the decimal text stored in the 3MF, so no
precision is lost. Standard library only.
"""
from io import BytesIO
import math, re, zipfile

VERTEX = re.compile(rb'<vertex x="([^"]+)" y="([^"]+)" z="([^"]+)"\s*/>')
TRIANGLE = re.compile(rb'<triangle v1="(\d+)" v2="(\d+)" v3="(\d+)"')


def stl_from_3mf(data, name=b'frame'):
    with zipfile.ZipFile(BytesIO(data)) as z: model = z.read('3D/3dmodel.model')
    # One mesh, placed as stored: anything else needs a real exporter.
    assert model.count(b'<mesh>') == 1 and b'transform=' not in model and b'unit="millimeter"' in model
    text = VERTEX.findall(model); corners = [tuple(map(float, v)) for v in text]
    out = [b'solid ' + name + b'\n']
    for tri in TRIANGLE.findall(model):
        i, j, k = map(int, tri); a, b, c = corners[i], corners[j], corners[k]
        u = (b[0]-a[0], b[1]-a[1], b[2]-a[2]); v = (c[0]-a[0], c[1]-a[1], c[2]-a[2])
        n = (u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0])
        length = math.sqrt(n[0]*n[0] + n[1]*n[1] + n[2]*n[2])
        n = tuple(x/length + 0.0 for x in n) if length else (0.0, 0.0, 0.0)
        out.append(b'facet normal %s\n outer loop\n' % b' '.join(b'%.17g' % x for x in n))
        for q in (i, j, k): out.append(b'  vertex ' + b' '.join(text[q]) + b'\n')
        out.append(b' endloop\nendfacet\n')
    out.append(b'endsolid ' + name + b'\n')
    return b''.join(out)
