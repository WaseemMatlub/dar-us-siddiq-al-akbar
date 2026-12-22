import sys; sys.path.insert(0,'/tmp/qz/b3')
from lib import *
from PIL import Image, ImageDraw
pi=math.pi
GOLD=lambda:mat('#E2AE45',.24,1); BRASS=lambda:mat('#C98F3C',.3,1); WOOD=lambda:mat('#7A4524',.45,coat=.3,bump=.15,scale=14)
CREAM='#F6EEDC'
def tilepic(W,H,bg,fg,ac,gold,cell=64,border=True):
    """original eight-point star tilework"""
    S=2; im=Image.new('RGB',(W*S,H*S),bg); d=ImageDraw.Draw(im); c=cell*S
    P=lambda pts:[(x,y) for x,y in pts]
    for j in range(H*S//c+2):
        for i in range(W*S//c+2):
            x,y=i*c,j*c
            d.polygon(P(star(c*.47,.68,8,x,y)),fill=fg); d.polygon(P(star(c*.33,.72,8,x,y)),fill=ac); d.polygon(P(star(c*.17,.6,8,x,y)),fill=gold)
            X,Y=x+c/2,y+c/2; d.polygon([(X,Y-c*.25),(X+c*.25,Y),(X,Y+c*.25),(X-c*.25,Y)],fill=ac)
            for a in range(4): q=a*pi/2; d.ellipse([X+c*.09*math.cos(q)-c*.075,Y+c*.09*math.sin(q)-c*.075,X+c*.09*math.cos(q)+c*.075,Y+c*.09*math.sin(q)+c*.075],fill=fg)
            d.ellipse([X-c*.05,Y-c*.05,X+c*.05,Y+c*.05],fill=gold)
    if border:
        for k,col in((0,gold),(6,ac),(26,gold),(30,fg)): d.rectangle([k*S,k*S,W*S-k*S,H*S-k*S],outline=col,width=(20 if col==ac else 4)*S)
    return im.resize((W,H),Image.LANCZOS)
def setmesh_uv(o,flip=False):
    uv=o.data.uv_layers.new(); X=[v.co.x for v in o.data.vertices]; Y=[v.co.y for v in o.data.vertices]; x0,x1,y0,y1=min(X),max(X),min(Y),max(Y)
    for l in o.data.loops: v=o.data.vertices[l.vertex_index].co; uv.data[l.index].uv=((v.x-x0)/(x1-x0),(v.y-y0)/(y1-y0))
def book(p,w,d,h,cover,rot=0,orn=True):
    x,y,z=p; g=[]
    g.append(box((0,0,h*.06),(w,d,h*.12),cover,.015)); g.append(box((0,0,h*.94),(w,d,h*.12),cover,.015)); g.append(box((.02,0,h*.5),(w*.94,d*.93,h*.8),mat('#F3E6C8',.9,bump=.3,scale=90),.01)); g.append(box((-w*.48,0,h*.5),(w*.05,d,h*.98),cover,.02))
    if orn:
        G=GOLD(); g.append(plate([[(-w*.42,-d*.42),(w*.42,-d*.42),(w*.42,d*.42),(-w*.42,d*.42)],[(-w*.39,-d*.39),(w*.39,-d*.39),(w*.39,d*.39),(-w*.39,d*.39)]],.006,G,(0,0,h+.004),bev=.002)); g.append(plate([star(min(w,d)*.24),star(min(w,d)*.17)],.006,G,(0,0,h+.004),bev=.002)); g.append(plate([star(min(w,d)*.1)],.006,G,(0,0,h+.004),bev=.002))
    e=bpy.data.objects.new('e',None); bpy.context.collection.objects.link(e)
    for o in g: o.parent=e
    e.location=p; e.rotation_euler=(0,0,rot); return e
def beads(path,r,m,every,gold=None):
    """beads along a list of points"""
    L=0; last=None; n=0
    for q in path:
        if last is None or (Vector(q)-Vector(last)).length>=every: ball(q,r,gold if gold and n%11==0 else m); last=q; n+=1
def lantern(p,s,glow=True):
    B=GOLD(); x,y,z=p
    P=lambda pr:[(r*s,h*s) for r,h in pr]
    lathe(P(smoothprof([(0,0),(.5,0),(.52,.06),(.4,.12),(.36,.18)])),B,p); 
    lathe(P(smoothprof([(.44,1.12),(.47,1.16),(.44,1.22),(.36,1.36),(.2,1.5),(.1,1.58),(.08,1.64),(.13,1.7),(.09,1.76),(0,1.8)])),B,p)
    for i in range(8):
        a=pi*2*i/8+pi/8; c=(math.cos(a),math.sin(a)); curve([(x+c[0]*.37*s,y+c[1]*.37*s,z+.16*s),(x+c[0]*.47*s,y+c[1]*.47*s,z+.5*s),(x+c[0]*.47*s,y+c[1]*.47*s,z+.85*s),(x+c[0]*.42*s,y+c[1]*.42*s,z+1.15*s)],.022*s,B)
        b=a+pi/8; R=.425*s; plate([star(.13*s),star(.095*s)],.012*s,B,(x+R*math.cos(b),y+R*math.sin(b),z+.66*s),(pi/2,0,b+pi/2),.004*s)
    for h in(.2,.66-.2,.86,1.1): tor((x,y,z+h*s),(.4 if h<.3 else .445 if h<1 else .42)*s,.016*s,B)
    lathe(P(smoothprof([(.36,.18),(.42,.45),(.43,.8),(.39,1.12)])),mat('#FFE2A6',.15,trans=.92),p)
    cyl((x,y,z+.33*s),.11*s,.34*s,mat('#FFF3DA',.5,emit=.25)); ball((x,y,z+.6*s),.06*s,mat('#FFA22E',.5,emit=9),(1,1,1.9)); tor((x,y,z+1.9*s),.09*s,.018*s,B,(pi/2,0,0))
    if glow: light('POINT',(x,y-.0,z+.75*s),46*s*s,.1*s,'#FFA640')
def palm(p,h,lean=.25,seed=1,s=1):
    random.seed(seed); T=mat('#8C623A',.8,bump=.5,scale=20); x,y,z=p; top=(x+lean,y,z+h)
    curve([(x,y,z-.1),(x+lean*.1,y,z+h*.35),(x+lean*.45,y,z+h*.7),top],.085*s,T,taper=lambda t:1.35-.6*t)
    for i in range(int(h*9)): t=i/(h*9); tor((x+lean*(t**1.9),y,z+h*t),.088*s*(1.3-.55*t),.018*s,T)
    for i in range(15):
        a=2*pi*i/15+random.random()*.3; L=(.95+random.random()*.3)*s; dr=.25+random.random()*.55 if i%3 else -.05; G=mat(['#2E7A45','#3C8F4F','#256B3C'][i%3],.55); v=[];f=[]; N=14
        for k in range(N+1):
            t=k/N; r=L*t; zz=.42*s*math.sin(t*1.9)-dr*s*t*t*1.5; w=.15*s*math.sin(min(1,t*1.15+.08)*pi)**.7; c,q=math.cos(a),math.sin(a); X,Y,Z=top[0]+r*c,top[1]+r*q,top[2]+zz
            v+=[(X-q*w,Y+c*w,Z-w*.55),(X,Y,Z),(X+q*w,Y-c*w,Z-w*.55)]
            if k: b=3*k; f+=[(b-3,b-2,b+1,b),(b-2,b-1,b+2,b+1)]
        # cut the leaf into blades
        g=[q for n,q in enumerate(f)]; mesh(v,g,G,False)
    for i in range(7): a=i*.9; ball((top[0]+.13*s*math.cos(a),top[1]+.13*s*math.sin(a),top[2]-.1*s-.03*(i%3)),.055*s,mat('#A5591F',.5))
def dunes(c1,seed=3,amp=.35,y0=-3,y1=9,f1=.55):
    v=[];f=[];NX,NY=150,110; random.seed(seed); ph=[random.random()*6 for _ in range(6)]
    def H(x,y): 
        a=math.sin(x*f1+ph[0]+.35*math.sin(y*.7+ph[1])); b=math.sin(x*.27+y*.55+ph[2]); r=1-abs(a); return amp*(.75*r*r+.6*(1-abs(b))**1.6)*(0.25+min(1,max(0,(y+1.5)/5))*1.5)+.012*math.sin((y+.4*x+.3*math.sin(x*1.3))*26)
    for j in range(NY+1):
        for i in range(NX+1): x=-9+18*i/NX; y=y0+(y1-y0)*j/NY; v.append((x,y,H(x,y)))
    for j in range(NY):
        for i in range(NX): a=j*(NX+1)+i; f.append((a,a+1,a+NX+2,a+NX+1))
    mesh(v,f,mat(c1,.95,bump=.25,scale=120),True); return H
def sky(c1,c2):
    W,H=64,256; im=Image.new('RGB',(W,H)); a=[int(c1[i:i+2],16) for i in(1,3,5)]; b=[int(c2[i:i+2],16) for i in(1,3,5)]
    for y in range(H): im.paste(tuple(int(b[k]+(a[k]-b[k])*(1-y/H)) for k in range(3)),(0,y,W,y+1))
    m=tex(im,W,H); n=m.node_tree.nodes; e=n.new('ShaderNodeEmission'); t=[q for q in n if q.type=='TEX_IMAGE'][0]; m.node_tree.links.new(t.outputs[0],e.inputs[0]); m.node_tree.links.new(e.outputs[0],[q for q in n if q.type=='OUTPUT_MATERIAL'][0].inputs[0]); e.inputs[1].default_value=1.0
    o=mesh([(-16,14,-3),(16,14,-3),(16,14,13),(-16,14,13)],[(0,1,2,3)],m); uv=o.data.uv_layers.new()
    for l,q in zip(o.data.loops,((0,0),(1,0),(1,1),(0,1))): uv.data[l.index].uv=q
def studio(bg,key='#FFF1DC',e=520,fill='#CFE3FF',w=.45,to=(0,0,.8)):
    sweep(bg); world(bg,w); light('AREA',(-3.6,-4.2,5.2),e,2.4,key,to); light('AREA',(4.6,-2.6,2.8),e*.26,3,fill,to); light('AREA',(1.5,2.4,4.6),e*.4,1.6,'#FFFFFF',to)

def aqeedah():  # the night sky: moon, stars and still mountains
    sky('#0B1B45','#3E6FA8'); world('#22406F',.55)
    B=mat('#FFDF9A',.5,emit=.35,bump=.25,scale=5); 
    R,r,dx=1.0,.84,.38; ang=[math.atan2(math.sqrt(max(0,R*R-((R*R-r*r+dx*dx)/(2*dx))**2)),(R*R-r*r+dx*dx)/(2*dx))]; a0=ang[0]; n=60
    out=[(R*math.cos(a0+(2*pi-2*a0)*i/n),R*math.sin(a0+(2*pi-2*a0)*i/n)) for i in range(n+1)]; e0=math.atan2(R*math.sin(a0),R*math.cos(a0)-dx); inn=[(dx+r*math.cos(e0+(2*pi-2*e0)*i/n),r*math.sin(e0+(2*pi-2*e0)*i/n)) for i in range(n+1)]
    plate([out+inn[::-1][1:-1]],.12,B,(0,3,2.75),(pi/2,-.35,0),.05)
    random.seed(5)
    for i in range(90):
        x=random.uniform(-8,8); z=random.uniform(1.7,7); ball((x,11,z),random.choice([.012,.016,.02,.03]),mat('#FFF6DC',.5,emit=7))
    for x,z,s in((-1.9,3.5,.13),(1.75,3.2,.16),(1.35,2.05,.09),(-1.5,2.2,.09),(2.6,2.4,.1),(-2.7,2.7,.1)): plate([star(s,.42,4)],.03,mat('#FFE9B8',.4,emit=2),(x,3,z),(pi/2,0,0),.01)
    for y,c,am,sd in((8,'#3C669C',2.0,2),(5,'#274D80',1.35,9),(2.4,'#16335C',.8,4)):
        random.seed(sd); N=160; ph=[random.random()*6 for _ in range(7)]; top=[]
        for i in range(N+1): x=-10+20*i/N; top.append((x,sum(am*(.55/(k+1))*abs(math.sin(x*(.35+.37*k)+ph[k])) for k in range(5))))
        plate([[(-10,-3)]+top+[(10,-3)]],.3,mat(c,.95),(0,y,0),(pi/2,0,0),.0)
    light('SUN',(-3,-3,5),1.2,c='#BBD2FF',to=(0,3,1)); light('POINT',(0,1.6,2.8),60,.8,'#FFE2A0'); cam((0,-6.5,1.75),(0,3,1.95),55)
def fiqh():   # a prayer mat with a tasbih before a tiled mihrab
    studio('#DCEBEF',e=600); W,H=380,620
    im=tilepic(W,H,'#0F4F6B','#1F7F95','#0B3A5A','#E2B65A',54); d=ImageDraw.Draw(im)
    A=[(W/2+x*1.0,H-46-y) for x,y in arch(W-100,H-110)]; d.polygon(A,fill='#0B3A5A'); d.line(A+[A[0]],fill='#E2B65A',width=8); B_=[(W/2+x,H-70-y) for x,y in arch(W-150,H-175)]; d.line(B_+[B_[0]],fill='#7FC6CF',width=4)
    d.line([(W/2,80),(W/2,215)],fill='#E2B65A',width=3); d.polygon([(W/2-34,225),(W/2+34,225),(W/2+24,290),(W/2-24,290)],fill='#E2B65A'); d.polygon([(W/2-18,236),(W/2+18,236),(W/2+13,280),(W/2-13,280)],fill='#FFE7AE')
    v=[];f=[];NX,NY=40,80; w,h=1.75,3.0
    for j in range(NY+1):
        for i in range(NX+1): x=-w/2+w*i/NX; y=-1.75+h*j/NY; v.append((x,y,.035+.012*math.sin(x*5+y*3)+.01*math.sin(y*7)))
    for j in range(NY):
        for i in range(NX): a=j*(NX+1)+i; f.append((a,a+1,a+NX+2,a+NX+1))
    o=mesh(v,f,tex(im,W,H,.95),True); setmesh_uv(o); o.modifiers.new('t','SOLIDIFY').thickness=.05
    for y in(-1.75,1.25):
        for i in range(58): x=-w/2+w*(i+.5)/58; curve([(x,y,.03),(x+random.uniform(-.012,.012),y+(-.13 if y<0 else .13),.012)],.008,mat('#EFE0BC',.9))
    # niche
    F=tex(tilepic(520,560,'#1B6E8C','#49B3C6','#174E86','#F0D38A',52),1,1,.25); o=mesh([(-1.7,-1.9,0),(1.7,-1.9,0),(1.7,1.9,0),(-1.7,1.9,0)],[(0,1,2,3)],F); setmesh_uv(o); o.location=(0,1.98,1.75); o.rotation_euler=(pi/2,0,0)
    plate([[(-1.7,-.12),(1.7,-.12),(1.7,3.6),(-1.7,3.6)],[(-1.42,-.2+.08),(1.42,-.12),(1.42,3.3),(-1.42,3.3)]],.2,mat('#F3E7CD',.5),(0,1.9,0),(pi/2,0,0),.02)
    plate([arch(2.0,2.75)],.02,mat('#0F3E66',.45),(0,1.93,0),(pi/2,0,0),.0); plate([arch(2.24,2.92),arch(2.0,2.75)],.14,GOLD(),(0,1.86,0),(pi/2,0,0),.012)
    lantern((0,1.55,1.5),.42); curve([(0,1.55,2.3),(0,1.55,2.62)],.008,GOLD())
    T=[(.42*math.cos(t)+.98+.06*math.cos(3*t),.34*math.sin(t)-1.1+.05*math.sin(2*t),.09) for t in[2*pi*i/400 for i in range(400)]]; beads(T,.042,mat('#8C2F2B',.18,coat=1),.082,GOLD()); 
    curve([(1.4,-1.1,.09),(1.52,-1.16,.06),(1.66,-1.2,.05)],.02,GOLD())
    cam((0,-9.0,4.1),(0,.35,1.32),52)
def tilawah():  # an open mushaf on a rehal
    studio('#CFE6E2',e=560); w=WOOD()
    for s in(1,-1):
        P=[(-.8,0),(-.8,.35),(-.62,.5),(-.8,.68),(-.8,1.86),(.8,1.86),(.8,.68),(.62,.5),(.8,.35),(.8,0),(.52,0),(.4,.32),(-.4,.32),(-.52,0)]
        plate([P,star(.17,.7,8,0,.62),star(.1,.7,8,-.4,.66),star(.1,.7,8,.4,.66)],.07,w,(-s*.62,0,-.0),(pi/2-0,0,pi/2) ,.012).rotation_euler=(pi/2+0,0,pi/2)
    for o in list(bpy.context.collection.objects)[-2:]: pass
    a,b=list(bpy.context.collection.objects)[-2:]
    for o,s in((a,1),(b,-1)): o.location=(-s*.66,0,0); o.rotation_euler=(pi/2,0,pi/2); o.rotation_mode='XYZ'; o.delta_rotation_euler=(0,0,0); o.matrix_world=__import__('mathutils').Matrix.Translation((-s*.62,0,0))@__import__('mathutils').Matrix.Rotation(s*.92,4,'Y')@__import__('mathutils').Matrix.Rotation(pi/2,4,'Z')@__import__('mathutils').Matrix.Rotation(pi/2,4,'X')
    # pages: two curved leaves, lines suggested only
    im=Image.new('RGB',(600,440),'#FBF4E1'); d=ImageDraw.Draw(im)
    for x0 in(0,300):
        d.rectangle([x0+18,18,x0+282,422],outline='#1F7F95',width=14); d.rectangle([x0+30,30,x0+270,410],outline='#D9A441',width=4); d.rectangle([x0+44,46,x0+256,84],fill='#1F7F95'); d.rectangle([x0+44,46,x0+256,84],outline='#D9A441',width=3); d.polygon(star(15,.7,8,x0+150,65),fill='#F0D38A')
        random.seed(x0+1)
        for k in range(9):
            y=108+k*33; x=x0+252
            while x>x0+54: q=random.randint(10,34); q=min(q,x-x0-50); d.rounded_rectangle([x-q,y,x,y+6],3,fill='#3B332B'); x-=q+9
            if k%3==1: d.ellipse([x0+60+k*14,y-4,x0+74+k*14,y+10],outline='#D9A441',width=3)
    N=30; h=1.5
    def page(off,m,z0,grow):
        v=[];f=[]
        for i in range(2*N+1):
            t=(i-N)/N; x=t*1.12*grow; z=z0+.83*abs(t)**1.03+.17*math.sin(min(1,abs(t)*1.25)*pi)*(1 if off else .2)
            v+=[(x,-h/2*grow,z),(x,h/2*grow,z)]
        for i in range(2*N): f.append((2*i,2*i+2,2*i+3,2*i+1))
        return mesh(v,f,m,True)
    c=page(0,mat('#0E5A6E',.4,coat=.4),.60,1.05); c.modifiers.new('t','SOLIDIFY').thickness=-.04
    for k in range(7): q=page(1,mat('#EADBB8' if k%2 else '#F8EFD8',.9),.645+.013*k,1.0-.002*k)
    o=page(1,tex(im,1,1,.85),.745,.985); setmesh_uv(o)
    curve([(0,-.7,.79),(.02,-.86,.72),(.03,-.92,.5),(-.02,-.95,.28)],.022,mat('#B3263A',.5))
    cam((0,-6.4,4.1),(0,-.02,.72),66)
def adab():   # tea laid out for a guest
    studio('#F3DDCB',e=560); G=GOLD()
    cyl((0,0,.05),1.75,.08,G,v=96); tor((0,0,.12),1.73,.05,G); plate([star(1.25,.77),star(1.16,.77)],.012,mat('#A8741F',.35,1),(0,0,.095),bev=.003)
    E=mat('#17788F',.12,coat=1); W=mat('#F7F1E4',.2,coat=1); p=(-.38,.25,.1)
    lathe(smoothprof([(0,0),(.42,.0),(.44,.05),(.36,.1),(.55,.3),(.66,.55),(.58,.82),(.36,1.0),(.34,1.05)]),E,p); lathe(smoothprof([(.37,1.04),(.36,1.1),(.24,1.22),(.1,1.3),(.06,1.36),(.11,1.43),(.06,1.51),(0,1.54)]),G,p)
    for z,r in((.12,.38),(1.03,.37)): tor((p[0],p[1],p[2]+z),r,.028,G)
    for i in range(12): a=2*pi*i/12; plate([star(.085,.5)],.012,G,(p[0]+.655*math.cos(a),p[1]+.655*math.sin(a),p[2]+.56),(pi/2,0,a+pi/2),.004)
    curve([(p[0]-.5,p[1]-.1,.48),(p[0]-.85,p[1]-.18,.6),(p[0]-.95,p[1]-.2,.95),(p[0]-1.18,p[1]-.26,1.2)],.085,G,taper=lambda t:1.35-.75*t); curve([(p[0]+.5,p[1]+.1,.95),(p[0]+.95,p[1]+.16,1.12),(p[0]+1.1,p[1]+.18,.75),(p[0]+.85,p[1]+.14,.45),(p[0]+.55,p[1]+.1,.38)],.05,G)
    for x,y in((.78,-.55),(.15,-.95)):
        lathe(smoothprof([(0,.0),(.3,.0),(.34,.04),(.36,.07)]),W,(x,y,.1)); tor((x,y,.17),.355,.012,G)
        lathe(smoothprof([(0,.06),(.13,.06),(.16,.12),(.13,.26),(.19,.46),(.2,.5)]),mat('#FFFFFF',.03,trans=1),(x,y,.1)); lathe(smoothprof([(0,.09),(.12,.09),(.145,.13),(.118,.26),(.165,.41),(0,.411)]),mat('#B4521C',.1,trans=.55),(x,y,.1)); tor((x,y,.6),.197,.01,G)
    lathe(smoothprof([(0,0),(.2,0),(.22,.05),(.36,.17),(.4,.22)]),W,(1.12,.42,.1)); random.seed(4)
    for i in range(16): a=random.random()*6.3; r=random.random()*.24; q=ball((1.12+r*math.cos(a),.42+r*math.sin(a),.3+.09*(1-r/.24)+random.random()*.05),.075,mat(['#6B3416','#85431C','#5A2A12'][i%3],.28,coat=.6),(1.5,1,1)); q.rotation_euler=(0,random.random(),a)
    cam((0,-6.6,3.1),(0,-.05,.62),60)
def seerah():  # palms and dunes at first light
    sky('#F08A4B','#FFD79A'); world('#FFD9A8',.5); H=dunes('#E3B173',3,.5)
    ball((1.6,13,2.1),.95,mat('#FFD27A',.5,emit=5)); palm((-1.55,.6,H(-1.55,.6)),2.6,.35,1,1.0); palm((-.95,1.4,H(-.95,1.4)),2.0,-.3,2,.9); palm((-2.3,1.9,H(-2.3,1.9)),1.7,-.2,5,.85)
    for x,y,s in((-1.1,.2,.16),(-1.9,.1,.11),(-.75,.55,.1),(2.1,-.4,.13),(2.35,-.25,.08)): ball((x,y,H(x,y)+s*.2),s,mat('#A87B52',.9,bump=.6,scale=6),(1.3,1,.75))
    light('SUN',(5,7,3.2),3.4,c='#FFD08A',to=(0,0,0)); light('SUN',(-3,-5,5),1.5,c='#FFE8D0',to=(0,0,0)); cam((0,-6.8,1.75),(0,2,1.35),50)
def sahabah():  # a camp of tents at an oasis, evening
    sky('#31457E','#F0A98A'); world('#8C86B8',.55); H=dunes('#C99A6E',8,.42)
    def tent(x,y,s,c):
        z=H(x,y)-.03; w,d,h=1.15*s,.8*s,1.0*s; v=[];f=[];N=16
        for j in range(N+1):
            q=j/N; yy=-d+2*d*q
            for i in range(2*N+1): t=(i-N)/N; e=abs(t); v.append((x+t*w*(1+.06*math.cos(q*2*pi)),y+yy,z+h*(1-e**.72)*(1-.07*math.sin(q*pi))+.0))
        for j in range(N):
            for i in range(2*N): a=j*(2*N+1)+i; f.append((a,a+1,a+2*N+2,a+2*N+1))
        o=mesh(v,f,mat(c,.9,bump=.3,scale=80),True); o.modifiers.new('t','SOLIDIFY').thickness=.03
        A=mesh([(x-w*.96,y-d*.93,z),(x-.16*s,y-d*.93,z),(x-.02*s,y-d*.93,z+h*.96),(x-w*.4,y-d*.93,z+h*.46)],[(0,1,2,3)],mat(c,.9)); mesh([(x+w*.96,y-d*.93,z),(x+.16*s,y-d*.93,z),(x+.02*s,y-d*.93,z+h*.96),(x+w*.4,y-d*.93,z+h*.46)],[(3,2,1,0)],mat(c,.9))
        for k in(-1,1): curve([(x,y+k*d*1.0,z-.05),(x,y+k*d*1.0,z+h*1.08)],.025*s,mat('#6B4326',.7)); curve([(x+k*w*.5,y-d,z+h*.4),(x+k*w*1.3,y-d*1.35,z+.02)],.008,mat('#EAD9B5',.9)); ball((x+k*w*1.3,y-d*1.35,z+.02),.025,mat('#6B4326',.7))
        light('POINT',(x,y,z+.35*s),16*s*s,.12,'#FFB455')
    tent(.35,.3,1.15,'#F1E3C6'); tent(-1.75,1.6,.95,'#C9675A'); tent(2.35,1.9,.9,'#4F86A0'); palm((1.75,1.2,H(1.75,1.2)),2.5,.3,3,1); palm((-2.6,2.2,H(-2.6,2.2)),2.2,-.25,6,.95)
    x,y=-.95,-.75; z=H(x,y)
    for i in range(6): a=i*pi/3; o=cyl((x+.07*math.cos(a),y+.07*math.sin(a),z+.06),.028,.36,mat('#5A3820',.9),(1.15,0,a+pi/2))
    for i,(r,h,c,e) in enumerate(((.13,.44,'#FF6A0A',3.2),(.075,.27,'#FFC02E',5))): lathe(smoothprof([(0,0),(r*.8,.03),(r,.09),(r*.5,h*.65),(0,h)]),mat(c,.5,emit=e),(x,y-(.06 if h<.3 else 0),z+.08))
    light('POINT',(x,y-.05,z+.35),28,.1,'#FF9A3C')
    for i in range(9): a=i*.7; ball((x+.22*math.cos(a),y+.22*math.sin(a),z+.03),.055,mat('#8D7B6C',.9),(1.2,1,.8))
    light('SUN',(-6,5,2.6),1.9,c='#FFB38A',to=(0,0,0)); light('SUN',(4,-5,5),.75,c='#BBC6FF',to=(0,0,0)); cam((0,-6.8,1.7),(0,2,1.2),50)
def quran():   # a bound mushaf, standing
    studio('#D9E4F2',e=600); w,h,t=1.62,2.2,.42; C=mat('#123F73',.32,coat=.6); G=GOLD()
    before=set(bpy.data.objects)
    box((0,-t/2,h/2),(w,.06,h),C,.02); box((0,t/2,h/2),(w,.06,h),C,.02); box((-w/2+.03,0,h/2),(.07,t+.04,h),C,.03); box((.03,0,h/2),(w*.93,t*.92,h*.95),mat('#EBD08A',.4,.5,bump=.5,scale=120),.01); y=-t/2-.034
    rec=lambda a,b:[(-a,-b),(a,-b),(a,b),(-a,b)]
    P=lambda L,z=h/2,x=.03,m=None,hh=.012: plate(L,hh,m or G,(x,y,z),(pi/2,0,0),.004)
    P([rec(.7,1.0),rec(.655,.955)]); P([rec(.61,.91),rec(.595,.895)]); P([star(.5,.8,8),star(.45,.8,8)]); P([star(.4,.77,8)],m=mat('#1E8CA3',.25,coat=1)); P([star(.33,.77,8),star(.29,.77,8)],hh=.02); P([star(.2,.55,8)],hh=.024)
    for a in(-1,1):
        P([[(0,a*.5),(.1,a*.62),(0,a*.78),(-.1,a*.62)]],hh=.014)
        for b in(-1,1): P([[(b*.595,a*.895),(b*.595,a*.52),(b*.46,a*.62),(b*.4,a*.74),(b*.26,a*.8),(b*.2,a*.895)]],hh=.012); 
    e=bpy.data.objects.new('e',None); bpy.context.collection.objects.link(e)
    for o in set(bpy.data.objects)-before-{e}: o.parent=e
    e.location=(-.1,.1,.0); e.rotation_euler=(-.0,0,-.42)
    curve([(.25,-.2,.12),(.33,-.45,.05),(.42,-.75,.02),(.36,-1.0,.015)],.03,mat('#B3263A',.5))
    T=[(.95+.36*math.cos(q),-.75+.27*math.sin(q)+.05*math.cos(3*q),.05) for q in[2*pi*i/400 for i in range(400)]]; beads(T,.045,mat('#E9DFC9',.2,coat=1),.088,G)
    cam((0,-7.2,2.5),(.08,0,1.02),58)
def tazkiyah():  # a lit lantern and a tasbih at night
    sweep('#21405F'); world('#1D3554',.35); lantern((-.15,.2,.0),1.25); T=[(.75+.62*math.cos(q),-.75+.36*math.sin(q)+.06*math.cos(3*q),.055) for q in[2*pi*i/600 for i in range(600)]]; beads(T,.055,mat('#1F9C95',.15,coat=1),.108,GOLD()); curve([(.15,-.8,.05),(-.05,-.9,.05),(-.28,-.92,.04)],.025,GOLD())
    lantern((-1.75,1.4,0),.8); lantern((1.75,1.7,0),.7); light('AREA',(-4,-4,5),160,2.5,'#BBD6FF'); light('AREA',(3,3,4),120,1.5,'#FFD9A0'); cam((0,-7.2,2.4),(0,0,.98),58)
def halal():   # honest scales
    studio('#E9E2C8',e=580); B=GOLD(); 
    lathe(smoothprof([(0,0),(.62,0),(.64,.06),(.5,.12),(.2,.2),(.1,.3),(.07,.5),(.09,.62),(.06,.75),(.055,1.7),(.1,1.8),(.06,1.9),(.05,2.05),(.1,2.15),(.05,2.27),(0,2.32)]),B); curve([(-1.25,0,1.93),(-.8,0,2.03),(-.3,0,1.99),(0,0,1.95),(.3,0,1.99),(.8,0,2.03),(1.25,0,1.93)],.04,B)
    for s in(-1,1):
        x=s*1.25; ball((x,0,1.93),.06,B); lathe(smoothprof([(0,0),(.25,.02),(.45,.1),(.52,.2),(.54,.21)]),B,(x,0,.72))
        for i in range(3): a=2*pi*i/3+.5; curve([(x,0,1.9),(x+.52*math.cos(a),.52*math.sin(a),.92)],.009,B)
    random.seed(2)
    for i in range(12): a=random.random()*6.3; r=random.random()*.26; q=ball((-1.25+r*math.cos(a),r*math.sin(a),.84+.1*(1-r/.26)+random.random()*.06),.095,mat(['#6B3416','#85431C'][i%2],.28,coat=.6),(1.5,1,1)); q.rotation_euler=(0,random.random(),a)
    for i in range(9): a=i*2.4; r=.05*math.sqrt(i)*1.6; cyl((1.25+r*math.cos(a),r*math.sin(a),.8+.035*(8-i)),.12,.035,mat('#D9DDE2',.25,1) if i%2 else B,(random.uniform(-.2,.2),random.uniform(-.2,.2),0),v=48)
    cam((0,-7.4,2.3),(0,0,1.14),60)
def family():  # a front door with flowers
    world('#FFE6CE',.6); mesh([(-9,-6,0),(9,-6,0),(9,3,0),(-9,3,0)],[(0,1,2,3)],mat('#D9C0A0',.9,bump=.2,scale=30)); WL=mat('#F1DDC0',.9,bump=.35,scale=22)
    plate([[(-8,0),(8,0),(8,7),(-8,7)],arch(1.7,2.75)],.3,WL,(0,1,0),(pi/2,0,0),.01); plate([arch(2.05,3.0),arch(1.7,2.75)],.42,mat('#FBF3E2',.6),(0,.92,0),(pi/2,0,0),.02)
    F=tex(tilepic(300,300,'#1B6E8C','#49B3C6','#174E86','#F0D38A',50,False),1,1,.25)
    for s in(-1,1): o=mesh([(-.2,-1.35,0),(.2,-1.35,0),(.2,1.35,0),(-.2,1.35,0)],[(0,1,2,3)],F); u=o.data.uv_layers.new(); [setattr(u.data[l.index],'uv',q) for l,q in zip(o.data.loops,((0,0),(.3,0),(.3,2),(0,2)))]; o.location=(s*1.32,.83,1.4); o.rotation_euler=(pi/2,0,0)
    D=mat('#1C7690',.45,coat=.3); plate([arch(1.7,2.75)],.08,D,(0,1.0,0),(pi/2,0,0),.0)
    for s in(-1,1):
        for z,hh in((.55,.62),(1.38,.68)): box((s*.42,.94,z),(.6,.05,hh),mat('#2388A3',.4,coat=.4),.025); plate([star(.19,.7),star(.13,.7)],.03,GOLD(),(s*.42,.9,z),(pi/2,0,0),.006)
        tor((s*.12,.86,1.06),.075,.016,GOLD(),(pi/2,0,0)); ball((s*.12,.9,1.14),.03,GOLD())
    box((0,.93,1.2),(.03,.05,2.4),mat('#125468',.5),.01); box((0,.35,.07),(2.5,.9,.14),mat('#EFE2CC',.8),.03)
    random.seed(7)
    for s in(-1,1):
        x=s*1.75; lathe(smoothprof([(0,0),(.22,0),(.25,.05),(.34,.4),(.38,.46),(.36,.5),(.3,.46)]),mat('#B9603C',.75),(x,.3,0))
        for i in range(60): a=random.random()*6.3; r=random.random()**.5*.4; h=.55+random.random()*.55*(1-r); ball((x+r*math.cos(a),.3+r*math.sin(a),h),.085,mat(['#3C8F4F','#2E7A45'][i%2],.6),(1.3,.8,.5)).rotation_euler=(random.random(),random.random(),a)
        for i in range(17): a=random.random()*6.3; r=.18+random.random()*.24; h=.68+random.random()*.55; ball((x+r*math.cos(a),.3+r*math.sin(a)-.08,h),.07,mat(['#E2557A','#F08BA5','#FFFFFF'][i%3],.5),(1,1,.75))
    lantern((-1.32,.45,.0),.001,False) if 0 else None; light('SUN',(-4,-5,6),3.2,c='#FFE6C2',to=(0,1,0)); light('AREA',(4,-4,3),130,3,'#CFE3FF'); cam((.0,-6.9,1.75),(0,.9,1.38),50)
def doubts():  # a lamp beside the books
    sweep('#4A3A66'); world('#3B2F57',.4); book((.35,.1,0),1.75,1.25,.3,mat('#7A2E3A',.4,coat=.4),.12); book((.3,.12,.3),1.6,1.15,.26,mat('#1C6E86',.4,coat=.4),-.1); book((.36,.1,.56),1.45,1.05,.24,mat('#B98330',.4,coat=.4),.2)
    B=GOLD(); p=(.3,.08,.81)
    lathe(smoothprof([(0,0),(.27,0),(.28,.04),(.12,.12),(.1,.18),(.3,.28),(.36,.38),(.28,.48),(.12,.53),(.09,.58),(.05,.64),(0,.66)]),B,p); curve([(p[0]-.28,p[1],p[2]+.36),(p[0]-.55,p[1],p[2]+.38),(p[0]-.78,p[1],p[2]+.5),(p[0]-.86,p[1],p[2]+.56)],.1,B,taper=lambda t:1.35-.75*t); curve([(p[0]+.3,p[1],p[2]+.42),(p[0]+.6,p[1],p[2]+.56),(p[0]+.62,p[1],p[2]+.25),(p[0]+.3,p[1],p[2]+.3)],.03,B)
    q=(p[0]-.88,p[1],p[2]+.6); lathe(smoothprof([(0,0),(.07,.05),(.085,.12),(.04,.26),(0,.36)]),mat('#FF9416',.5,emit=4),q); lathe(smoothprof([(0,0),(.035,.03),(.04,.07),(0,.17)]),mat('#FFE27A',.5,emit=6),(q[0],q[1]-.06,q[2]+.03)); light('POINT',(q[0]-.02,q[1]-.12,q[2]+.2),75,.1,'#FFB45A')
    light('AREA',(-3.6,-4.2,5.2),210,2.4,'#FFE9D0'); light('AREA',(4.4,2.4,3.6),200,2,'#B9A6FF'); cam((0,-6.9,2.35),(-.0,0,.82),70)
ALL=dict(aqeedah=aqeedah,fiqh=fiqh,tilawah=tilawah,adab=adab,seerah=seerah,sahabah=sahabah,quran=quran,tazkiyah=tazkiyah,halal=halal,family=family,doubts=doubts)
if __name__=='__main__':
    import time
    a=[x for x in sys.argv[1:] if x in ALL] or list(ALL); q='-hq' in sys.argv
    for k in a:
        t=time.time(); reset()
        try: ALL[k](); render(f'/tmp/qz/b3/{k}.png',*((688,516,64) if q else (380,285,24))); print(k,round(time.time()-t),'s',flush=True)
        except Exception as e: import traceback; traceback.print_exc()
