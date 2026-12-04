"""Rebuild the original About Me ribbon sculpture GLB with Python 3 (standard library)."""
import json
import math
from pathlib import Path
import struct

ROOT = Path(__file__).resolve().parents[1]
views, accessors, meshes = [], [], []
binary = bytearray()

# The wave from the About Me design: low on the left, a broad crest, a dip and a rising tail.
CONTROL = [(-1.75, -.62), (-1.3, -.72), (-.55, .05), (.1, .78), (.55, .72), (.98, .02), (1.32, -.12), (1.72, .46)]
LAYERS = 5
SAMPLES = 80
DEPTH, THICK = .46, .035        # band width along z, and band thickness
STEP_Y, STEP_Z = -.078, .07     # each lower band sits slightly in front
FACING = math.radians(28)      # turn toward the viewer's fixed camera


def catmull(t):
    """Point on a Catmull-Rom spline through CONTROL, t in [0, 1]."""
    pts = [CONTROL[0]] + CONTROL + [CONTROL[-1]]
    seg = min(int(t * (len(CONTROL) - 1)), len(CONTROL) - 2)
    u = t * (len(CONTROL) - 1) - seg
    p0, p1, p2, p3 = pts[seg:seg + 4]
    return tuple(.5 * (2*b + (-a + c)*u + (2*a - 5*b + 4*c - d)*u*u + (-a + 3*b - 3*c + d)*u**3)
                 for a, b, c, d in zip(p0, p1, p2, p3))


def turn(v):
    c, s = math.cos(FACING), math.sin(FACING)
    return (v[0]*c + v[2]*s, v[1], -v[0]*s + v[2]*c)


def attribute(values, bounds=False):
    start = len(binary)
    for vertex in values:
        binary.extend(struct.pack("<3f", *vertex))
    views.append(dict(buffer=0, byteOffset=start, byteLength=len(binary)-start, target=34962))
    spec = dict(bufferView=len(views)-1, componentType=5126, count=len(values), type="VEC3")
    if bounds:
        spec.update(min=list(map(min, zip(*values))), max=list(map(max, zip(*values))))
    accessors.append(spec)
    return len(accessors)-1


def band(layer):
    """A thin swept box along the curve: smooth top and bottom, flat front, back and end caps."""
    dy, dz = layer * STEP_Y, layer * STEP_Z
    rows = []
    for i in range(SAMPLES + 1):
        t = i / SAMPLES
        x, y = catmull(t)
        x2, y2 = catmull(min(t + 1e-3, 1)) if t < 1 else catmull(1)
        x1, y1 = catmull(max(t - 1e-3, 0))
        tx, ty = x2 - x1, y2 - y1
        length = math.hypot(tx, ty)
        nx, ny = -ty / length, tx / length          # curve normal in the XY plane
        rows.append(((x, y + dy), (nx, ny)))
    pos, nor = [], []

    def quad(a, b, c, d, na, nb=None, nc=None, nd=None):
        nb, nc, nd = nb or na, nc or na, nd or na
        for v, n in ((a, na), (b, nb), (c, nc), (a, na), (c, nc), (d, nd)):
            pos.append(turn(v))
            nor.append(turn(n))

    def corner(row, up, front):
        (x, y), (nx, ny) = row
        h = THICK / 2 if up else -THICK / 2
        return (x + nx*h, y + ny*h, dz + (DEPTH/2 if front else -DEPTH/2))

    for r0, r1 in zip(rows, rows[1:]):
        n0, n1 = (*r0[1], 0), (*r1[1], 0)
        m0, m1 = tuple(-v for v in n0), tuple(-v for v in n1)
        quad(corner(r0, 1, 0), corner(r0, 1, 1), corner(r1, 1, 1), corner(r1, 1, 0), n0, n0, n1, n1)
        quad(corner(r0, 0, 1), corner(r0, 0, 0), corner(r1, 0, 0), corner(r1, 0, 1), m0, m0, m1, m1)
        quad(corner(r0, 0, 1), corner(r1, 0, 1), corner(r1, 1, 1), corner(r0, 1, 1), (0, 0, 1))
        quad(corner(r0, 1, 0), corner(r1, 1, 0), corner(r1, 0, 0), corner(r0, 0, 0), (0, 0, -1))
    for row, sign in ((rows[0], -1), (rows[-1], 1)):
        (nx, ny) = row[1]
        cap = (ny * sign, -nx * sign, 0)
        quad(corner(row, 0, 0), corner(row, 0, 1), corner(row, 1, 1), corner(row, 1, 0), cap)
    attrs = dict(POSITION=attribute(pos, True), NORMAL=attribute(nor))
    meshes.append(dict(name=f"Ribbon {layer + 1}", primitives=[dict(attributes=attrs, material=layer)]))


for layer in range(LAYERS):
    band(layer)

# Back bands are deep violet, the front band is pale lavender.
shades = [[.13, .11, .32, 1], [.2, .17, .44, 1], [.3, .26, .58, 1], [.45, .4, .73, 1], [.66, .61, .9, 1]]
materials = [dict(name=f"Lavender {i + 1}", pbrMetallicRoughness=dict(baseColorFactor=c, metallicFactor=.15,
             roughnessFactor=.5), doubleSided=True) for i, c in enumerate(shades)]
gltf = dict(asset=dict(version="2.0", generator="AstraOS original procedural model"),
    scene=0, scenes=[dict(nodes=list(range(len(meshes))))],
    nodes=[dict(name=m["name"], mesh=i) for i, m in enumerate(meshes)],
    meshes=meshes, materials=materials,
    buffers=[dict(byteLength=len(binary))], bufferViews=views, accessors=accessors)
desc = json.dumps(gltf, separators=(",", ":")).encode()
desc += b" " * (-len(desc) % 4)
binary.extend(b"\x00" * (-len(binary) % 4))
total = 12+8+len(desc)+8+len(binary)
data = struct.pack("<4sII", b"glTF", 2, total) + struct.pack("<I4s", len(desc), b"JSON") + desc
data += struct.pack("<I4s", len(binary), b"BIN\x00") + binary
out = ROOT / "public/models/profile-sculpture.glb"
out.write_bytes(data)
print(f"{out.name}: {len(meshes)} meshes, {len(data):,} bytes")
