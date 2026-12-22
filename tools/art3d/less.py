import sys; sys.path.insert(0,'/tmp/qz/b3')
import subj; from subj import *
C1,C2,C3,C4,C5,C6,C7='#DCEBEF','#F3DDCB','#D9E4F2','#E4EBD8','#EFE6CF','#E9DDEB','#CFE6E2'
W_=lambda:mat('#F7F1E4',.35,coat=.4); PAPER=lambda:mat('#F6EBCF',.9,bump=.2,scale=40); STONE=lambda c='#C9BBA4':mat(c,.9,bump=.5,scale=9); CLAY=lambda:mat('#B9603C',.75,bump=.15,scale=20); LEAF=lambda i=0:mat(['#3C8F4F','#2E7A45','#58A35C'][i%3],.6)
def std(z=.7,d=7.2,h=2.6,lens=58): cam((0,-d,h),(0,0,z),lens)
O={}
def reg(*k):
    def f(fn):
        for x in k: O[x]=fn
        return fn
    return f
def nightset(c='#1F3E68'): sweep(c); world(c,.45); light('AREA',(-3.6,-4.2,5.2),170,2.4,'#CFE0FF'); light('AREA',(3,2.6,4),160,1.6,'#FFD9A0')
def cloth(w,h,m,p,rot=(0,0,0),amp=.05,f=6,seed=1):
    random.seed(seed); v=[];fc=[];N=60; a=random.random()*6
    for j in range(N+1):
        for i in range(N+1): x=-w/2+w*i/N; y=-h/2+h*j/N; v.append((x,y,amp*math.sin(x*f+a+.4*math.sin(y*2))*(.5+.5*j/N)))
    for j in range(N):
        for i in range(N): q=j*(N+1)+i; fc.append((q,q+1,q+N+2,q+N+1))
    o=mesh(v,fc,m,True); o.modifiers.new('t','SOLIDIFY').thickness=.03; o.location=p; o.rotation_euler=rot; return o
def rug2(p,rot=0,w=1.5,h=2.5,cs=('#0F4F6B','#1F7F95','#0B3A5A')):
    im=tilepic(300,500,*cs,'#E2B65A',50); d=ImageDraw.Draw(im); A=[(150+x,470-y) for x,y in arch(210,400)]; d.polygon(A,fill=cs[2]); d.line(A+[A[0]],fill='#E2B65A',width=6)
    o=mesh([(-w/2,-h/2,0),(w/2,-h/2,0),(w/2,h/2,0),(-w/2,h/2,0)],[(0,1,2,3)],tex(im,1,1,.95)); setmesh_uv(o); o.modifiers.new('t','SOLIDIFY').thickness=.03; o.location=(p[0],p[1],p[2]+.03); o.rotation_euler=(0,0,rot)
    return o
def tasbih(cx,cy,R=.6,c='#1F9C95',r=.06,z=.06):
    beads([(cx+R*math.cos(q),cy+R*.62*math.sin(q)+.05*math.cos(3*q),z) for q in[2*pi*i/700 for i in range(700)]],r,mat(c,.15,coat=1),r*1.97,GOLD()); curve([(cx+R*.97,cy-.05,z),(cx+R+.25,cy-.14,z*.9),(cx+R+.5,cy-.16,z*.8)],r*.45,GOLD())
def scrollm(p,L,r,rot=0,tie='#B3263A'):
    e=[cyl((0,0,r),r,L,PAPER(),(0,pi/2,0),bev=.01)]; e+=[cyl((s*(L/2+.03),0,r),r*.5,.1,GOLD(),(0,pi/2,0)) for s in(-1,1)]+[ball((s*(L/2+.12),0,r),r*.45,GOLD()) for s in(-1,1)]+[tor((0,0,r),r*1.02,.028,mat(tie,.5),(0,pi/2,0))]
    E=bpy.data.objects.new('e',None); bpy.context.collection.objects.link(E); [setattr(o,'parent',E) for o in e]; E.location=p; E.rotation_euler=(0,0,rot)
def tree(p,s=1,c=0,trunk='#6B4326',n=26,seed=1,leafc=None):
    random.seed(seed); x,y,z=p; T=mat(trunk,.9,bump=.5,scale=8); curve([(x,y,z-.05),(x+.05*s,y,z+.5*s),(x-.03*s,y,z+1.0*s)],.11*s,T,taper=lambda t:1.4-.6*t)
    for k in(-1,1): curve([(x,y,z+.75*s),(x+k*.2*s,y,z+1.05*s),(x+k*.42*s,y,z+1.3*s)],.055*s,T)
    for i in range(n): a=random.random()*6.3; r=.62*s*random.random()**.5; h=random.random(); ball((x+r*math.cos(a)*(1.15-.35*h),y+r*math.sin(a)*.8,z+s*(1.12+.85*h)),s*(.2+.12*random.random()),mat(leafc[i%len(leafc)],.65) if leafc else LEAF(i+c))
def domed(p,s,wall='#F4EBDA',dome='#1B8A5A',mins=2):
    x,y,z=p; W=mat(wall,.7); D=mat(dome,.3,coat=.7); G=GOLD(); box((x,y,z+.55*s),(2.0*s,1.4*s,1.1*s),W,.02); box((x,y,z+1.13*s),(2.12*s,1.5*s,.08*s),G if 0 else W,.02); cyl((x,y,z+1.3*s),.58*s,.3*s,W)
    lathe([(r*s,h*s) for r,h in smoothprof([(.6,1.42),(.68,1.6),(.66,1.85),(.5,2.1),(.24,2.3),(.05,2.45),(0,2.5)])],D,(x,y,z)); cyl((x,y,z+2.58*s),.018*s,.26*s,G); ball((x,y,z+2.58*s),.05*s,G); tor((x,y,z+2.76*s),.055*s,.014*s,G,(pi/2,0,0))
    for i in range(12): a=2*pi*i/12; plate([arch(.12*s,.2*s)],.02,mat('#1F5E7D',.3),(x+.585*s*math.cos(a),y+.585*s*math.sin(a),z+1.2*s),(pi/2,0,a+pi/2),.002)
    for dx,w,h in((0,.46,.8),(-.62,.3,.55),(.62,.3,.55)):
        plate([arch((w+.1)*s,(h+.09)*s),arch(w*s,h*s)],.06*s,G,(x+dx*s,y-.71*s,z+(.02 if dx==0 else .2)*s),(pi/2,0,0),.004); plate([arch(w*s,h*s)],.02,mat('#1F5E7D',.35),(x+dx*s,y-.7*s,z+(.02 if dx==0 else .2)*s),(pi/2,0,0),.0)
    for k in((-1,1)[:mins] if mins else()):
        mx=x+k*1.28*s; cyl((mx,y+.1,z+1.15*s),.13*s,2.3*s,W); [cyl((mx,y+.1,z+h*s),.19*s,.07*s,W) for h in(1.55,2.25)]; cyl((mx,y+.1,z+2.45*s),.095*s,.4*s,W); lathe([(r*s,h*s) for r,h in smoothprof([(.12,2.62),(.14,2.7),(.09,2.86),(0,3.0)])],D,(mx,y+.1,z)); cyl((mx,y+.1,z+3.05*s),.01*s,.16*s,G)
def kaaba(p,s,band=True):
    x,y,z=p; K=mat('#15130F',.8,bump=.12,scale=50); G=GOLD(); box((x,y,z+.72*s),(1.25*s,1.1*s,1.44*s),K,.012); box((x,y,z+.03*s),(1.36*s,1.2*s,.08*s),mat('#D8D0C2',.4),.02)
    for ax,L,off in((0,1.25,-.556),(1,1.1,-.631)):
        for sg in(1,-1):
            o=sg*off*s; q=lambda w,h,zz:box((x+(0 if ax==0 else o),y+(o if ax==0 else 0),z+zz*s),((w*s,.012*s,h*s) if ax==0 else (.012*s,w*s,h*s)),G,.002)
            q(L*1.005,.018,1.17);q(L*1.005,.018,.99)
            n=9
            for i in range(n): u=(-L/2+L*(i+.5)/n)*s; plate([star(.062*s,.62)],.01*s,G,(x+(u if ax==0 else o),y+(o if ax==0 else u),z+1.08*s),(pi/2,0,0 if ax==0 else pi/2),.002)
    box((x+.3*s,y-.565*s,z+.5*s),(.3*s,.03*s,.62*s),G,.01); plate([star(.08*s,.6)],.02*s,mat('#8A5E1E',.4,1),(x+.3*s,y-.585*s,z+.55*s),(pi/2,0,0),.003)
def floor(c='#E8E4DA'): return mesh([(-14,-7,0),(14,-7,0),(14,13,0),(-14,13,0)],[(0,1,2,3)],mat(c,.28,bump=.02))
def arcade(y,n=9,w=1.1,h=1.7,c='#EFE4CE'):
    A=[[(-n*w/2-.4,0),(n*w/2+.4,0),(n*w/2+.4,h+.55),(-n*w/2-.4,h+.55)]]+[[(q[0]+(i-(n-1)/2)*w,q[1]+.02) for q in arch(w*.74,h)] for i in range(n)]; plate(A,.25,mat(c,.7),(0,y,0),(pi/2,0,0),.01); box((0,y,h+.6),(n*w+1,.4,.09),mat('#D9A441',.35,.9),.01); box((0,y+.6,1),(n*w+1,.05,2.6),mat('#8C7B66',.9))
def day(sk1='#5FAFDB',sk2='#EAF4F5',sun='#FFF0D4',e=3): sky(sk1,sk2); world('#CFE6F5',.7); light('SUN',(-5,-5,6),e,c=sun,to=(0,0,0))
def night(sk1='#0B1B45',sk2='#3E6FA8',n=80,seed=5):
    sky(sk1,sk2); world('#22406F',.6); light('SUN',(-3,-4,6),1.2,c='#C5D8FF',to=(0,2,0)); random.seed(seed)
    for i in range(n): ball((random.uniform(-8,8),11,random.uniform(2.3,7)),random.choice([.012,.016,.02,.03]),mat('#FFF6DC',.5,emit=7))
def grass(c='#8CBF6A'): return mesh([(-14,-7,0),(14,-7,0),(14,13,0),(-14,13,0)],[(0,1,2,3)],mat(c,.95,bump=.5,scale=30))
def hills(L):
    for y,c,am,sd in L:
        random.seed(sd); ph=[random.random()*6 for _ in range(5)]; top=[(-10+20*i/160,sum(am*(.6/(k+1))*(.5+.5*math.sin((-10+20*i/160)*(.35+.33*k)+ph[k])) for k in range(4))) for i in range(161)]; plate([[(-10,-3)]+top+[(10,-3)]],.3,mat(c,.95),(0,y,0),(pi/2,0,0),0)
def mountain(p,s,c,seed=1,peak=1.6):
    random.seed(seed); v=[];f=[];N=70; ph=[random.random()*6 for _ in range(9)]
    for j in range(N+1):
        for i in range(N+1):
            x=-2+4*i/N; y=-2+4*j/N; r=math.hypot(x,y)/2; h=max(0,1-r)**1.15*peak; n=sum((.16/(k+1))*abs(math.sin(x*(1.9+k*1.7)+ph[k])*math.cos(y*(1.6+k*1.5)+ph[k+4])) for k in range(4)); v.append((p[0]+x*s,p[1]+y*s,p[2]+(h*(.82+n)+.0)*s-.02))
    for j in range(N):
        for i in range(N): a=j*(N+1)+i; f.append((a,a+1,a+N+2,a+N+1))
    mesh(v,f,mat(c,.95,bump=.7,scale=5),False)

@reg('seven')
def _():
    sweep('#1C4C72'); world('#1D4A70',.45); im=tilepic(900,420,'#17507A','#1F6C92','#123F68','#2A7CA0',84,False); o=mesh([(-5.4,-2.5,0),(5.4,-2.5,0),(5.4,2.5,0),(-5.4,2.5,0)],[(0,1,2,3)],tex(im,1,1,.6)); setmesh_uv(o); o.location=(0,2.3,2.4); o.rotation_euler=(pi/2,0,0)
    for i in range(7): x=(i-3)*.7; z=1.62-.62*(1-((i-3)/3)**2)+(.0); lantern((x,0,z-.62),.56 if i!=3 else .66); curve([(x,0,z+.4),(x,0,4.6)],.01,GOLD())
    light('AREA',(-4,-4,5),150,2.5,'#CFE3FF'); cam((0,-8.2,1.7),(0,0,1.42),52)
@reg('bookOpen','folio')
def _():
    studio(C1); book((0,.1,0),1.9,1.35,.26,mat('#8C2F3A',.4,coat=.4),.12); 
    def page(m,z0,g):
        N=30;v=[];f=[]
        for i in range(2*N+1): t=(i-N)/N; x=t*1.05*g; z=z0+.16*math.sin(min(1,abs(t)*1.2)*pi)*(1-.35*abs(t)); v+=[(x,-.68*g,z),(x,.68*g,z)]
        for i in range(2*N): f.append((2*i,2*i+2,2*i+3,2*i+1))
        return mesh(v,f,m,True)
    im=Image.new('RGB',(600,400),'#FBF4E1'); d=ImageDraw.Draw(im); random.seed(3)
    for x0 in(0,300):
        d.rectangle([x0+22,22,x0+278,378],outline='#D9A441',width=4)
        for k in range(9): d.rounded_rectangle([x0+44+random.randint(0,40)*(k==8),52+k*34,x0+256,58+k*34],3,fill='#5A4A38')
    page(mat('#17788F',.4,coat=.4),.29,1.05).modifiers.new('t','SOLIDIFY').thickness=-.03
    for k in range(5): page(mat('#F3E8CC' if k%2 else '#FBF4E1',.9),.31+.014*k,1)
    o=page(tex(im,1,1,.85),.385,.99); setmesh_uv(o); curve([(0,-.66,.4),(.03,-.85,.3),(.05,-.95,.1),(.02,-1.2,.03)],.02,mat('#B3263A',.5)); cam((0,-6.2,4.0),(0,-.05,.25),62)
@reg('levels')
def _():
    studio(C7)
    for i,(w,c) in enumerate(((2.9,'#1B4F98'),(2.0,'#2388A3'),(1.15,'#E2AE45'))): box((0,.2,.2+.4*i),(w,1.5-.35*i,.4),mat(c,.35,coat=.5) if i<2 else GOLD(),.05); plate([star(.13,.7)],.03,GOLD() if i<2 else W_(),(0,.2-(1.5-.35*i)/2-.01,.2+.4*i),(pi/2,0,0),.005)
    lantern((0,.2,1.2),.62); std(1.05,7.4,2.7,56)
@reg('starBright')
def _():
    night('#0A1840','#2C5D94',130,3); hills([(8,'#2F5788',1.6,2),(4,'#17365E',.9,9)]); plate([star(.62,.24,4)],.06,mat('#FFE9B0',.4,emit=2.4),(0,3,3.0),(pi/2,0,0),.02); plate([star(.3,.3,4,0,0,pi/4)],.05,mat('#FFF6DC',.4,emit=3),(0,2.95,3.0),(pi/2,0,0),.01); light('POINT',(0,2.2,3),90,.5,'#FFE2A0'); cam((0,-6.5,1.75),(0,3,2.1),52)
@reg('lawh')
def _():
    studio(C5); P=[(-.62,-1)]+[(-.62,.62)]+[(-.36,.82),(-.2,.86),(-.14,1.12),(.14,1.12),(.2,.86),(.36,.82)]+[(.62,.62),(.62,-1)]; w=WOOD(); plate([P,circ(.05,0,.98)],.09,w,(0,.15,1.0),(pi/2-.18,0,.12),.02); random.seed(2)
    for k in range(6):
        for s in range(3): x=.42-.42*s; L=random.uniform(.12,.32); curve([(x,.03+.045*(3-k)*.0,0),(x-L*.5,.03,.025),(x-L,.03,0)],.013,mat('#F3E6C8',.7)).matrix_world=__import__('mathutils').Matrix.Translation((0,.15,1.0))@__import__('mathutils').Matrix.Rotation(.12,4,'Z')@__import__('mathutils').Matrix.Rotation(-.18,4,'X')@__import__('mathutils').Matrix.Translation((.05,-.085,.5-.24*k))
    ink((1.25,-.5,0),.8); std(1.0,7.2,2.3,58)
def ink(p,s,quill=True):
    lathe([(r*s,h*s) for r,h in smoothprof([(0,0),(.3,0),(.36,.08),(.36,.3),(.26,.42),(.14,.47),(.17,.54),(.1,.54),(.09,.46)])],mat('#17788F',.12,coat=1),p); tor((p[0],p[1],p[2]+.54*s),.15*s,.022*s,GOLD()); cyl((p[0],p[1],p[2]+.47*s),.1*s,.02*s,mat('#100C14',.1))
    if quill: curve([(p[0]-.02*s,p[1],p[2]+.4*s),(p[0]+.25*s,p[1],p[2]+1.0*s),(p[0]+.5*s,p[1]+.05,p[2]+1.55*s)],.035*s,mat('#A8763C',.5,bump=.2),taper=lambda t:.6+.5*t)
@reg('pen','inkpot')
def _(): studio(C2); cloth(2.3,1.6,PAPER(),(-.15,-.1,.04),(0,0,.1),.015,3); [curve([(-1.0+.0*k,.35-.26*k,.08),(-.5,.37-.26*k,.085),(-.1,.34-.26*k,.08),(.35-(k==3)*.5,.36-.26*k,.08)],.014,mat('#2B2420',.6)) for k in range(4)]; ink((.95,.45,.03),1.15); std(.5,6.8,3.2,62)
@reg('tablets')
def _():
    studio(C5); [ (plate([[(-.55,0),(.55,0)]+[(.55*math.cos(a),1.25+.35*math.sin(a)) for a in[pi*i/16 for i in range(17)]]],.2,STONE('#BFB19A'),(s*.63,.1+.1*(s>0),.02),(pi/2-.08,0,-s*.12),.03),[curve([(s*.63-.32,-.06+.0*k,1.25-.2*k),(s*.63,-.055,1.27-.2*k),(s*.63+.3,-.06,1.25-.2*k)],.016,mat('#6E6250',.9)) for k in range(5)]) for s in(-1,1)]
    random.seed(1); [ball((random.uniform(-1.9,1.9),random.uniform(-.9,-.4),.05),random.uniform(.05,.11),STONE('#A89A84'),(1.3,1,.8)) for _ in range(9)]; std(.85,7,2.4,60)
@reg('dome')
def _(): day('#5FAFDB','#F6EBD4','#FFE7C0',3.4); floor('#EADFC8'); domed((0,1.2,0),1.05,'#F4EBDA','#1B8A5A'); palm((-2.75,1.7,0),1.9,-.2,3,.8); palm((2.8,2.0,0),2.1,.2,4,.8); cam((0,-7.4,1.5),(0,1.2,1.5),50)
@reg('minaret')
def _():
    sky('#F3A77E','#FBE3C0'); world('#FFDDBE',.7); floor('#E3D2B4'); W=mat('#F6ECDB',.7); G=GOLD(); D=mat('#1C7F9C',.3,coat=.7); x=.9
    cyl((x,1,1.2),.32,2.4,W); [ (cyl((x,1,h),.46,.1,W),[cyl((x+.41*math.cos(a),1+.41*math.sin(a),h+.14),.02,.2,W) for a in[2*pi*i/14 for i in range(14)]],tor((x,1,h+.24),.41,.022,W)) for h in(2.4,3.3)]; cyl((x,1,2.9),.26,.9,W); cyl((x,1,3.6),.19,.5,W); lathe(smoothprof([(.24,3.85),(.27,3.96),(.18,4.2),(.05,4.36),(0,4.42)]),D,(x,1,0)); cyl((x,1,4.55),.015,.3,G); tor((x,1,4.75),.06,.015,G,(pi/2,0,0))
    for h in(.6,1.7,2.85): tor((x,1,h),.33 if h<2.4 else .27,.03,mat('#1C7F9C',.3)); plate([arch(.16,.36)],.05,mat('#24566E',.4),(x,1-(.33 if h<2.4 else .26),h+.12),(pi/2,0,0),.002)
    domed((-1.1,1.9,0),.8,'#F4E6CE','#1C7F9C',0); light('SUN',(6,-4,2.6),3.2,c='#FFC98E',to=(0,0,0)); cam((0,-9.6,1.9),(0,1,2.4),44)
@reg('books','bookStack','bookcase')
def _():
    studio(C6); cs=['#7A2E3A','#1C6E86','#B98330','#2E6B4A']; z=0
    for i,(w,d,h,r) in enumerate(((2.0,1.35,.32,.1),(1.8,1.25,.27,-.12),(1.65,1.2,.3,.16),(1.45,1.05,.22,-.06))): book((-.1,.1,z),w,d,h,mat(cs[i],.4,coat=.4),r); z+=h
    T=[(-.1+.3*math.cos(q),-.02+.2*math.sin(q),z+.045) for q in[2*pi*i/300 for i in range(300)]]; beads(T,.042,mat('#8C2F2B',.18,coat=1),.083,GOLD()); std(.62,7,2.7,64)
@reg('mishkat','lantern')
def _():
    sweep('#23466E'); world('#20406A',.4); F=tex(tilepic(620,560,'#1B6E8C','#3FA3BB','#174E86','#E8C67A',56),1,1,.3); o=mesh([(-2.2,-2,0),(2.2,-2,0),(2.2,2,0),(-2.2,2,0)],[(0,1,2,3)],F); setmesh_uv(o); o.location=(0,1.98,1.9); o.rotation_euler=(pi/2,0,0); plate([arch(2.0,2.9)],.02,mat('#12355E',.5),(0,1.94,.1),(pi/2,0,0),0); plate([arch(2.24,3.08),arch(2.0,2.9)],.16,GOLD(),(0,1.85,.1),(pi/2,0,0),.012)
    lantern((0,1.0,.75),.95); [curve([(0,1,2.65),(0,1,4.5)],.014,GOLD())]; light('AREA',(-3.6,-4.2,5.2),260,2.4,'#FFEAD0'); cam((0,-7.2,1.9),(0,1,1.65),52)
@reg('lanternFloor')
def _(): tazkiyah()
@reg('lampsRow','chandelier')
def _():
    sweep('#2A3F63'); world('#25406A',.4); tor((0,.3,2.35),1.25,.045,GOLD()); tor((0,.3,2.2),.8,.035,GOLD())
    for i in range(12): a=2*pi*i/12+.1; x,y=1.25*math.cos(a),.3+1.25*math.sin(a); lathe([(r*.5,h*.5) for r,h in smoothprof([(.05,-.62),(.2,-.55),(.27,-.3),(.2,-.1),(.3,.12)])],mat('#FFD890',.2,emit=1.5),(x,y,2.3)); curve([(x,y,2.35),(x*.3,.3+(y-.3)*.3,3.5),(0,.3,3.75)],.01,GOLD())
    for i in range(7): a=2*pi*i/7; lathe([(r*.42,h*.42) for r,h in smoothprof([(.05,-.62),(.2,-.55),(.27,-.3),(.2,-.1),(.3,.12)])],mat('#FFD890',.2,emit=1.5),(.8*math.cos(a),.3+.8*math.sin(a),2.15))
    ball((0,.3,3.75),.12,GOLD()); curve([(0,.3,3.7),(0,.3,6)],.03,GOLD()); light('POINT',(0,.2,2.0),110,.5,'#FFC978'); light('AREA',(-4,-5,3),160,2.5,'#CFE0FF',(0,0,2.4)); cam((0,-7.6,1.0),(0,.3,2.5),54)
@reg('garland')
def _():
    night('#142655','#6A5C9A',70,4); floor('#2F3C66'); domed((0,3.4,0),1.0,'#E9DFF0','#2388A3')
    for y,z,n in((.2,3.1,9),(1.4,3.5,9)):
        P=[(-3.6+7.2*i/60,y,z-.55*(1-((i%30-15)/15)**2)) for i in range(61)]; curve(P,.012,mat('#E8D5A8',.6)); 
        for i in range(3,60,6): x,_y,q=P[i]; ball((x,y,q-.12),.09,mat(['#FFC24D','#7FD3E6','#FF9E7A','#B7E08A'][i//6%4],.4,emit=3.2))
    for x in(-2.1,2.1): lantern((x,.6,0),.7)
    cam((0,-7.4,1.6),(0,1.2,1.75),50)
@reg('seedling')
def _():
    studio(C4); lathe(smoothprof([(0,.0),(1.0,.0),(.9,.12),(.6,.3),(.25,.4),(0,.42)]),mat('#6B4630',.95,bump=.8,scale=8)); curve([(0,0,.35),(.03,0,.8),(-.02,0,1.25)],.045,LEAF(2)); 
    for s,z,L in((-1,.95,.75),(1,1.12,.85),(-1,1.28,.5),(1,1.3,.45)): 
        v=[];f=[];N=14
        for i in range(N+1): t=i/N; w=.2*L*math.sin(pi*t**.8)**.9; X=s*L*t; Z=z+.35*L*math.sin(t*2.0)-.05; v+=[(X,-w,Z+w*.35),(X,0,Z),(X,w,Z+w*.35)]
        for i in range(N): b=3*i; f+=[(b,b+1,b+4,b+3),(b+1,b+2,b+5,b+4)]
        mesh(v,f,LEAF(2 if L<.6 else 0),True,sub=1).modifiers.new('t','SOLIDIFY').thickness=.015
    random.seed(3); [ball((random.uniform(-.9,.9),random.uniform(-.8,.2),.18),random.uniform(.02,.05),mat('#8A5F43',.95)) for _ in range(20)]; std(.8,6.4,2.0,60)
@reg('signpost')
def _():
    sky('#F0A070','#FBE6C2'); world('#FFDDBE',.7); H=dunes('#D9B07C',4,.4); w=WOOD(); z=H(0,.4); cyl((0,.4,z+1.05),.07,2.2,w); 
    for zz,s,c in((1.9,1,'#1C7690'),(1.45,-1,'#E2AE45'),(1.02,1,'#F3E6C8')): plate([[(-.18,-.16),(.95,-.16),(1.18,0),(.95,.16),(-.18,.16)]],.07,mat(c,.5),(0,.31,z+zz),(pi/2,0,0 if s>0 else pi),.012)
    light('SUN',(5,-4,4),3,c='#FFD6A0',to=(0,0,0)); cam((0,-6.6,1.7),(0,1,1.45),50)
@reg('sunset')
def _(): sky('#E9744A','#FFCF8A'); world('#FFC49A',.55); dunes('#B9764E',6,.5); ball((0,13,1.6),1.7,mat('#FFD68A',.5,emit=6)); light('SUN',(0,8,2.2),3,c='#FFB06A',to=(0,0,0)); light('SUN',(0,-5,5),.8,c='#FFD9C2',to=(0,0,0)); cam((0,-6.8,1.7),(0,2,1.4),50)
@reg('candle')
def _():
    sweep('#3D3560'); world('#352E57',.4); lathe(smoothprof([(0,0),(.55,0),(.6,.05),(.5,.12),(.2,.16),(.16,.24),(.24,.3),(.24,.36)]),GOLD()); tor((.62,0,.14),.13,.03,GOLD(),(pi/2,0,0)); lathe(smoothprof([(.2,.34),(.2,1.25),(.18,1.3),(0,1.27)]),mat('#FFF0CF',.5,sss=.3,emit=.06)); curve([(0,0,1.26),(.01,0,1.36)],.012,mat('#2B2420',.9))
    lathe(smoothprof([(0,0),(.075,.07),(.09,.15),(.045,.32),(0,.46)]),mat('#FF9416',.5,emit=4),(0,0,1.33)); lathe(smoothprof([(0,0),(.04,.04),(.045,.09),(0,.22)]),mat('#FFE27A',.5,emit=7),(0,-.07,1.37)); light('POINT',(0,-.15,1.62),60,.1,'#FFB45A'); light('AREA',(-3.6,-4.2,5.2),150,2.4,'#DCD2FF'); light('AREA',(3,3,3),130,2,'#FFB98A'); std(.85,6.4,2.2,58)
@reg('oillamp')
def _(): doubts()
@reg('bridge')
def _():
    sky('#E9906A','#FBDDB4'); world('#FFD9BE',.6); mesh([(-14,-7,0),(14,-7,0),(14,13,0),(-14,13,0)],[(0,1,2,3)],mat('#3E7FA0',.12,.1,bump=.15,scale=6)); B=STONE('#D9C3A0'); hills([(9,'#A86F63',1.7,3)])
    top=[(-4+8*i/40,1.05+.75*math.cos((-4+8*i/40)*pi/8)) for i in range(41)]; L=[(-4,-.2)]+top+[(4,-.2)]; plate([L]+[[(q[0]*k+x,q[1]-.1) for q in arch(1.5*k,1.05*h)] for x,k,h in((-2.1,.85,1.1),(0,1,1.42),(2.1,.85,1.1))],1.0,B,(0,1.5,0),(pi/2,0,0),.02); [curve([(x,1.0+dy,z+.18) for x,z in top],.05,B) for dy in(0,1.0)]; light('SUN',(5,-4,3.4),3,c='#FFCF9A',to=(0,0,0)); cam((0,-7.4,2.0),(0,1.5,1.1),48)
@reg('paradise','river')
def _():
    day('#58B2DE','#F5F3DE','#FFF2D6',3.2); grass('#83BF67'); v=[];f=[];N=60
    for i in range(N+1): y=-4+12*i/N; x=.9*math.sin(y*.62)*(.4+.6*(y+4)/12); w=.95-.055*(y+4); v+=[(x-w,y,.02),(x+w,y,.02)]
    for i in range(N): f.append((2*i,2*i+1,2*i+3,2*i+2))
    mesh(v,f,mat('#4FB4D8',.06,.05,bump=.12,scale=5),True); [tree((x,y,0),s,i,seed=i+2) for i,(x,y,s) in enumerate(((-2.4,1.0,1.1),(2.5,1.3,1.15),(-3.2,3.2,1.2),(3.4,3.6,1.2),(-1.7,4.6,1.0)))]; palm((1.75,4.4,0),2.0,.2,2,.8); hills([(10,'#8FC3B0',1.5,4)])
    random.seed(5)
    for i in range(70): x=random.uniform(-3.6,3.6); y=random.uniform(-2.2,3); 
    for i in range(80):
        x=random.uniform(-3.4,3.4); y=random.uniform(-2.4,2.6); c=.9*math.sin(y*.62)*(.4+.6*(y+4)/12)
        if abs(x-c)>1.15-.055*(y+4): ball((x,y,.09),.05,mat(['#F6D256','#F08BA5','#FFFFFF','#E2557A'][i%4],.5),(1,1,.7))
    cam((0,-6.8,2.0),(0,2,1.0),50)
@reg('rows','rug','rugHang','rugOutdoor','rugPile')
def _():
    studio(C1); im=0
    for j in range(2):
        for i in range(3): rug2(((i-1)*1.5,-.75+j*2.25,0),0,1.32,2.1,(('#0F4F6B','#1F7F95','#0B3A5A'),('#6B2233','#9C3B47','#4E1725'),('#1E5A3C','#3C8F4F','#12402A'))[(i+j)%3])
    cam((0,-6.4,5.0),(0,.25,0),60)
@reg('scroll')
def _():
    studio(C5); N=60;v=[];f=[]
    for i in range(N+1): x=-1.1+2.2*i/N; z=.12+.05*math.cos(x*2.4); v+=[(x,-.75,z),(x,.75,z)]
    for i in range(N): f.append((2*i,2*i+2,2*i+3,2*i+1))
    mesh(v,f,PAPER(),True).modifiers.new('t','SOLIDIFY').thickness=.015
    for s in(-1,1): cyl((s*1.18,0,.19),.17,1.56,PAPER(),(pi/2,0,0),bev=.01); [cyl((s*1.18,k*.86,.19),.06,.2,GOLD(),(pi/2,0,0)) for k in(-1,1)]; [ball((s*1.18,k*1.0,.19),.09,GOLD()) for k in(-1,1)]
    random.seed(4)
    for k in range(6):
        x=.86
        while x>-.75: L=random.uniform(.12,.4); L=min(L,x+.86); curve([(x,.52-.2*k,.2+.05*math.cos(x*2.4)-.055),(x-L/2,.53-.2*k,.205+.05*math.cos((x-L/2)*2.4)-.055),(x-L,.52-.2*k,.2+.05*math.cos((x-L)*2.4)-.055)],.014,mat('#3B2B20',.7)); x-=L+.09
    cam((0,-6.2,4.0),(0,-.05,.12),62)
@reg('scrollsTied','letter')
def _(): studio(C2); scrollm((-.0,.35,0),2.0,.2,.08); scrollm((.05,-.12,0),2.0,.2,-.05,'#17788F'); scrollm((.02,.12,.33),1.9,.2,.02,'#C98F3C'); std(.38,6.2,2.4,64)
@reg('ewer','jug','bucket')
def _():
    studio(C7); G=GOLD(); p=(-.2,.3,0); lathe(smoothprof([(0,0),(.32,0),(.34,.05),(.16,.16),(.3,.34),(.5,.62),(.46,.95),(.22,1.25),(.15,1.55),(.2,1.78),(.24,1.82),(.2,1.8)]),G,p); curve([(p[0]-.42,p[1],.7),(p[0]-.8,p[1],.95),(p[0]-.8,p[1],1.35),(p[0]-1.0,p[1],1.62)],.06,G,taper=lambda t:1.5-.8*t); curve([(p[0]+.2,p[1],1.68),(p[0]+.65,p[1],1.75),(p[0]+.75,p[1],1.2),(p[0]+.45,p[1],.72)],.045,G)
    lathe(smoothprof([(0,.05),(.5,.05),(.62,.12),(.78,.32),(.86,.36),(.82,.37),(.72,.3),(0,.14)]),G,(.55,-.75,0)); cyl((.55,-.75,.27),.68,.02,mat('#7CC8DC',.05,trans=.4)); tor((p[0],p[1],1.25),.225,.02,G); std(.82,7,2.7,60)
@reg('well')
def _():
    day('#6DB8DE','#F6E6C6'); H=dunes('#E0B67E',5,.28); z=H(0,.6); B=STONE('#CDB794')
    for r in range(4):
        for i in range(14): a=2*pi*(i+.5*(r%2))/14; box((.85*math.cos(a),.6+.85*math.sin(a),z+.1+.2*r),(.22,.36,.18),B,.04,(0,0,a))
    cyl((0,.6,z+.5),.74,.05,mat('#2F7391',.08)); w=WOOD(); [cyl((s*.9,.6,z+1.1),.06,2.0,w) for s in(-1,1)]; cyl((0,.6,z+1.95),.07,2.0,w,(0,pi/2,0)); curve([(0,.52,z+1.95),(0,.5,z+1.4),(0,.45,z+1.18)],.02,mat('#D9C08A',.9)); lathe(smoothprof([(0,.0),(.16,.0),(.21,.3),(.22,.32)]),mat('#8A5A33',.7),(0,.45,z+.82)); tor((0,.45,z+1.12),.2,.014,BRASS()); palm((2.1,1.8,H(2.1,1.8)),2.1,.25,3,.9); cam((0,-6.4,2.2),(0,.6,1.0),50)
@reg('wuduArea','drops')
def _():
    world('#D6EEF2',.7); mesh([(-9,-6,0),(9,-6,0),(9,3,0),(-9,3,0)],[(0,1,2,3)],mat('#CFE0E0',.25)); F=tex(tilepic(1200,560,'#D9EEF0','#7CC8D6','#2C7FA3','#EFD48E',60,False),1,1,.2); o=mesh([(-4.6,-2.15,0),(4.6,-2.15,0),(4.6,2.15,0),(-4.6,2.15,0)],[(0,1,2,3)],F); setmesh_uv(o); o.location=(0,1.5,2.1); o.rotation_euler=(pi/2,0,0); box((0,1.0,.45),(7,.9,.12),W_(),.04); box((0,.6,.52),(7,.1,.18),W_(),.04); cyl((0,1.0,.52),.0001,.001,W_())
    for x in(-1.8,0,1.8): curve([(x,1.45,1.6),(x,1.15,1.68),(x,.95,1.62),(x,.92,1.42)],.075,GOLD()); ball((x,1.36,1.74),.1,GOLD()); curve([(x,.92,1.4),(x,.92,1.0),(x,.92,.55)],.03,mat('#BFE8F2',.02,trans=.9)); cyl((x,.05,.32),.32,.1,WOOD()); [cyl((x+.2*math.cos(a),.05+.2*math.sin(a),.14),.035,.3,WOOD()) for a in(.7,2.3,3.9,5.5)]
    light('AREA',(-3.6,-4.2,5.2),420,2.4,'#FFF1DC',(0,1,1)); light('AREA',(4,-3,3),120,3,'#CFE3FF'); cam((0,-6.8,2.3),(0,1,1.15),50)
@reg('miswak')
def _():
    studio(C4); 
    for i,(x,y,r) in enumerate(((0,.35,.25),(.05,-.05,.05),(-.05,-.5,-.12))):
        c,s=math.cos(r),math.sin(r); curve([(x-1.25*c,y-1.25*s,.09),(x,y,.1),(x+1.15*c,y+1.15*s,.09)],.085,mat('#9A6B3C',.8,bump=.5,scale=14)); random.seed(i); [curve([(x+1.12*c,y+1.12*s,.09),(x+1.28*c+random.uniform(-.02,.04),y+1.28*s+random.uniform(-.09,.09),.09+random.uniform(-.06,.07)),(x+1.42*c+random.uniform(-.05,.05),y+1.42*s+random.uniform(-.13,.13),.09+random.uniform(-.08,.09))],.011,mat('#F0DDB0',.9)) for _ in range(34)]
    [ball((.95+dx,.75+dy,.02),.1,LEAF(i),(1.8,.8,.12)) for i,(dx,dy) in enumerate(((0,0),(.25,.12),(.1,-.2)))]; std(.12,5.6,3.4,64)
@reg('towel','ihram','clothesline','curtain')
def _():
    studio(C3); W=mat('#FBF8F0',.95,bump=.35,scale=70)
    for i in range(5): box((0,.1,.13+.2*i),(1.9-.03*i,1.25-.02*i,.19),W if i%5!=2 else mat('#E9F1F0',.95,bump=.35,scale=70),.085)
    box((0,-.49,.55),(1.86,.03,.9),W,.012) if 0 else None; plate([star(.17,.7)],.03,GOLD(),(0,.1,1.05),(0,0,0),.004); tasbih(1.55,-.55,.38,'#C98F3C',.045,.045); std(.52,6.4,2.6,60)
@reg('stone','pebbles','blackstone')
def _():
    studio(C5); random.seed(8); S=[(0,.2,.62,'#B7A892'),(-.95,-.1,.4,'#9C8D78'),(.95,-.05,.45,'#CDBFA8')]
    for x,y,r,c in S: ball((x,y,r*.55),r,STONE(c),(1.3,1,.72)).rotation_euler=(0,0,random.random())
    for i in range(26): r=random.uniform(.05,.13); a=random.uniform(0,6.3); ball((random.uniform(-1.8,1.8),random.uniform(-1.3,-.35),r*.6),r,STONE(['#B7A892','#8F8270','#D8CCB6','#7D7468'][i%4]),(1.3,1,.75)).rotation_euler=(0,0,a)
    std(.32,6.2,2.7,62)
@reg('khuff','shoes')
def _():
    studio(C2); L=mat('#7A4A2A',.42,coat=.35,bump=.1,scale=40)
    for s in(-1,1):
        x=s*.48; o=[lathe(smoothprof([(0,.25),(.22,.26),(.25,.6),(.27,1.0),(.31,1.3),(.24,1.31),(0,1.28)]),L,(x,.35,0)),ball((x,.33,.26),.27,L,(1,1.05,1)),ball((x,.1,.2),.27,L,(.95,1.3,.75)),ball((x,-.12,.17),.26,L,(.95,1.5,.68)),ball((x,-.35,.15),.24,L,(.98,1.35,.62))]
        bpy.ops.object.select_all(action='DESELECT'); [q.select_set(True) for q in o]; bpy.context.view_layer.objects.active=o[0]; [setattr(q,'data',q.data.copy()) for q in o[1:]]; bpy.ops.object.join(); q=o[0]; m=q.modifiers.new('r','REMESH'); m.mode='VOXEL'; m.voxel_size=.022; m.use_smooth_shade=True; m=q.modifiers.new('s','SMOOTH'); m.iterations=14; m.factor=.6
        tor((x,.35,1.3),.3,.03,GOLD() if 0 else mat('#C98F3C',.5)); box((x,-.05,.03),(.5,1.25,.06),mat('#4A2C18',.6),.03); curve([(x,.09,.95),(x,.08,.6),(x,-.06,.38),(x,-.3,.31)],.012,mat('#E2B65A',.6))
    std(.62,6.4,2.4,60)
@reg('calendar')
def _():
    studio(C6); plate([[(-.95,-.75),(.95,-.75),(.95,.75),(-.95,.75)]],.12,mat('#FBF6EA',.7),(0,.1,.86),(pi/2-.16,0,0),.03); plate([[(-.95,.4),(.95,.4),(.95,.78),(-.95,.78)]],.15,mat('#17788F',.4,coat=.4),(0,.095,.86),(pi/2-.16,0,0),.03)
    R=__import__('mathutils').Matrix.Translation((0,.1,.86))@__import__('mathutils').Matrix.Rotation(pi/2-.16,4,'X')
    for r in range(4):
        for c in range(7): o=box((0,0,0),(.16,.13,.03),mat('#F0C24D' if (r,c)==(1,4) else '#D9E4EA',.6),.02); o.matrix_world=R@__import__('mathutils').Matrix.Translation((-.72+.24*c,.22-.24*r,.09))
    for x in(-.55,0,.55): o=tor((0,0,0),.1,.022,GOLD(),(0,pi/2,0)); o.location=(x,-.02,1.6)
    std(.85,6.6,2.0,60)
@reg('medicine')
def _():
    studio(C1); B=mat('#A8571C',.05,trans=.75); lathe(smoothprof([(0,0),(.42,0),(.46,.05),(.46,.85),(.4,1.0),(.2,1.12),(.19,1.25)]),B,(-.45,.2,0)); cyl((-.45,.2,1.34),.25,.24,W_()); box((-.45,-.255,.5),(.6,.02,.5),mat('#FBF6EA',.8),.005); box((-.45,-.27,.5),(.26,.02,.07),mat('#2E8B57',.6),.004); box((-.45,-.27,.5),(.07,.02,.26),mat('#2E8B57',.6),.004)
    lathe(smoothprof([(0,0),(.5,0),(.55,.06),(.62,.4),(.66,.44),(.6,.43),(.5,.12),(0,.1)]),mat('#F1E3C6',.4,coat=.5),(.85,-.05,0)); curve([(.9,0,.2),(1.2,.1,.65),(1.42,.16,.95)],.07,mat('#F1E3C6',.4,coat=.5)); [ball((.2+dx,-.75+dy,.05),.09,mat(c,.4,coat=.6),(1.5,1,.7)) for dx,dy,c in((0,0,'#E2557A'),(.3,.1,'#FFFFFF'),(-.3,.05,'#F0C24D'))]; std(.62,6.6,2.4,60)
def clockface(p,R,rot=(pi/2,0,0)):
    M_=__import__('mathutils').Matrix; X=M_.Translation(p)@__import__('mathutils').Euler(rot).to_matrix().to_4x4()
    def put(o,x=0,y=0,z=0,r=0): S=M_.Diagonal((*o.scale,1)); o.matrix_world=X@M_.Translation((x,y,z))@M_.Rotation(r,4,'Z')@S; return o
    put(lathe(smoothprof([(0,-.1),(R*1.05,-.1),(R*1.12,0),(R*1.08,.1),(R*.98,.09),(R*.96,.03)]),GOLD())); put(plate([circ(R*.97)],.02,mat('#FBF6EA',.5),bev=0),0,0,.03)
    for i in range(12): a=pi*i/6; put(box((0,0,0),(.035*R*(1.6 if i%3==0 else 1),.13*R,.02),mat('#174E86',.4),.004),R*.8*math.sin(a),R*.8*math.cos(a),.05,-a)
    for a,L,w in((-1.0,.5,.06),(1.05,.7,.045)): put(box((0,0,0),(w*R,L*R,.02),mat('#174E86',.4),.006),L*R*.45*math.sin(a),L*R*.45*math.cos(a),.07,-a)
    put(ball((0,0,0),.06*R,GOLD()),0,0,.08); return X
@reg('timetable','pocketwatch')
def _(): studio(C3); clockface((0,.1,1.0),.86,(pi/2-.12,0,0)); cyl((0,.1,1.98),.09,.16,GOLD()); tor((0,.1,2.16),.13,.028,GOLD(),(pi/2,0,0)); [ball((s*.55,.1,.1),.11,GOLD()) for s in(-1,1)]; std(1.05,7,2.0,58)
@reg('compass')
def _():
    studio(C7); X=(0,0,.2); lathe(smoothprof([(0,0),(1.05,0),(1.15,.08),(1.12,.26),(1.0,.28),(.98,.2)]),GOLD()); cyl((0,0,.17),.98,.04,mat('#FBF6EA',.5)); plate([star(.8,.32,8)],.012,mat('#7CC8D6',.4),(0,0,.2),bev=.0); plate([star(.45,.4,8)],.012,GOLD(),(0,0,.212),bev=0)
    for a in range(24): q=2*pi*a/24; box((.88*math.cos(q),.88*math.sin(q),.2),(.1 if a%2==0 else .06,.018,.01),mat('#174E86',.4),.002,(0,0,q))
    a=.95; c,s=math.cos(a),math.sin(a); f=lambda P:[(x*c-y*s,x*s+y*c) for x,y in P]; plate([f([(0,-.1),(.78,0),(0,.1)])],.04,mat('#C9302F',.35,coat=.6),(0,0,.27),bev=.006); plate([f([(0,-.1),(-.78,0),(0,.1)])],.04,mat('#174E86',.35,coat=.6),(0,0,.27),bev=.006); cyl((0,0,.3),.08,.1,GOLD()); cam((0,-5.8,4.4),(0,0,.1),62)
@reg('kufi')
def _():
    studio(C2); lathe(smoothprof([(.78,0),(.8,.1),(.8,.5),(.74,.66),(.45,.74),(0,.76)]),mat('#FBF8F0',.9,bump=.2,scale=60)); G=mat('#D9A441',.5,.6); [tor((0,0,z),.805,.02,G) for z in(.12,.46)]; [plate([star(.12,.68)],.02,mat('#17788F',.5) if i%2 else G,(.81*math.cos(a),.81*math.sin(a),.29),(pi/2,0,a+pi/2),.004) for i,a in enumerate([2*pi*i/16 for i in range(16)])]; plate([star(.36,.7),star(.27,.7)],.02,G,(0,0,.765),bev=.004); std(.36,6,2.7,64)
@reg('rahl')
def _(): tilawah()
@reg('mushafOpen')
def _(): tilawah(); [setattr(o.data.materials[0].node_tree.nodes.get('Principled BSDF').inputs['Base Color'],'default_value',hexc(C2)) for o in bpy.data.objects if o.type=='MESH' and len(o.data.vertices)==38 and o.data.materials]
@reg('mihrab')
def _(): fiqh()
@reg('cushion','bed')
def _():
    studio(C6)
    for i,(c,z,s,r) in enumerate((('#17788F',.26,1.0,0),('#E2AE45',.68,.86,.25))):
        bpy.ops.mesh.primitive_cube_add(size=1,location=(0,.1,z),rotation=(0,0,r)); o=bpy.context.object; o.scale=(2.1*s,1.5*s,.62*s); bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); fin(o,mat(c,.9,bump=.2,scale=80),sub=4); None
    plate([star(.3,.7),star(.22,.7)],.02,mat('#FFF3D6',.7),(0,.1,.955),bev=.004); std(.5,6.2,2.6,62)
@reg('phone')
def _():
    studio(C3); M_=__import__('mathutils').Matrix; X=M_.Translation((0,.1,1.0))@M_.Rotation(.18,4,'Z')@M_.Rotation(-.2,4,'X')
    def put(o,x,y,z): o.matrix_world=X@M_.Translation((x,y,z)); return o
    put(box((0,0,0),(1.0,.1,1.95),mat('#1D2733',.25,.4),.06),0,0,0); put(box((0,0,0),(.9,.02,1.8),mat('#12406B',.12,coat=1),.02),0,-.05,0); c=put(plate([circ(.24),circ(.2)],.02,mat('#FFFFFF',.4,emit=.6),bev=0),0,0,0); c.matrix_world=X@M_.Translation((0,-.07,.25))@M_.Rotation(pi/2,4,'X')
    b=box((0,0,0),(.42,.02,.05),mat('#FFFFFF',.4,emit=.6),.004); b.matrix_world=X@M_.Translation((0,-.075,.25))@M_.Rotation(.78,4,'Y')
    [put(box((0,0,0),(w,.02,.06),mat('#7CC8D6',.4,emit=.3),.01),0,-.07,z) for w,z in((.5,-.25),(.34,-.4))]; rug2((0,.2,-.02),0,3.2,2.2); std(.95,6.8,2.3,60)
@reg('milestone')
def _(): day('#6DB8DE','#F8E8C8'); H=dunes('#E0B67E',9,.4); z=H(0,.3); plate([[(-.42,-.1),(.42,-.1)]+[(.42*math.cos(a),.95+.42*math.sin(a)) for a in[pi*i/20 for i in range(21)]]],.36,STONE('#D9CDB8'),(0,.3,z),(pi/2,0,.12),.04); plate([star(.2,.7),star(.14,.7)],.03,mat('#1C7690',.5),(-.02,.09,z+.95),(pi/2,0,.12),.004); [box((0,.1,z+.55-.14*k),(.5-.12*k,.03,.05),mat('#7D6F5C',.9),.005,(0,0,.12)) for k in range(3)]; palm((-2.0,2.2,H(-2.0,2.2)),2.2,-.25,3,.95); cam((0,-5.9,1.7),(0,1,1.0),50)
@reg('minbar')
def _():
    world('#E6EEF0',.6); mesh([(-9,-6,0),(9,-6,0),(9,3,0),(-9,3,0)],[(0,1,2,3)],mat('#8E2F3A',.95,bump=.3,scale=50)); box((0,2.6,2.5),(12,.2,5),mat('#EFE6D4',.85)); w=WOOD(); G=GOLD(); n=7
    for i in range(n): box((-1.2+.3*i,1.2,.1+.2*i),(.3,.95,.2),w,.01); box((-1.2+.3*i,1.2,.0+.1*i),(.3,.9,.2*i+.01),w,.0)
    box((1.15,1.2,.8),(.8,1.0,1.6),w,.02); plate([[(-1.36,0),(.75,0),(.75,1.4)]],.06,mat('#9A6236',.45,coat=.3),(0,.7,0),(pi/2,0,0),.01); [plate([star(r,.7),star(r*.72,.7)],.03,G,(x,.65,z),(pi/2,0,0),.004) for x,z,r in((.42,.38,.27),(-.15,.24,.16),(1.15,.75,.27),(.48,.92,.12))]
    [cyl((x,y,2.35),.05,1.5,w) for x in(.8,1.5) for y in(.75,1.65)]; box((1.15,1.2,3.1),(1.0,1.15,.12),w,.02); lathe(smoothprof([(.5,3.16),(.42,3.4),(.2,3.7),(.05,3.95),(0,4.0)]),mat('#1C7F9C',.3,coat=.7),(1.15,1.2,0),n=8); ball((1.15,1.2,4.05),.07,G); curve([(-1.35,.7,.85),(.78,.7,2.28)],.035,G); [cyl((-1.35+.36*i,.7,.1+.24*i+.38),.022,.76,G) for i in range(6)]
    light('AREA',(-3.6,-4.2,5.2),560,2.4,'#FFF1DC',(0,1,1.4)); cam((0,-8.4,2.5),(.1,1.2,1.85),48)
@reg('graves','bier')
def _():
    sky('#C98A8A','#F3D9BE'); world('#F3D9C8',.6); grass('#9FAF72'); hills([(9,'#8A7F92',1.6,2)]); random.seed(2)
    for x,y in((-1.7,.2),(0,.6),(1.75,.1),(-1.0,2.2),(1.0,2.4)): ball((x,y,.05),.55,mat('#A88A62',.95,bump=.5,scale=10),(.75,1.35,.42)); [plate([[(-.17,0),(.17,0)]+[(.17*math.cos(a),.38+.17*math.sin(a)) for a in[pi*i/12 for i in range(13)]]],.1,STONE('#D9D2C2'),(x,y+k*.78,.0),(pi/2,0,0),.02) for k in(1,)]
    tree((-3.0,3.4,0),1.2,1,seed=4); tree((3.1,3.2,0),1.1,1,seed=6); light('SUN',(5,-4,3.6),2.6,c='#FFD2A6',to=(0,0,0)); cam((0,-6.6,2.2),(0,1.2,.75),50)
@reg('sweets','dates','sufrah')
def _():
    studio(C2); rug2((0,0,.0),pi/2,2.6,4.2); random.seed(3); lathe(smoothprof([(0,.03),(.5,.03),(.7,.14),(.98,.34),(1.06,.38),(1.0,.4),(.6,.18),(0,.12)]),mat('#17788F',.15,coat=1),(-.1,.15,0)); tor((-.1,.15,.385),1.03,.02,GOLD())
    for i in range(46): a=random.random()*6.3; r=.72*random.random()**.6; o=ball((-.1+r*math.cos(a),.15+r*math.sin(a),.26+.38*(1-r/.72)+random.random()*.05),.12,mat(['#5A2A12','#6B3416','#85431C'][i%3],.25,coat=.7),(1.6,1,1)); o.rotation_euler=(random.uniform(-.3,.3),random.uniform(-.4,.4),a)
    lathe(smoothprof([(0,0),(.2,0),(.25,.1),(.27,.55),(.25,.56),(.23,.12),(0,.08)]),mat('#F4FBFF',.03,trans=.95),(1.45,-.35,0)); lathe(smoothprof([(0,.1),(.225,.11),(.24,.42),(0,.425)]),mat('#FBFBF6',.4),(1.45,-.35,0)); std(.38,6.4,3.0,62)
@reg('wheat')
def _():
    day('#6DB8DE','#FBEFC8','#FFE7B0',3.2); grass('#C9A24F'); random.seed(1)
    for i in range(150):
        y=random.uniform(-1.6,4); x=random.uniform(-4.4,4.4); h=random.uniform(.9,1.4); l=random.uniform(-.2,.28); m=mat(['#D9A441','#E6BB5A','#C98F2F'][i%3],.7); curve([(x,y,0),(x+l*.3,y,h*.6),(x+l,y,h)],.014,m)
        for k in range(6): [ball((x+l*(1+.05*k)+s*.03,y,h+.06*k),.035,m,(.75,.75,1.3)) for s in(-1,1)]
    cam((0,-5.8,1.5),(0,1,1.0),50)
@reg('sheep')
def _():
    day('#6DB8DE','#EAF4E2'); grass('#86BF66'); hills([(10,'#8FC38F',1.6,3)]); tree((-2.9,3.4,0),1.25,0,seed=2)
    def sh(x,y,s,d):
        random.seed(int(x*9)); W=mat('#F6F1E6',.95,bump=.6,scale=14); D=mat('#4A3D35',.7)
        for i in range(34): a=random.random()*6.3; b=random.random()*3.14; ball((x+s*.62*math.cos(a)*math.sin(b),y+s*.36*math.sin(a)*math.sin(b),s*(.82+.36*math.cos(b))),s*.24,W)
        ball((x+d*.78*s,y-.08*s,1.0*s),.21*s,D,(1.2,.85,1)); ball((x+d*.66*s,y-.05*s,1.2*s),.17*s,W); [ball((x+d*.62*s,y+k*.23*s,1.04*s),.09*s,D,(.5,1.3,.8)) for k in(-1,1)]; [ball((x+d*.9*s,y-.24*s,1.06*s),.03*s,mat('#FFFFFF',.3)),ball((x+d*.915*s,y-.262*s,1.06*s),.018*s,mat('#111111',.2))]
        [cyl((x+k*.33*s,y+j*.18*s,.25*s),.055*s,.5*s,D) for k in(-1,1) for j in(-1,1)]
    sh(-.55,.2,1.0,1); sh(1.35,1.3,.8,-1); cam((0,-6.2,1.7),(0,1,.95),50)
@reg('crescentBig')
def _(): aqeedah()
@reg('galaxy')
def _():
    sky('#070F2B','#1D2F66'); world('#101E48',.4); random.seed(9)
    for i in range(1700):
        t=random.random()**.75; a=t*9.5+(pi if i%2 else 0); r=.12+2.6*t; x=r*math.cos(a)+random.gauss(0,.13+.12*t); y=r*math.sin(a)+random.gauss(0,.13+.12*t); X=x; Z=3.0+y*.42+x*.18; ball2(X,6,Z,random.uniform(.007,.018)*(1.5-t*.7),['#FFE9C0','#CFE0FF','#C7A6FF','#FFFFFF','#8FD3F0'][i%5],6)
    for i in range(150): ball2(random.uniform(-7,7),9,random.uniform(.5,6),random.uniform(.008,.02),'#FFFFFF',5)
    ball((0,6,3.0),.2,mat('#FFEBC4',.5,emit=9),(1.6,1,.9)); hills([(4.5,'#132550',1.2,2),(2,'#0B1736',.8,9)]); cam((0,-6.5,1.75),(0,3,2.2),50)
def ball2(x,y,z,r,c,e):
    m=mat(c,.5,emit=e); d=bpy.data.meshes.get('ico'+c)
    if not d:
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=1); o=bpy.context.object; d=o.data; d.name='ico'+c; d.materials.append(m); o.location=(0,0,-90)
    o=bpy.data.objects.new('s',d); o.location=(x,y,z); o.scale=(r,)*3; bpy.context.collection.objects.link(o)
@reg('camel','oasis')
def _():
    day('#62B0DA','#FBE6BE','#FFE3B4',3.4); H=dunes('#E3B173',7,.42); cyl((.1,.7,.02+H(.1,.7)*.3),1.35,.12,mat('#3F9DBD',.05,.05,bump=.08,scale=6)).scale=(1.3,.75,1); random.seed(3); [palm((x,y,H(x,y)),h,l,i+1,s) for i,(x,y,h,l,s) in enumerate(((-1.8,1.4,2.3,-.3,.95),(-1.25,2.1,1.9,.25,.85),(1.95,1.6,2.4,.3,1),(2.5,2.4,1.9,-.2,.85)))]
    for i in range(16): a=2*pi*i/16; x=.1+1.75*math.cos(a); y=.7+1.0*math.sin(a); [curve([(x,y,.1),(x+.08*k,y,.3),(x+.2*k,y,.42)],.02,LEAF(k+1),taper=lambda t:1.2-t) for k in(-1,0,1)]
    cam((0,-6.6,2.2),(0,1.2,1.05),50)
@reg('pouch','banknotes')
def _():
    studio(C5); lathe(smoothprof([(0,0),(.55,.02),(.78,.25),(.8,.55),(.55,.9),(.24,1.08),(.2,1.14),(.34,1.34),(.42,1.42),(.34,1.38)]),mat('#8A5A33',.75,bump=.3,scale=18),(-.45,.25,0),mod=lambda a:1+.03*math.sin(a*11)); tor((-.45,.25,1.11),.225,.04,mat('#E2AE45',.5)); random.seed(6)
    for i in range(6): cyl((.75,.1,.04+.075*i),.27,.07,GOLD() if i%2==0 else mat('#F0C65A',.22,1))
    for i,(x,y) in enumerate(((.25,-.65),(.8,-.6),(-.35,-.75),(1.35,-.15),(1.2,-.75))): cyl((x,y,.04),.27,.07,GOLD() if i%2 else mat('#D9DDE2',.22,1)); plate([star(.15,.7)],.02,GOLD() if i%2 else mat('#BFC5CC',.3,1),(x,y,.08),bev=.004)
    std(.55,6.4,2.6,60)
@reg('scale','scaleHang','steelyard')
def _(): halal()
@reg('charitybox')
def _():
    studio(C4); box((0,.15,.65),(1.7,1.15,1.3),mat('#1C7690',.4,coat=.5),.05); box((0,.15,1.34),(1.82,1.27,.12),GOLD(),.04); box((0,.1,1.41),(.62,.09,.03),mat('#1D2733',.5),.01); plate([star(.36,.72),star(.27,.72)],.04,GOLD(),(0,-.44,.66),(pi/2,0,0),.006); plate([star(.17,.6)],.04,GOLD(),(0,-.44,.66),(pi/2,0,0),.006); cyl((0,.1,1.68),.24,.05,mat('#F0C65A',.22,1),(pi/2,0,.25)); [cyl((x,y,.04),.22,.06,GOLD()) for x,y in((1.25,-.55),(1.05,-.85),(-1.3,-.5))]; std(.85,6.9,2.5,58)
@reg('kaaba','kaabaArches')
def _(): day('#69B4DC','#F3EFE2'); floor('#EFECE4'); kaaba((0,1.2,0),1.25); arcade(5.2,13,1.1,1.7); [domed((x,7.4,1.6),.55,'#EFE4CE','#D9CDB8',0) for x in(-3.2,3.2)]; [tor((0,1.2,.006),r,.012,mat('#C9BFA9',.4)) for r in(1.7,2.3,3.0)]; cam((-1.6,-6.8,2.5),(0,1.4,1.0),50)
@reg('kaabaNight')
def _(): night('#0B1B45','#345E95',60); floor('#8E97AE'); kaaba((0,1.2,0),1.25); arcade(5.2,13,1.1,1.7,'#D9C39C'); [light('POINT',(x,4.4,1.1),28,.2,'#FFC070') for x in(-4.4,-2.2,0,2.2,4.4)]; light('AREA',(-3,-3,5),230,2,'#FFF0D4',(0,1.2,.8)); [tor((0,1.2,.006),r,.012,mat('#6F7890',.4)) for r in(1.7,2.3,3.0)]; cam((-1.6,-6.8,2.5),(0,1.4,1.0),50)
@reg('attar')
def _():
    studio(C6); lathe(smoothprof([(0,0),(.5,0),(.62,.1),(.66,.45),(.45,.85),(.17,1.0),(.15,1.2),(.22,1.24)]),mat('#F2D9FF',.03,trans=.9),(0,.1,0),n=8); lathe(smoothprof([(0,.06),(.46,.07),(.57,.14),(.6,.42),(.52,.56),(0,.56)]),mat('#E8A33C',.05,trans=.7),(0,.1,0),n=8); tor((0,.1,1.22),.2,.03,GOLD()); lathe(smoothprof([(0,1.2),(.12,1.22),(.13,1.32),(.24,1.5),(.18,1.72),(.05,1.86),(0,1.9)]),GOLD(),(0,.1,0)); tasbih(1.35,-.45,.36,'#8C2F2B',.045,.045); random.seed(2); [ball((-1.3+.3*math.cos(a)*r,-.4+.25*math.sin(a)*r,.12+.1*(1-r)),.16,mat(['#E2557A','#F08BA5','#C93B62'][i%3],.6),(1,.9,.55)) for i,(a,r) in enumerate([(q*1.25,1 if q<5 else .4) for q in range(8)])]; std(.8,6.6,2.3,60)
@reg('mountainArafah')
def _():
    day('#69B4DC','#F8EBCF','#FFE9C6',3.4); H=dunes('#DDB681',3,.12); mountain((0,3.4,0),1.55,'#BFA27C',4,1.35); cyl((0,3.4,2.45),.09,.75,W_()); random.seed(5)
    for i in range(16): x=random.uniform(-3.6,3.6); y=random.uniform(-.6,1.2); s=.28; mesh([(x-s,y-s,.08),(x+s,y-s,.08),(x+s,y+s,.08),(x-s,y+s,.08),(x,y,.55)],[(0,1,4),(1,2,4),(2,3,4),(3,0,4)],mat('#FBF8F0',.9))
    cam((0,-6.8,1.9),(0,2.2,1.15),50)
@reg('hira')
def _():
    night('#0B1B45','#4A7AAE',90); H=dunes('#4E5F80',3,.12); mountain((0,3.2,0),1.75,'#5E6E8E',9,1.5); [mountain((x,6,0),1.6,'#3E5278',s,1.1) for x,s in((-4,2),(4.2,5))]; light('POINT',(.25,1.75,1.95),34,.12,'#FFC46A'); ball((.28,2.05,1.86),.09,mat('#FFD98A',.5,emit=12),(1,1,1.4)); cam((0,-6.8,1.7),(0,2.6,1.45),50)
@reg('jamarat')
def _(): day('#69B4DC','#F8EBCF'); H=dunes('#DDB681',3,.1); [box((x,1.6+abs(x)*.5,.9),(.5,1.5,2.2),STONE('#CDBFA8'),.12,(0,0,.0)) for x in(-2,0,2)]; random.seed(2); [ball((random.uniform(-2.6,2.6),random.uniform(-.8,.4),.12),random.uniform(.03,.07),STONE('#8F8270')) for _ in range(60)]; mountain((-3.6,7,0),1.7,'#C2A680',2,1.2); mountain((3.4,7,0),1.8,'#C2A680',5,1.2); cam((0,-6.4,1.9),(0,1.6,.95),50)
@reg('tents')
def _(): sahabah()
@reg('mushafClosed','mushafShelf','quranBox')
def _(): quran()
@reg('bread','pot')
def _():
    studio(C5); cyl((0,.1,.06),1.4,.12,WOOD(),bev=.04,v=96); random.seed(4)
    for i,(x,y,z,s) in enumerate(((-.35,.2,.2,.78),(.35,.15,.34,.76),(-.05,-.05,.48,.72))): lathe(smoothprof([(0,-.07),(s*.85,-.06),(s,.0),(s*.85,.09),(s*.4,.13),(0,.13)]),mat(['#D9973F','#E0A552','#CF8A34'][i],.8,bump=.5,scale=9),(x,y,z)); [ball((x+s*.75*math.cos(a)*r,y+s*.75*math.sin(a)*r,z+.125-.03*r),.018,mat('#FBEFD2',.7),(1.6,1,.7)) for a,r in[(random.random()*6.3,random.random()**.5) for _ in range(26)]]
    lathe(smoothprof([(0,.02),(.24,.02),(.32,.16),(.36,.26),(.33,.26),(.26,.14),(0,.1)]),mat('#17788F',.15,coat=1),(1.35,-.75,0)); cyl((1.35,-.75,.2),.29,.02,mat('#B9A21E',.08,trans=.4)); std(.35,6.2,3.0,62)
@reg('magnifier')
def _(): studio(C3); book((0,.15,0),2.1,1.45,.24,mat('#1C6E86',.4,coat=.4),.1); X=(.25,-.05,.62); tor(X,.52,.055,GOLD(),(.35,.15,0)); o=cyl(X,.5,.04,mat('#E8F6FA',.02,trans=.96),(.35,.15,0),bev=.015); curve([(.62,-.4,.5),(.95,-.78,.36),(1.3,-1.15,.2)],.075,WOOD()); std(.35,6.2,3.3,62)
@reg('jewelbox','rings')
def _():
    studio(C6); box((0,.35,.35),(1.7,1.1,.62),mat('#7A2E3A',.45,coat=.4),.05); box((0,.95,1.05),(1.7,.16,.95),mat('#7A2E3A',.45,coat=.4),.05,(-.25,0,0)); box((0,.35,.66),(1.5,.9,.05),mat('#E9C9D2',.95),.03); [tor((0,.35,z),.0001,.0001,GOLD()) for z in()]; [box((0,-.2,z),(1.72,.03,.05),GOLD(),.01) for z in(.12,.6)]; plate([star(.17,.7)],.04,GOLD(),(0,-.21,.36),(pi/2,0,0),.004)
    for x,c in((-.28,'#E2AE45'),(.28,'#D9DDE2')): m=mat(c,.15,1); tor((x,.3,.92),.24,.04,m,(pi/2,0,.3))
    lathe(smoothprof([(0,-.12),(.11,.02),(.08,.08),(0,.08)]),mat('#BFF0FF',.02,trans=.9),(-.28,.3,1.24),n=8); tasbih(1.45,-.5,.34,'#F2EADB',.05,.05); std(.68,6.4,2.6,60)
@reg('lattice','windowLight')
def _():
    world('#FFE6CE',.5); im=0; mesh([(-9,-6,0),(9,-6,0),(9,6,0),(-9,6,0)],[(0,1,2,3)],mat('#C9A27A',.8)); plate([[(-7,0),(7,0),(7,6),(-7,6)],[(x,y+.75) for x,y in arch(2.1,2.6)]],.3,mat('#F1DDC0',.9,bump=.2,scale=20),(0,2,0),(pi/2,0,0),.01); plate([[(x,y+.65) for x,y in arch(2.4,2.85)],[(x,y+.75) for x,y in arch(2.1,2.6)]],.44,mat('#1C7690',.4,coat=.4),(0,1.95,0),(pi/2,0,0),.02); w=WOOD()
    for i in range(-3,4):
        for j in range(0,8):
            x=i*.36+(.18 if j%2 else 0); y=.98+j*.31
            if abs(x)<1.0 and (y<2.2 or (x/1.05)**2+((y-2.2)/1.1)**2<.86): plate([star(.19,.66),star(.13,.66)],.06,w,(x,2,y),(pi/2,0,0),.005)
    sky('#7FC4E6','#FFF3D2'); light('SUN',(2.5,8,6),6,c='#FFE2AE',to=(0,0,0)); light('AREA',(-3,-4,5),170,3,'#FFEBD2',(0,1,1)); rug2((0,-.2,0),0,2.2,2.8); cam((0,-6.4,1.9),(0,1.6,1.45),48)
@reg('daff')
def _():
    studio(C2); M_=__import__('mathutils').Matrix; X=M_.Translation((0,.2,1.12))@M_.Rotation(.25,4,'Z')@M_.Rotation(pi/2-.18,4,'X'); a=lathe([(.98,-.14),(1.04,-.14),(1.04,.14),(.98,.14),(.98,-.14)],WOOD()); a.matrix_world=X; b=cyl((0,0,0),1.0,.03,mat('#F3E3C2',.75,bump=.15,scale=14),bev=.005); b.matrix_world=X@M_.Translation((0,0,.13)); c=plate([star(.42,.7),star(.34,.7)],.006,mat('#9C5A2A',.7),bev=0); c.matrix_world=X@M_.Translation((0,0,.15))
    for i in range(10): q=2*pi*i/10; d=cyl((0,0,0),.1,.02,GOLD()); d.matrix_world=X@M_.Rotation(q,4,'Z')@M_.Translation((1.07,0,0))@M_.Rotation(pi/2,4,'X')
    std(1.05,7.6,2.1,56)
@reg('houseModel')
def _():
    studio(C4); W=mat('#F6ECDB',.7); box((0,.2,.75),(1.9,1.4,1.5),W,.03); mesh([(-1.15,-.65,1.5),(1.15,-.65,1.5),(1.15,1.05,1.5),(-1.15,1.05,1.5),(-.75,.2,2.35),(.75,.2,2.35)],[(0,1,5,4),(2,3,4,5),(1,2,5),(3,0,4),(3,2,1,0)],mat('#C9583C',.6),bev=.03); plate([arch(.5,.95)],.06,mat('#1C7690',.4,coat=.4),(0,-.51,.0),(pi/2,0,0),.01); ball((.15,-.56,.45),.03,GOLD())
    for x in(-.62,.62): plate([arch(.36,.52),],.05,mat('#8FD0E0',.1),(x,-.505,.62),(pi/2,0,0),.004); plate([arch(.46,.6),arch(.36,.52)],.08,W_(),(x,-.52,.6),(pi/2,0,0),.006)
    box((.55,.5,2.25),(.24,.24,.6),mat('#B9603C',.8),.02); [ (cyl((x,y,.04),.24,.07,GOLD())) for x,y in((1.35,-.6),(1.6,-.3),(1.1,-.9))]; tree((-1.75,.3,0),.75,0,seed=3); std(1.22,8.2,2.6,55)
@reg('gift')
def _():
    studio(C6); box((0,.1,.6),(1.6,1.4,1.2),mat('#17788F',.4,coat=.4),.04); box((0,.1,1.24),(1.72,1.52,.2),mat('#2388A3',.4,coat=.4),.04); G=mat('#E9BF62',.3,.8); [box((0,.1,.67),(w,d,1.37),G,.01) for w,d in((.24,1.55),(1.75,.24))]
    for s in(-1,1): o=tor((s*.3,.1,1.55),.27,.07,G,(pi/2,0,0)); o.scale=(1.15,1,.75); o.rotation_euler=(pi/2,s*-.35,0)
    ball((0,.1,1.44),.12,G); random.seed(1); std(.85,6.8,2.5,58)
@reg('tree','acacia')
def _(): day('#6DB8DE','#EFF6E4'); grass('#86BF66'); hills([(10,'#8FC38F',1.8,3)]); tree((0,1.2,0),1.75,0,n=44,seed=3); random.seed(3); [ball((random.uniform(-3,3),random.uniform(-1.4,1.5),.06),.05,mat(['#F6D256','#FFFFFF','#F08BA5'][i%3],.5)) for i in range(40)]; cam((0,-6.6,1.7),(0,1.4,1.65),46)
@reg('roses')
def _():
    studio(C4); random.seed(4); lathe(smoothprof([(0,0),(.3,0),(.36,.08),(.46,.4),(.34,.75),(.24,.9),(.3,1.0),(.26,.98)]),mat('#17788F',.15,coat=1),(0,.1,0)); tor((0,.1,.98),.29,.022,GOLD())
    for i in range(13):
        a=i*2.4; r=.16*math.sqrt(i); x,y,z=r*math.cos(a)*1.15,.1+r*math.sin(a)*.8,1.62-.6*(r/.6)**2; curve([(0,.1,.9),(x*.5,.1+(y-.1)*.5,1.2),(x,y,z)],.02,LEAF(1)); m=mat(['#C9304F','#E2557A','#B3203F'][i%3],.55)
        for k in range(7): b=k*2.4; q=.045*math.sqrt(k); ball((x+q*math.cos(b),y+q*math.sin(b),z+.05-.02*k*.5),.1,m,(1,1,.85))
    for i in range(16): a=random.random()*6.3; ball((.5*math.cos(a),.1+.36*math.sin(a),1.02+random.random()*.3),.14,LEAF(i),(1.4,.7,.35)).rotation_euler=(random.random(),random.random(),a)
    std(1.0,6.6,2.2,58)
@reg('keys','lock')
def _():
    studio(C3); G=GOLD(); box((-.6,.2,.48),(1.05,.42,.95),G,.12); curve([(-.95,.2,.86),(-.95,.2,1.31),(-.6,.2,1.58),(-.25,.2,1.31),(-.25,.2,.86)],.095,mat('#D9DDE2',.2,1)); cyl((-.6,-.02,.56),.1,.03,mat('#1D2733',.5),(pi/2,0,0)); box((-.6,-.02,.38),(.07,.03,.25),mat('#1D2733',.5),.01)
    def key(x,y,r):
        M_=__import__('mathutils').Matrix; X=M_.Translation((x,y,.07))@M_.Rotation(r,4,'Z'); L=[tor((0,0,0),.25,.055,G),cyl((.72,0,0),.05,.98,G,(0,pi/2,0)),box((1.08,-.13,0),(.09,.22,.08),G,.01),box((.92,-.1,0),(.08,.16,.08),G,.01)]
        for o in L: o.matrix_world=X@o.matrix_basis
    key(.35,-.55,.12); key(.45,-.15,.42); std(.65,6.4,2.6,60)
@reg('doorOpen','gateArch')
def _(): family()
@reg('teapot')
def _(): adab()
@reg('cradle')
def _():
    studio(C7); w=mat('#B07A48',.5,coat=.3,bump=.1,scale=12); 
    for s in(-1,1): plate([[(-.6,.32),(.6,.32),(.72,1.0),(.5,1.12),(.3,1.32),(0,1.42),(-.3,1.32),(-.5,1.12),(-.72,1.0)],star(.14,.7,8,0,1.12)],.08,w,(s*.95,.1,0),(pi/2,0,pi/2),.015); curve([(s*.95,-.65,.2),(s*.95,-.35,.08),(s*.95,.1,.045),(s*.95,.55,.08),(s*.95,.85,.2)],.05,w)
    [box((0,.1+k*.62,.66),(1.9,.05,.5),w,.015,(k*-.17,0,0)) for k in(-1,1)]; box((0,.1,.36),(1.85,1.1,.07),w,.01)
    def pil(p,s,m,r=(0,0,0)): bpy.ops.mesh.primitive_cube_add(size=1,location=p,rotation=r); o=bpy.context.object; o.scale=s; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); fin(o,m,sub=3)
    pil((0,.1,.66),(2.1,1.35,.55),mat('#FBF8F0',.95)); pil((.12,.1,.86),(1.75,1.4,.42),mat('#7CC8D6',.95,bump=.2,scale=60)); pil((-.68,.1,.98),(.55,.95,.36),mat('#FFFFFF',.95)); std(.75,6.8,2.6,58)
@reg('path')
def _():
    sky('#EFA878','#FCEBCB'); world('#FFE3C8',.7); grass('#9DB878'); v=[];f=[];N=60
    for i in range(N+1): y=-4+15*i/N; x=1.0*math.sin(y*.55)*(1-.05*(y+4)); w=.8-.045*(y+4); v+=[(x-w,y,.03),(x+w,y,.03)]
    for i in range(N): f.append((2*i,2*i+1,2*i+3,2*i+2))
    mesh(v,f,mat('#E8CFA2',.95,bump=.3,scale=30),True); hills([(12,'#C08F84',2.2,3)]); ball((.2,13,2.3),.7,mat('#FFE7A8',.5,emit=5)); [tree((x,y,0),s,i,seed=i) for i,(x,y,s) in enumerate(((-2.3,.8,1.0),(2.7,2.2,1.1),(-2.4,4.4,1.0)))]; random.seed(2); [ball((random.choice((-1,1))*random.uniform(1.7,3.2),random.uniform(-1.8,1),.08),random.uniform(.06,.14),STONE(),(1.3,1,.7)) for _ in range(12)]; light('SUN',(4,-4,4),2.6,c='#FFDDAE',to=(0,0,0)); cam((0,-6.6,1.9),(0,2,1.05),50)
@reg('telescope')
def _():
    night('#0B1B45','#3E6FA8',120,7); floor('#33496F'); B=GOLD(); M_=__import__('mathutils').Matrix; X=M_.Translation((0,1,1.55))@M_.Rotation(-.0,4,'Z')@M_.Rotation(.95,4,'Y')
    for z,r,h,m in((-.55,.13,.5,B),(-.1,.17,.6,mat('#1C7690',.3,coat=.6)),(.5,.215,.7,mat('#1C7690',.3,coat=.6)),(.88,.25,.12,B),(.17,.22,.07,B),(-.36,.175,.06,B),(-.83,.16,.08,B)): o=cyl((0,0,0),r,h,m); o.matrix_world=X@M_.Translation((0,0,z))
    for a in(.6,2.7,4.7): curve([(0,1,1.45),(.4*math.cos(a),1+.4*math.sin(a),.75),(.75*math.cos(a),1+.75*math.sin(a),0)],.04,WOOD())
    ball((0,1,1.42),.11,B); light('AREA',(-3,-3,4),190,2,'#FFE9C6',(0,1,1)); cam((0,-6.4,1.7),(.1,1,1.35),50)
@reg('aqsa')
def _():
    night('#101F4E','#5D78B0',70); floor('#7E88A8'); s=1; W=mat('#2A7FA8',.4,coat=.4); G=GOLD(); y=1.8; R=1.5
    lathe([(R,0),(R,1.05),(R*1.03,1.08),(R*1.03,1.16),(.0,1.18)],tex(tilepic(1000,200,'#1B6E8C','#6FBFD6','#174E86','#F0D38A',50,False),1,1,.4) if 0 else mat('#E9DFCB',.6),(0,y,0),n=8); lathe([(R*1.012,.5),(R*1.012,1.02)],W,(0,y,0),n=8)
    for i in range(8): a=pi/4*i+pi/8; [plate([arch(.26,.62),],.03,mat('#17355E',.4),((R*.93)*math.cos(a)-u*math.sin(a),y+(R*.93)*math.sin(a)+u*math.cos(a),.18),(pi/2,0,a+pi/2),.002) for u in(-.33,0,.33)]
    cyl((0,y,1.45),.86,.55,W,v=96); lathe(smoothprof([(.88,1.72),(.93,1.95),(.9,2.25),(.7,2.6),(.36,2.86),(.08,3.0),(0,3.05)]),G,(0,y,0)); cyl((0,y,3.15),.015,.25,G); tor((0,y,3.32),.07,.015,G,(pi/2,0,0)); light('AREA',(-4,-3,4.5),430,2,'#FFE9C6',(0,1.8,1.5)); arcade(6.4,11,1.1,1.0,'#B9B4C4'); cam((0,-8.4,1.8),(0,1.8,1.62),47)
@reg('palmMasjid')
def _():
    day('#6DB8DE','#FBE9C6','#FFE7C0',3.4); H=dunes('#E0B67E',2,.12); W=mat('#C99A68',.95,bump=.5,scale=10); y=1.8; box((0,y+.9,.75),(4.2,.25,1.5),W,.05); [box((s*2.0,y,.75),(.25,1.9,1.5),W,.05) for s in(-1,1)]; T=mat('#7A5230',.9,bump=.5,scale=14)
    for x in(-1.8,-.9,0,.9,1.8): cyl((x,y-.9,.75),.09,1.5,T)
    box((0,y,1.52),(4.5,2.1,.08),mat('#6B4A2A',.9),.02); random.seed(4)
    for i in range(80): x=random.uniform(-2.2,2.2); q=y+random.uniform(-1.05,.9); curve([(x,q,1.62),(x+.1,q-.4,1.66),(x+random.uniform(-.2,.2),q-.75,1.55-.08*random.random())],.03,mat(['#6E8B3C','#8A9A4A','#5C7A34'][i%3],.8),taper=lambda t:1.2-t)
    palm((-2.9,1.2,0),2.6,-.25,2,1); palm((2.95,1.9,0),2.4,.25,5,1); palm((2.2,4.2,0),2.6,.2,6,.9); cam((0,-6.8,1.9),(0,1.6,1.2),50)
@reg('pomegranate')
def _():
    studio(C4); lathe(smoothprof([(0,.03),(.5,.03),(.7,.14),(1.05,.36),(1.1,.4),(1.02,.4),(.6,.18),(0,.12)]),mat('#17788F',.15,coat=1),(0,.1,0)); tor((0,.1,.4),1.07,.02,GOLD())
    for x,y,z,r in((-.42,.1,.55,.44),(.45,.18,.55,.44),(.0,-.25,.52,.4),(.02,.2,1.0,.42)): lathe([(a*r,b*r) for a,b in smoothprof([(0,-1),(.6,-.85),(1,-.1),(.85,.55),(.35,.92),(.2,1.0),(.2,1.12),(.32,1.28),(.22,1.2),(0,1.02)])],mat('#C22F3C',.35,coat=.5,bump=.08,scale=8),(x,y,z)).rotation_euler=(0,0,0)
    [ball((.95+dx,-.75+dy,.05),.055,mat('#D41F3A',.08,coat=1)) for dx,dy in((0,0),(.12,.05),(.05,-.12),(-.12,-.05),(.2,-.08),(-.2,.06))]; std(.7,6.4,2.5,60)
@reg('mirror')
def _(): studio(C6); M_=__import__('mathutils').Matrix; plate([[(x*1.0,y) for x,y in arch(1.5,2.1)],arch(1.2,1.85)],.12,GOLD(),(0,.25,.12),(pi/2-.1,0,0),.03).location=(0,.25,.12); plate([arch(1.24,1.88)],.03,mat('#EAF2F5',.02,1),(0,.27,.12),(pi/2-.1,0,0),0); box((0,.25,.07),(1.5,.6,.14),GOLD(),.04); lathe(smoothprof([(0,0),(.12,0),(.14,.05),(.1,.45),(.05,.6),(.07,.68),(0,.7)]),mat('#17788F',.15,coat=1),(1.2,-.2,0)); tasbih(-1.35,-.45,.32,'#1F9C95',.045,.045); std(1.05,7,2.2,58)
@reg('dhow')
def _():
    sky('#E98A62','#FFE0B0'); world('#FFD0AC',.6); mesh([(-14,-7,0),(14,-7,0),(14,13,0),(-14,13,0)],[(0,1,2,3)],mat('#2F7391',.12,.1,bump=.3,scale=4)); w=WOOD(); v=[];f=[];N=24;K=10
    for i in range(N+1):
        t=i/N*2-1; x=1.7*t; b=.52*(1-abs(t)**2.4)**.7; sh=.5+.42*t*t+(.25*max(0,t)**3)
        for k in range(K+1): a=pi*k/K; v.append((x,1.5-b*math.cos(a),sh-(sh+.12)*math.sin(a)**.8*(1-.55*abs(t)**3)))
    for i in range(N):
        for k in range(K): q=i*(K+1)+k; f.append((q,q+1,q+K+2,q+K+1))
    mesh(v,f,w,True).modifiers.new('t','SOLIDIFY').thickness=.05; cyl((-.05,1.5,1.45),.05,2.5,w); curve([(-1.5,1.5,.95),(.0,1.5,2.4),(1.0,1.5,3.35)],.035,w); mesh([(-1.45,1.45,.95),(1.0,1.45,3.3),(1.35,1.3,.85),(.3,1.15,1.1)],[(0,3,2,1)],mat('#FBF1DC',.9)).modifiers.new('t','SOLIDIFY').thickness=.02; ball((-2.6,13,1.6),.85,mat('#FFE0A0',.5,emit=6)); light('SUN',(-4,-3,3.4),2.8,c='#FFD0A0',to=(0,0,0)); cam((0,-6.4,1.7),(0,1.5,1.45),50)
@reg('ladder','rays','lightbeam')
def _():
    night('#0B1B45','#4C7DB4',110,8); hills([(8,'#33608F',1.5,2)]); n=7
    for i in range(n): box((-1.95+.62*i,2,.12+.36*i),(.66,1.3,.24),mat(['#2C5C8E','#326A9C','#3A7AAB','#4489B8','#529AC4','#67ADCF','#E2B65A'][i],.4,coat=.4),.04)
    plate([star(.42,.3,4)],.06,mat('#FFE9B0',.4,emit=2.4),(2.3,2,3.55),(pi/2,0,0),.02); light('POINT',(2.0,1.2,3.5),90,.4,'#FFE2A0'); light('AREA',(-3,-4,4),260,2,'#DCE8FF',(0,2,1)); cam((0,-7.6,2.1),(.1,2,1.95),45)
@reg('beadsTray','beads','beadsHook')
def _(): studio(C1); cyl((0,0,.05),1.55,.09,GOLD(),v=96); tor((0,0,.1),1.52,.045,GOLD()); cyl((0,0,.1),1.4,.01,mat('#0F4F6B',.4)); tasbih(-.15,.0,.92,'#1F9C95',.085,.19); cam((0,-5.6,3.9),(0,0,.08),62)
@reg('birds')
def _():
    day('#5FB0DE','#F6EFD8'); hills([(10,'#8FB7C3',2.0,3),(7,'#7FA98C',1.2,5)]); grass('#8CBF6A'); 
    for x,z,s,r in((-1.2,2.9,1.0,.1),(.5,3.35,.8,-.05),(1.7,2.6,.9,.15),(-.2,2.25,.65,0),(-2.3,2.1,.6,.1),(2.5,3.4,.55,0)):
        m=mat('#FBFBF8',.7); ball((x,3,z),.13*s,m,(1.9,.8,.75)); ball((x+.25*s,3,z+.05*s),.085*s,m); lathe([(0,0),(.03*s,0),(0,.12*s)],mat('#E8952F',.5),(x+.32*s,3,z+.05*s)).rotation_euler=(0,pi/2,0); mesh([(x-.2*s,3,z),(x-.52*s,2.95,z+.08*s),(x-.52*s,3.05,z-.05*s)],[(0,1,2)],m)
        for k in(-1,1): mesh([(x+.14*s,3+.05*k,z+.04*s),(x-.16*s,3+.05*k,z+.04*s),(x-.3*s,3+.45*k*s,z+.5*s),(x+.02*s,3+.45*k*s,z+.56*s),(x-.2*s,3+.85*k*s,z+.62*s)],[(0,1,2,3),(3,2,4)],m).modifiers.new('t','SOLIDIFY').thickness=.02
    tree((-3.3,2.5,0),1.2,0,seed=2); cam((0,-6.5,1.8),(0,3,2.0),50)
@reg('satchel')
def _():
    studio(C2); L=mat('#8A5A33',.45,coat=.3,bump=.12,scale=30); box((0,.2,.7),(1.9,.6,1.3),L,.12); box((0,-.13,.92),(1.96,.1,.9),mat('#A06C3E',.45,coat=.3,bump=.12,scale=30),.05); [ (box((x,-.2,.62),(.2,.05,.75),mat('#5E3A1E',.5),.02),box((x,-.24,.5),(.28,.05,.2),GOLD(),.03)) for x in(-.5,.5)]; curve([(-.9,.2,1.3),(-.8,.25,1.95),(0,.3,2.25),(.8,.25,1.95),(.9,.2,1.3)],.06,mat('#5E3A1E',.5)); book((1.45,-.2,0),.9,.7,.18,mat('#1C6E86',.4,coat=.4),.3); scrollm((-1.45,-.5,0),.9,.11,.5); std(.95,7,2.3,58)
@reg('sword')
def _():
    studio(C5); M_=__import__('mathutils').Matrix; X=M_.Translation((0,.15,.16)); rug2((0,.1,.0),pi/2,2.2,4.4,('#6B2233','#9C3B47','#4E1725')); P=[];Q=[]
    for i in range(31): t=i/30; x=-.95+2.7*t; y=.5*t*t; w=.13*(1-t**5); P.append((x,y+w)); Q.append((x,y-w))
    plate([P+Q[::-1]],.03,mat('#E4E9EE',.12,1),(0,.0,.16),bev=.012); G=GOLD(); box((-1.0,0,.17),(.1,.62,.12),G,.03); cyl((-1.32,0,.17),.075,.56,mat('#3B2415',.5,bump=.4,scale=30),(0,pi/2,0)); ball((-1.65,0,.17),.12,G); [ball((-1.0,k*.33,.17),.07,G) for k in(-1,1)]; cam((0,-5.6,3.9),(0,.1,.1),60)
@reg('fountain')
def _():
    day('#6DB8DE','#F4F2DE'); mesh([(-14,-7,0),(14,-7,0),(14,13,0),(-14,13,0)],[(0,1,2,3)],mat('#E9DCC2',.5)); W=W_(); T=mat('#2388A3',.2,coat=.8); wa=mat('#6CC3DC',.04,trans=.5); lathe(smoothprof([(0,.02),(1.75,.02),(1.8,.1),(1.8,.42),(1.7,.48),(1.62,.42),(1.6,.2)]),T,(0,1.4,0),n=8); tor((0,1.4,.46),1.7,.05,W); cyl((0,1.4,.36),1.6,.03,wa); lathe(smoothprof([(.3,.1),(.2,.3),(.16,.7),(.24,.95),(.8,1.15),(.86,1.2),(.78,1.2),(.2,1.05),(.12,1.3),(.1,1.5),(.18,1.6),(.42,1.72),(.45,1.76),(.1,1.68),(0,1.75)]),W,(0,1.4,0)); cyl((0,1.4,1.17),.76,.02,wa)
    for i in range(14): a=2*pi*i/14; c,s=math.cos(a),math.sin(a); curve([(.82*c,1.4+.82*s,1.19),(.98*c,1.4+.98*s,1.05),(1.08*c,1.4+1.08*s,.4)],.014,mat('#D8F2FA',.02,trans=.85))
    for i in range(8): a=2*pi*i/8; c,s=math.cos(a),math.sin(a); curve([(0,1.4,1.75),(.2*c,1.4+.2*s,2.25),(.4*c,1.4+.4*s,1.75)],.014,mat('#D8F2FA',.02,trans=.85))
    [tree((x,y,0),1.1,i,seed=i+1) for i,(x,y) in enumerate(((-2.9,3.2),(2.9,3.2)))]; arcade(6,9,1.2,1.7); cam((0,-6.4,2.3),(0,1.4,1.0),50)
@reg('comb')
def _():
    studio(C4); w=mat('#A8703F',.45,coat=.4,bump=.1,scale=10); P=[(-.95,.1),(-.9,.32),(0,.46),(.9,.32),(.95,.1)]; o=plate([[(-.95,-.05)]+P+[(.95,-.05)]],.1,w,(-.1,.35,.1),(0,0,.12),.02); [plate([[(x-.02,-.62),(x+.02,-.62),(x+.03,0),(x-.03,0)]],.08,w,(-.1,.35,.1),(0,0,.12),.008) for x in[-.88+.088*i for i in range(21)]]; plate([star(.12,.7)],.04,GOLD(),(-.12,.56,.15),(0,0,.12),.004)
    lathe(smoothprof([(0,0),(.22,0),(.26,.06),(.24,.4),(.12,.5),(.1,.6),(.14,.62)]),mat('#17788F',.1,coat=1),(1.35,.25,0)); ball((1.35,.25,.72),.12,GOLD()); std(.2,5.8,3.4,62)
if __name__=='__main__':
    import time,os; q='-hq' in sys.argv; done=set(); out='/tmp/qz/b3/l'; os.makedirs(out,exist_ok=True); seen={}
    for k,f in O.items(): seen.setdefault(f,k)
    want=[x for x in sys.argv[1:] if x in O]; L=[(k,f) for f,k in seen.items() if not want or k in want]
    json_={k:seen[f] for k,f in O.items()}; import json; json.dump(json_,open('/tmp/qz/b3/lmap.json','w'))
    if '-map' in sys.argv: sys.exit()
    for k,f in L:
        t=time.time(); reset(); random.seed(1)
        try: f(); render(f'{out}/{k}.png',*((720,416,24) if q else (380,220,16))); print(k,round(time.time()-t),'s',flush=True)
        except Exception: import traceback; print('FAIL',k); traceback.print_exc()
