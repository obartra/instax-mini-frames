"""Lossless vertex and index deltas, split into byte planes before gzip."""
import base64, gzip, json, struct
from array import array
def pack(parts):
    body = bytearray()
    def channel(text, stride):
        values = array('H', base64.b64decode(text))
        for i in range(len(values)-1, stride-1, -1):
            values[i] = (values[i]-values[i-stride]) & 65535
        data = values.tobytes()
        body.extend(data[::2])
        body.extend(data[1::2])
        return len(values)
    header = {k:[[slot,channel(p,3),channel(t,1)] for slot,p,t in rows] for k,rows in parts.items()}
    encoded = json.dumps(header,separators=(',',':')).encode()
    return gzip.compress(struct.pack('<I',len(encoded))+encoded+body,mtime=0)

def pack_station(source):
    data = bytearray(gzip.decompress(source))
    size = int.from_bytes(data[:4], 'little')
    start = 4 + ((size + 3) & ~3)
    def visit(node):
        mesh = node.get('mesh', {})
        for key, stride in [('idx',1),('pos',3),('uv',2)]:
            if mesh.get(key):
                offset, n = mesh[key]
                pos = start+offset
                values = array('H',data[pos:pos+n*2])
                for i in range(n-1,stride-1,-1):
                    values[i] = (values[i]-values[i-stride]) & 65535
                b = values.tobytes()
                data[pos:pos+2*n] = b[::2]+b[1::2]
        for child in node['children']:
            visit(child)
    visit(json.loads(data[4:4+size])['root'])
    return gzip.compress(data,mtime=0)
