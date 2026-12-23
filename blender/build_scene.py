"""Build an editable, approximate AJCE Gym layout from the website station data.

Run: blender --background --python blender/build_scene.py
"""
import bpy
import json
import math
import mathutils
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
STATIONS = json.loads((ROOT / 'blender' / 'stations.json').read_text(encoding='utf-8'))
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)

def material(name, color, metallic=0, roughness=.7):
    m = bpy.data.materials.new(name)
    m.diffuse_color = (*color, 1)
    m.use_nodes = True
    bsdf = m.node_tree.nodes.get('Principled BSDF')
    bsdf.inputs['Base Color'].default_value = (*color, 1)
    bsdf.inputs['Metallic'].default_value = metallic
    bsdf.inputs['Roughness'].default_value = roughness
    return m

MAT = {
    'floor': material('rubber floor', (.075,.085,.09)),
    'wall': material('warm plaster', (.83,.81,.76)),
    'navy': material('deep blue wall', (.06,.12,.18)),
    'red': material('red steel', (.58,.075,.04), .28),
    'white': material('white steel', (.77,.78,.74), .2),
    'metal': material('bare steel', (.42,.46,.47), .8, .3),
    'black': material('black upholstery and plates', (.035,.045,.05)),
    'glass': material('window glass', (.48,.69,.79), .1, .15),
    'mirror': material('mirror panels', (.55,.68,.72), .8, .08),
}

def cube(name, location, scale, mat, parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1, location=location)
    o = bpy.context.object
    o.name = name
    o.dimensions = scale
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    o.data.materials.append(mat)
    if parent: o.parent = parent
    return o

def bar(name, a, b, diameter, mat, parent=None):
    import mathutils
    p, q = mathutils.Vector(a), mathutils.Vector(b)
    d = q - p
    bpy.ops.mesh.primitive_cylinder_add(vertices=8, radius=diameter/2, depth=d.length, location=(p+q)/2)
    o = bpy.context.object
    o.name = name
    o.rotation_euler = d.to_track_quat('Z','Y').to_euler()
    o.data.materials.append(mat)
    if parent: o.parent = parent
    return o

cube('Rubber floor', (0,0,-.1), (30,26,.2), MAT['floor'])
cube('Rear plaster wall', (0,13,2.5), (30,.2,5), MAT['wall'])
cube('Rear blue wall band', (0,12.86,1.2), (30,.03,2.4), MAT['navy'])
for side in (-1,1):
    cube('Side plaster wall', (side*15,0,2.5), (.2,26,5), MAT['wall'])
    cube('Side blue band', (side*14.86,0,.55), (.03,26,1.1), MAT['navy'])
    for y in (-9,-4,1,6,11):
        cube('Side window', (side*14.84,y,3.25), (.04,2.3,2.4), MAT['glass'])
        for j in (-1,0,1):
            cube('Window grille', (side*14.81,y+j*.7,3.25), (.06,.035,2.4), MAT['black'])
for x in (-10,-5,0,5,10):
    cube('Rear window', (x,12.83,3.3), (2.6,.04,2.35), MAT['glass'])
for x in (-10,-6,-2,2,6,10):
    cube('Mirror', (x,12.69,2.05), (3.7,.04,2.4), MAT['mirror'])
for x in (-9,-3,3,9):
    cube('Structural column', (x,0,3), (.3,.3,6), MAT['white'])
for y in (-10,-3,4,11):
    bar('Truss bottom',(-15,y,5.2),(15,y,5.2),.13,MAT['black'])
    bar('Truss left',(-15,y,5.2),(0,y,8),.15,MAT['black'])
    bar('Truss right',(15,y,5.2),(0,y,8),.15,MAT['black'])
    bar('Truss center',(0,y,5.2),(0,y,8),.09,MAT['black'])

cube('Free weight platform', (-7.8,-10.6,.04), (12,4.5,.08), MAT['black'])
for n, y in enumerate((-12.1,-11.05)):
    for z in (.65,1.08):
        cube('Dumbbell rack shelf', (-9.1,y,z), (4,.4,.08), MAT['metal'])
    for i in range(12):
        cube('Dumbbell pair',(-10.8+i*.3,y,1.25),(.18,.25,.18),MAT['black'])

for s in STATIONS:
    # One editable collection per station; the simple geometry conveys type and position.
    coll = bpy.data.collections.new(f"{s['name']} [{s['category']}]")
    bpy.context.scene.collection.children.link(coll)
    x, y = s['x'], s['z']
    color = MAT['white'] if 'White' in s['name'] else MAT['metal'] if 'Gray' in s['name'] else MAT['red']
    parts = []
    is_tall = s['category'] in ('Cables','Smith machines','Pull-up & dip') or 'pulldown' in s['name'].lower()
    height = 2.5 if is_tall else 1.7
    for dx in (-.65,.65):
        for dy in (-.55,.55):
            parts.append(cube('Steel upright',(x+dx,y+dy,height/2),(.1,.1,height),color))
    parts.append(cube('Machine base',(x,y,.1),(1.45,1.35,.15),color))
    parts.append(cube('Top crossbar',(x,y-.55,height),(1.4,.11,.11),color))
    if s['category'] in ('Chest & shoulders','Back','Arms','Legs','Core'):
        parts.append(cube('Seat pad',(x,y+.18,.72),(.72,.65,.13),MAT['black']))
        parts.append(cube('Back pad',(x,y+.52,1.12),(.72,.13,.68),MAT['black']))
        parts.append(cube('Handle bar',(x,y-.53,1.3),(1,.08,.08),MAT['metal']))
    if s['category'] in ('Cables','Smith machines','Pull-up & dip'):
        for dx in (-.56,.56):
            parts.append(cube('Guide rail',(x+dx,y,1.2),(.04,.04,2.2),MAT['metal']))
    if 'press' in s['name'].lower() or 'leg' in s['name'].lower():
        parts.append(cube('Weight plate',(x+.83,y-.2,.75),(.12,.55,.55),MAT['black']))
    for o in parts:
        for c in list(o.users_collection): c.objects.unlink(o)
        coll.objects.link(o)

world = bpy.data.worlds.new('Soft daylight')
bpy.context.scene.world = world
world.use_nodes = True
world.node_tree.nodes['Background'].inputs['Color'].default_value = (.62,.72,.78,1)
world.node_tree.nodes['Background'].inputs['Strength'].default_value = .7
light_data = bpy.data.lights.new('Overhead area', 'AREA')
light = bpy.data.objects.new('Overhead area', light_data)
bpy.context.scene.collection.objects.link(light)
light.location = (0,0,11)
light_data.energy = 3200
light_data.shape = 'RECTANGLE'
light_data.size = 24
light_data.size_y = 18
bpy.ops.object.camera_add(location=(28,-29,25))
camera = bpy.context.object
direction = mathutils.Vector((0,0,0)) - camera.location
camera.rotation_euler = direction.to_track_quat('-Z','Y').to_euler()
camera.data.type = 'ORTHO'
camera.data.ortho_scale = 42
bpy.context.scene.camera = camera
bpy.context.scene.render.engine = 'BLENDER_EEVEE'
bpy.context.scene.render.resolution_x = 1600
bpy.context.scene.render.resolution_y = 1000
bpy.context.scene.render.resolution_percentage = 100
output = ROOT / 'blender' / 'ajce-gym.blend'
bpy.ops.wm.save_as_mainfile(filepath=str(output))
print(f'Saved {len(STATIONS)} stations to {output}')
