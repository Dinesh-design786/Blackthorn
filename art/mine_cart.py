import bpy, json, math, random
from pathlib import Path
root=Path.cwd()
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete()
parts=[]
def finish(name,color):
    obj=bpy.context.object
    obj.name=name
    material=bpy.data.materials.new(name)
    material.diffuse_color=(*color,1)
    obj.data.materials.append(material)
    bpy.context.view_layer.update()
    mesh=obj.data
    mesh.calc_loop_triangles()
    points=[]
    for tri in mesh.loop_triangles:
        for idx in tri.vertices:
            v=obj.matrix_world @ mesh.vertices[idx].co
            points.extend([round(v.x,3),round(v.z,3),round(-v.y,3)])
    parts.append([int(''.join('%02x'%int(c*255) for c in color),16),points])
def plank(pos,size,color):
    bpy.ops.mesh.primitive_cube_add(size=1,location=pos)
    bpy.context.object.scale=size
    finish('Riveted ore wagon',color)
for side in [-1,1]:
    for row in range(3):
        plank((side*.62,0,.53+row*.19),(.12,1.85,.17),(.38,.26,.15))
        plank((0,side*.87,.53+row*.19),(1.2,.13,.17),(.34,.22,.12))
    for end in [-1,1]:
        bpy.ops.mesh.primitive_cylinder_add(vertices=16,radius=.28,depth=.13,location=(side*.69,end*.59,.29),rotation=(0,math.pi/2,0))
        finish('Iron wheel',(.22,.25,.25))
random.seed(9)
for i in range(19):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=.24,location=(random.uniform(-.43,.43),random.uniform(-.68,.68),random.uniform(.85,1.02)))
    finish('Ore',(.8,.58,.21) if i%4==0 else (.31,.33,.32))
bpy.ops.wm.save_as_mainfile(filepath=str(root/'dist/assets/ore-wagon.blend'))
Path('/tmp/cart-geometry.json').write_text(json.dumps(parts,separators=(',',':')))
