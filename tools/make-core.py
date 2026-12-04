"""Rebuild the original, self-contained Astra Core GLB with Python 3 (standard library)."""
import itertools
import json
import math
from pathlib import Path
import struct

ROOT = Path(__file__).resolve().parents[1]
points = []
views = []
accessors = []
meshes = []
binary = bytearray()


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))


def cross(a, b):
    return (a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0])


def unit(v):
    length = math.sqrt(dot(v, v))
    return tuple(x / length for x in v)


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


def mesh(name, positions, normals, material):
    attrs = dict(POSITION=attribute(positions, True), NORMAL=attribute(normals))
    meshes.append(dict(name=name, primitives=[dict(attributes=attrs, material=material)]))


def convex(name, vertices, planes, material):
    pos, normals = [], []
    for normal, distance in planes:
        face = [v for v in vertices if abs(dot(v, normal)-distance) < 1e-6]
        n = unit(normal)
        axis = (1, 0, 0) if abs(n[0]) < .8 else (0, 1, 0)
        u = unit(cross(axis, n))
        v = cross(n, u)
        face.sort(key=lambda point: math.atan2(dot(point, v), dot(point, u)))
        for i in range(1, len(face)-1):
            pos.extend([face[0], face[i], face[i+1]])
            normals.extend([n]*3)
    mesh(name, pos, normals, material)


# A chamfered cube, a small internal octahedron, and an inclined alloy orbit.
for axis in range(3):
    for sign in itertools.product([-1, 1], repeat=3):
        points.append(tuple(sign[i] * (1 if i == axis else .82) for i in range(3)))
planes = []
for n in itertools.product([-1, 0, 1], repeat=3):
    count = sum(abs(i) for i in n)
    if count:
        planes.append((n, 1 + .82*(count-1)))
convex("Prism shell", points, planes, 0)
core = [(s*.68 if i == 0 else 0, s*.68 if i == 1 else 0, s*.68 if i == 2 else 0)
        for i in range(3) for s in (-1, 1)]
convex("Luminous core", core, [(n, .68) for n in itertools.product([-1, 1], repeat=3)], 1)


def orbit_vertex(i, j):
    p, t = math.tau*i/96, math.tau*j/10
    n = (math.cos(p)*math.cos(t), math.sin(t), math.sin(p)*math.cos(t))
    v = (1.77*math.cos(p)+.043*n[0], .043*n[1], 1.77*math.sin(p)+.043*n[2])
    def tilt(a):
        angle = .38
        return (a[0]*math.cos(angle)-a[1]*math.sin(angle), a[0]*math.sin(angle)+a[1]*math.cos(angle), a[2])
    return tilt(v), tilt(n)


pos, normals = [], []
for i in range(96):
    for j in range(10):
        for ii, jj in [(i,j),(i,j+1),(i+1,j),(i+1,j),(i,j+1),(i+1,j+1)]:
            v, n = orbit_vertex(ii, jj)
            pos.append(v)
            normals.append(n)
mesh("Orbit collar", pos, normals, 2)


def pbr(name, color, metallic, rough, **extra):
    return dict(name=name, pbrMetallicRoughness=dict(baseColorFactor=color, metallicFactor=metallic,
                roughnessFactor=rough), **extra)


gltf = dict(asset=dict(version="2.0", generator="AstraOS original procedural model"),
    scene=0, scenes=[dict(nodes=list(range(len(meshes))))],
    nodes=[dict(name=m["name"], mesh=i) for i, m in enumerate(meshes)],
    meshes=meshes, materials=[
        pbr("Violet glass", [.46,.39,.84,.58], .42,.21, alphaMode="BLEND", doubleSided=True),
        pbr("Illuminated amethyst", [.39,.27,.91,1], .4,.2, emissiveFactor=[.15,.09,.36]),
        pbr("Brushed platinum", [.66,.64,.84,1], .84,.27)],
    buffers=[dict(byteLength=len(binary))], bufferViews=views, accessors=accessors)
desc = json.dumps(gltf,separators=(",",":")).encode()
desc += b" " * (-len(desc) % 4)
binary.extend(b"\x00" * (-len(binary) % 4))
total = 12+8+len(desc)+8+len(binary)
data = struct.pack("<4sII", b"glTF", 2, total) + struct.pack("<I4s",len(desc),b"JSON") + desc
data += struct.pack("<I4s",len(binary),b"BIN\x00") + binary
out = ROOT / "public/models/astra-core.glb"
out.write_bytes(data)
print(f"{out.name}: {len(meshes)} meshes, {len(data):,} bytes")
