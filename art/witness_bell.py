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
import bmesh
profile=[(.055,.48),(.12,.43),(.15,.32),(.17,.20),(.23,.09),(.29,.045),(.30,.015),(.27,0),(.24,.035),(.19,.09),(.14,.21),(.10,.37),(.045,.42)]
verts=[(r*math.cos(i*math.tau/32),r*math.sin(i*math.tau/32),z) for r,z in profile for i in range(32)]
faces=[(j*32+i,j*32+(i+1)%32,(j+1)*32+(i+1)%32,(j+1)*32+i) for j in range(len(profile)-1) for i in range(32)]
mesh=bpy.data.meshes.new('Turned bell');mesh.from_pydata(verts,[],faces)
bell=bpy.data.objects.new('Bell',mesh);bpy.context.collection.objects.link(bell);bpy.context.view_layer.objects.active=bell
finish('Tarnished brass',(.70,.52,.27))
bpy.ops.mesh.primitive_uv_sphere_add(segments=12,ring_count=8,radius=.06,location=(0,0,.025))
finish('Iron clapper',(.30,.26,.20))
bpy.ops.wm.save_as_mainfile(filepath=str(root/'dist/assets/witness-bell.blend'))
(root/'dist/expedition/bell.js').write_text('export default '+json.dumps(parts,separators=(',',':'))+';')
