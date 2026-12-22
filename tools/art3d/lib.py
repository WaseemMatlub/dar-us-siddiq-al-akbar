import bpy, math, random
from mathutils import Vector
def hexc(h,a=1):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in(0,2,4)]; return tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in c)+(a,)
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True); M.clear()
M={}
def mat(c,rough=.5,metal=0,emit=0,sss=0,coat=0,trans=0,bump=0,scale=60):
    k=(c,rough,metal,emit,sss,coat,trans,bump,scale)
    if k in M: return M[k]
    m=bpy.data.materials.new('m'); m.use_nodes=True; n=m.node_tree.nodes; b=n.get('Principled BSDF')
    b.inputs['Base Color'].default_value=hexc(c); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    if emit: b.inputs['Emission Color'].default_value=hexc(c); b.inputs['Emission Strength'].default_value=emit
    if sss: b.inputs['Subsurface Weight'].default_value=sss
    if coat: b.inputs['Coat Weight'].default_value=coat
    if trans: b.inputs['Transmission Weight'].default_value=trans
    if bump:
        t=n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=scale; t.inputs['Detail'].default_value=6; u=n.new('ShaderNodeBump'); u.inputs['Strength'].default_value=bump; u.inputs['Distance'].default_value=.02
        co=n.new('ShaderNodeTexCoord'); L=m.node_tree.links; L.new(co.outputs['Object'],t.inputs['Vector']); L.new(t.outputs['Fac'],u.inputs['Height']); L.new(u.outputs['Normal'],b.inputs['Normal'])
    M[k]=m; return m
def tex(draw,w,h,rough=.6,metal=0):
    """material from a PIL picture"""
    from PIL import Image
    import tempfile,os
    im=draw; f=tempfile.mktemp(suffix='.png'); im.save(f); m=bpy.data.materials.new('t'); m.use_nodes=True; n=m.node_tree.nodes; b=n.get('Principled BSDF'); t=n.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(f)
    m.node_tree.links.new(t.outputs['Color'],b.inputs['Base Color']); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal; return m
def fin(o,m=None,smooth=True,bev=0,sub=0):
    if m: o.data.materials.clear(); o.data.materials.append(m)
    if bev: x=o.modifiers.new('b','BEVEL'); x.width=bev; x.segments=4; x.limit_method='ANGLE'
    if sub: x=o.modifiers.new('s','SUBSURF'); x.levels=sub; x.render_levels=sub
    if smooth and o.type=='MESH':
        for p in o.data.polygons: p.use_smooth=True
        if bev or not sub:
            try: x=o.modifiers.new('w','WEIGHTED_NORMAL') if bev else None
            except Exception: pass
    return o
def box(p,s,m,bev=.02,rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(size=1,location=p,rotation=rot); o=bpy.context.object; o.scale=s; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); return fin(o,m,bev=bev)
def cyl(p,r,h,m,rot=(0,0,0),bev=0,v=64):
    bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=h,location=p,rotation=rot,vertices=v); return fin(bpy.context.object,m,bev=bev or min(r,h)*.12)
def ball(p,r,m,s=(1,1,1)):
    k='ball_'+m.name; d=bpy.data.meshes.get(k)
    if not d:
        import bmesh; d=bpy.data.meshes.new(k); b=bmesh.new(); bmesh.ops.create_uvsphere(b,u_segments=40,v_segments=20,radius=1); b.to_mesh(d); b.free(); d.materials.append(m)
        for q in d.polygons: q.use_smooth=True
    o=bpy.data.objects.new('b',d); bpy.context.collection.objects.link(o); o.location=p; o.scale=(r*s[0],r*s[1],r*s[2]); return o
def tor(p,R,r,m,rot=(0,0,0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,location=p,rotation=rot,major_segments=96,minor_segments=20); return fin(bpy.context.object,m)
def mesh(v,f,m,smooth=False,bev=0,sub=0):
    d=bpy.data.meshes.new('x'); d.from_pydata(v,[],f); d.update(); o=bpy.data.objects.new('x',d); bpy.context.collection.objects.link(o); return fin(o,m,smooth,bev,sub)
def lathe(prof,m,p=(0,0,0),n=96,mod=None):
    """turn a profile [(radius,z)] round the z axis; mod(angle) scales the radius"""
    v=[];f=[];k=len(prof)
    for i in range(n):
        a=2*math.pi*i/n; q=mod(a) if mod else 1
        for r,z in prof: v.append((r*q*math.cos(a)+p[0],r*q*math.sin(a)+p[1],z+p[2]))
    for i in range(n):
        for j in range(k-1): f.append((i*k+j,((i+1)%n)*k+j,((i+1)%n)*k+j+1,i*k+j+1))
    return mesh(v,f,m,True)
def smoothprof(P,n=8):
    """Catmull-Rom through the points"""
    P=[P[0]]+list(P)+[P[-1]]; o=[]
    for i in range(1,len(P)-2):
        for t in range(n):
            t/=n; o.append(tuple(.5*(2*P[i][k]+(P[i+1][k]-P[i-1][k])*t+(2*P[i-1][k]-5*P[i][k]+4*P[i+1][k]-P[i+2][k])*t*t+(3*P[i][k]-P[i-1][k]-3*P[i+1][k]+P[i+2][k])*t**3) for k in(0,1)))
    return o+[P[-1]]
def curve(pts,r,m,cyc=False,taper=None):
    c=bpy.data.curves.new('c','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=6; s=c.splines.new('NURBS' if len(pts)>3 else 'POLY'); s.points.add(len(pts)-1)
    for i,q in enumerate(pts): s.points[i].co=(*q,1); s.points[i].radius=(taper(i/(len(pts)-1)) if taper else 1)
    s.use_cyclic_u=cyc; s.use_endpoint_u=True; s.order_u=4; c.resolution_u=12; c.use_fill_caps=True; o=bpy.data.objects.new('c',c); bpy.context.collection.objects.link(o); c.materials.append(m); return o
def plate(polys,h,m,p=(0,0,0),rot=(0,0,0),bev=.01):
    """flat shape cut from 2D outlines (inner outlines are holes)"""
    c=bpy.data.curves.new('p','CURVE'); c.dimensions='2D'; c.fill_mode='BOTH'; c.extrude=h/2; c.bevel_depth=bev; c.bevel_resolution=3
    for P in polys:
        s=c.splines.new('POLY'); s.points.add(len(P)-1); s.use_cyclic_u=True
        for i,q in enumerate(P): s.points[i].co=(q[0],q[1],0,1)
    o=bpy.data.objects.new('p',c); bpy.context.collection.objects.link(o); o.location=p; o.rotation_euler=rot; c.materials.append(m); return o
circ=lambda r,x=0,y=0,n=64:[(x+r*math.cos(2*math.pi*i/n),y+r*math.sin(2*math.pi*i/n)) for i in range(n)]
def star(r,k=.765,n=8,x=0,y=0,a0=math.pi/2): return [(x+(r if i%2==0 else r*k)*math.cos(a0+math.pi*i/n),y+(r if i%2==0 else r*k)*math.sin(a0+math.pi*i/n)) for i in range(2*n)]
def arch(w,h,n=20):
    """pointed (four-centred) arch outline standing on y=0"""
    pts=[(-w/2,0),(-w/2,h*.55)]
    for i in range(1,n+1):
        t=i/n; pts.append((-w/2*math.cos(t*math.pi/2)**.9 if t<1 else 0,h*.55+h*.45*math.sin(t*math.pi/2)**1.25))
    return pts+[(-x,y) for x,y in reversed(pts[:-1])]
def light(kind,p,e,size=2,c='#ffffff',to=(0,0,.6)):
    d=bpy.data.lights.new('l',kind); d.energy=e; d.color=hexc(c)[:3]
    if kind=='AREA': d.size=size
    if kind=='POINT': d.shadow_soft_size=size
    if kind=='SUN': d.angle=.12
    o=bpy.data.objects.new('l',d); bpy.context.collection.objects.link(o); o.location=p; o.rotation_euler=(Vector(to)-Vector(p)).to_track_quat('-Z','Y').to_euler(); return o
def cam(p,to,lens=60,dof=None):
    d=bpy.data.cameras.new('c'); d.lens=lens; o=bpy.data.objects.new('c',d); bpy.context.collection.objects.link(o); o.location=p; o.rotation_euler=(Vector(to)-Vector(p)).to_track_quat('-Z','Y').to_euler(); bpy.context.scene.camera=o
    if dof: d.dof.use_dof=True; d.dof.focus_distance=(Vector(dof)-Vector(p)).length; d.dof.aperture_fstop=2.2
def sweep(c):
    """seamless studio floor and wall"""
    v=[];f=[]; pr=[(-6,0)]+[(3.2,0)]+[(3.2+1.8*math.sin(a),1.8-1.8*math.cos(a)) for a in[math.pi/2*i/16 for i in range(1,17)]]+[(5,9)]
    for y,z in pr: v+=[(-14,y,z),(14,y,z)]
    for i in range(len(pr)-1): f.append((2*i,2*i+1,2*i+3,2*i+2))
    return mesh(v,f,mat(c,.85),True)
def world(c,s): 
    w=bpy.data.worlds.new('w'); bpy.context.scene.world=w; w.use_nodes=True; b=w.node_tree.nodes['Background']; b.inputs[0].default_value=hexc(c); b.inputs[1].default_value=s
def render(out,W,H,spp=96,transp=False,view='AgX',look='AgX - Medium High Contrast',exp=0):
    s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.samples=spp; s.cycles.use_denoising=True; s.cycles.max_bounces=6; s.cycles.device='CPU'; s.render.resolution_x=W; s.render.resolution_y=H; s.render.film_transparent=transp; s.render.filepath=out; s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA' if transp else 'RGB'; s.view_settings.exposure=exp
    try: s.view_settings.view_transform=view; s.view_settings.look=look
    except Exception as e: print('view',e)
    bpy.ops.render.render(write_still=True)
