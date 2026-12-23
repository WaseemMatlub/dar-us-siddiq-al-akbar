import sys; sys.path.insert(0,'/tmp/qz/b3')
import food, less, subj; from food import *
X={}
def w(k,z=.8,d=5.2,h=1.7,lens=62):
    def f(fn): X[k]=(fn,z,d,h,lens); return fn
    return f
def soft(objs,vox=.03,it=8,m=None):
    """melt simple shapes into one smooth body"""
    bpy.ops.object.select_all(action='DESELECT'); M_=__import__('mathutils').Matrix
    for o in objs: o.data=o.data.copy(); o.data.name='tmp'; o.select_set(True)
    bpy.context.view_layer.objects.active=objs[0]; bpy.ops.object.transform_apply(location=True,rotation=True,scale=True); bpy.ops.object.join(); q=objs[0]; x=q.modifiers.new('r','REMESH'); x.mode='VOXEL'; x.voxel_size=vox; x.use_smooth_shade=True; x=q.modifiers.new('s','SMOOTH'); x.iterations=it; x.factor=.6
    if m: q.data.materials.clear(); q.data.materials.append(m)
    return q
def eyes(x,y,z,r=.06,g=.2): [ (ball((x+s*g,y,z),r,mat('#1A1512',.1,coat=1),(1,.6,1.15)),ball((x+s*g+r*.3,y-r*.55,z+r*.45),r*.33,mat('#FFFFFF',.2,emit=.6))) for s in(-1,1)]
def beast(body,leg,h=.62,L=.62,R=.4,neck=(.52,1.12),head=.3,face=None,legw=.12):
    """a friendly four-legged animal, three-quarter view, head towards the right"""
    P=[ball((0,.1,h+.25),R,body,(L/R*1.05,1,.95)),ball((L*.55,.1,h+.3),R*.92,body),ball((-L*.55,.1,h+.27),R*.95,body)]
    P+=[cyl((x,.1+y,h*.5),legw,h*1.05,leg) for x in(-L*.68,L*.62) for y in(-.2,.2)]
    n=(L*.72,h+.4); H=(L*.72+neck[0]*.55,h+neck[1]-.05)
    for i in range(6): t=i/5; P.append(ball((n[0]+(H[0]-n[0])*t,.05,n[1]+(H[1]-n[1])*t),R*(.62-.18*t),body))
    P.append(ball((H[0],0,H[1]),head,body,(1.0,.95,.95))); return P,H
hoof=lambda L,c,h=.1,w=.13:[cyl((x,.1+y,h/2),w,h,mat(c,.6)) for x in(-L*.68,L*.62) for y in(-.2,.2)]

@w('hand',.95)
def _():
    S=mat('#EBB586',.5,sss=.15); P=[ball((0,0,.75),.46,S,(1,.42,1.05)),cyl((0,0,.25),.26,.5,S)]
    for x,a,l in((-.33,.16,.5),(-.115,.04,.6),(.11,-.05,.58),(.32,-.18,.46)): P+=[ball((x+math.sin(-a)*l*t*1.1,0,1.1+l*t),.118-.012*t,S) for t in[i/7 for i in range(8)]]
    P+=[ball((-.42-.32*t,0,.72+.34*t),.13-.02*t,S) for t in[i/6 for i in range(7)]]; soft(P,.025,8,S); cyl((0,0,.06),.31,.24,mat('#FFFFFF',.6),bev=.03); cyl((0,0,-.1),.33,.12,GOLD())
@w('eye',.75)
def _(): S=mat('#EBB586',.5); ball((0,.1,.75),.95,mat('#FFFFFF',.15,coat=1),(1,.55,.66)); ball((0,-.36,.75),.33,mat('#7A4524',.2,coat=1),(1,.35,1)); ball((0,-.47,.75),.17,mat('#120D0A',.1,coat=1),(1,.3,1)); ball((.1,-.52,.86),.065,mat('#FFFFFF',.2,emit=1)); curve([(-.98,-.12,.72),(-.55,-.34,1.22),(0,-.42,1.4),(.55,-.34,1.22),(.98,-.12,.72)],.075,mat('#2A1A12',.6)); [curve([(x,-.4,z),(x*1.18,-.5,z+.22)],.035,mat('#2A1A12',.6)) for x,z in((-.62,1.2),(-.32,1.36),(0,1.42),(.32,1.36),(.62,1.2))]
@w('heart',.8)
def _():
    m=mat('#E0344B',.18,coat=1); P=[]
    for s in(-1,1): P+=[ball((s*.4*(1-q)**.8,0,1.2-1.0*q-.06*math.sin(q*pi)),.46*(1-q)**.55+.07,m,(1,.72,1)) for q in[k/12 for k in range(13)]]
    P+=[ball((0,0,.85),.42,m,(1,.72,1))]; soft(P,.025,10,m); ball((-.42,-.3,1.35),.09,mat('#FFFFFF',.2,emit=.5),(1.2,.35,.8)).rotation_euler=(0,.6,0)
@w('country',.85)
def _():
    ball((0,0,.95),.85,mat('#2F8FD0',.25,coat=.7)); G=mat('#5DB35A',.6); random.seed(4)
    for lat,lon,n,s in((.5,-1.9,9,.24),(-.25,-1.55,8,.2),(.15,-.75,7,.2),(.75,-1.0,6,.2),(-.6,-.9,5,.17),(.1,-2.6,6,.22)):
        for i in range(n): a=lat+random.gauss(0,.17); b=lon+random.gauss(0,.2); o=ball((.8*math.cos(a)*math.cos(b),.8*math.cos(a)*math.sin(b),.95+.8*math.sin(a)),s*.8,G,(1,1,.4)); o.rotation_euler=(0,pi/2-a,b)
    tor((0,0,.95),1.0,.035,GOLD(),(1.2,.4,0)); cyl((0,0,.03),.5,.07,GOLD()); 
@w('gift',.85)
def _(): O['gift'](); 
@w('house',1.15,6.6,2.0)
def _(): O['houseModel']()
@w('door',1.3,6.6,1.6)
def _():
    D=mat('#1C7690',.4,coat=.4); plate([arch(1.7,2.6)],.12,D,(0,.1,0),(pi/2,0,0),.01); plate([arch(2.0,2.8),arch(1.7,2.6)],.26,mat('#FBF3E2',.6),(0,.1,0),(pi/2,0,0),.02); box((0,0,1.2),(.025,.14,2.3),mat('#125468',.5),.01)
    for s in(-1,1): [ (box((s*.42,.02,z),(.58,.08,h),mat('#2388A3',.4,coat=.4),.03),plate([star(.18,.7),star(.12,.7)],.03,GOLD(),(s*.42,-.04,z),(pi/2,0,0),.006)) for z,h in((.52,.62),(1.32,.66))]; tor((s*.12,-.05,1.0),.075,.018,GOLD(),(pi/2,0,0))
@w('key',.75)
def _(): G=GOLD(); tor((-.0,0,1.25),.36,.095,G,(pi/2,0,0)); cyl((0,0,.45),.09,1.0,G); box((.2,0,.12),(.32,.12,.14),G,.02); box((.17,0,.38),(.26,.12,.12),G,.02); tor((0,0,.85),.11,.045,G)
@w('chair',.95)
def _(): W=WOOD(); [cyl((x,y,.38),.055,.76,W) for x in(-.42,.42) for y in(-.35,.4)]; box((0,.02,.8),(1.05,.95,.1),W,.03); box((0,0,.9),(.92,.82,.14),mat('#17788F',.9),.06); [cyl((x,.42,1.35),.055,1.1,W) for x in(-.42,.42)]; [box((0,.42,z),(.84,.05,.13),W,.02) for z in(1.2,1.5,1.8)]
@w('bed',.6,5.8,2.2)
def _(): W=WOOD(); box((0,.1,.35),(2.2,1.3,.22),W,.04); box((-1.1,.1,.7),(.1,1.35,1.2),W,.05); box((1.1,.1,.45),(.1,1.35,.65),W,.05); box((0,.1,.56),(2.05,1.2,.24),mat('#FFFFFF',.95),.1); box((.3,.08,.68),(1.5,1.28,.16),mat('#2388A3',.95),.07); ball((-.72,.1,.82),.34,mat('#FFFFFF',.95),(.8,1.35,.45))
@w('clock',1.05)
def _(): clockface((0,.1,1.0),.86,(pi/2,0,0)); [ball((s*.55,.1,.1),.11,GOLD()) for s in(-1,1)]; tor((0,.1,2.05),.12,.03,GOLD(),(pi/2,0,0))
@w('lamp',1.0)
def _(): lantern((0,0,0),1.05)
@w('window',1.1)
def _(): F=mat('#FBF3E2',.5); plate([[(-.95,0),(.95,0),(.95,2.1),(-.95,2.1)],[(-.8,.15),(-.06,.15),(-.06,1.0),(-.8,1.0)],[(.06,.15),(.8,.15),(.8,1.0),(.06,1.0)],[(-.8,1.12),(-.06,1.12),(-.06,1.95),(-.8,1.95)],[(.06,1.12),(.8,1.12),(.8,1.95),(.06,1.95)]],.16,mat('#1C7690',.4,coat=.4),(0,0,0),(pi/2,0,0),.02); box((0,.05,1.05),(1.8,.03,2.0),mat('#9FDCF0',.05,coat=1),.005); box((0,-.08,-.02),(2.2,.4,.12),F,.03); [ball((x,-.15,.16),.13,mat(c,.6)) for x,c in((-.6,'#E2557A'),(-.35,'#F6D256'),(.45,'#E2557A'),(.7,'#F08BA5'))]
@w('water',.75)
def _(): lathe(smoothprof([(0,1.75),(.05,1.62),(.3,1.15),(.56,.72),(.6,.45),(.42,.14),(0,.02)]),mat('#3FA9E8',.05,coat=1),(0,0,0)); ball((-.22,-.42,.62),.09,mat('#FFFFFF',.2,emit=.7),(.7,.4,1.7)).rotation_euler=(0,.2,0)
@w('bread',.55)
def _():
    B=mat('#D9973F',.7,bump=.3,scale=8); o=soft([ball((-.7+.28*i,0,.5),.46,B,(1,.95,.95)) for i in range(6)],.03,6,B); [curve([(-.75+.42*i,-.38,.72),(-.62+.42*i,-.1,.98),(-.5+.42*i,.2,.96)],.055,mat('#F6DDAA',.8)) for i in range(4)]
@w('milk',.75)
def _(): lathe(smoothprof([(0,0),(.46,0),(.52,.05),(.64,1.5),(.6,1.5),(.48,.1),(0,.08)]),mat('#EAF6FB',.05,trans=.9)); lathe(smoothprof([(0,.09),(.47,.1),(.57,1.18),(0,1.2)]),mat('#FFFFFF',.35,emit=.12))
@w('apple',.75)
def _(): lathe(smoothprof([(0,.08),(.2,.02),(.5,.18),(.76,.62),(.72,1.05),(.42,1.28),(.12,1.18),(0,1.1)]),mat('#D8302F',.2,coat=1)); curve([(0,0,1.1),(.03,0,1.35),(.1,0,1.55)],.04,mat('#5A3820',.8)); ball((.3,0,1.45),.2,LEAF(0),(1.5,.7,.3)).rotation_euler=(0,-.45,0)
@w('honey',.75)
def _(): lathe(smoothprof([(0,0),(.55,0),(.72,.15),(.76,.6),(.6,1.0),(.46,1.1),(.48,1.2)]),mat('#F2A41F',.06,trans=.35,coat=1)); cyl((0,0,1.3),.55,.22,mat('#17788F',.4,coat=.5)); box((0,-.735,.52),(.62,.03,.42),mat('#FFF7E2',.7),.02); plate([star(.15,1.0,3)],.02,GOLD(),(0,-.76,.52),(pi/2,0,0),.004)
@w('spoon',.95)
def _(): G=mat('#D9DDE2',.15,1); ball((0,0,1.55),.36,G,(1,.35,1.3)); curve([(0,.05,1.15),(0,.0,.7),(0,.05,.2),(0,.02,-.05)],.075,G,taper=lambda t:.8+.6*t)
@w('bananas',.7)
def _():
    # three bananas joined at one stalk, each a full arc with a closed dark tip
    Y=mat('#F5C22B',.42,coat=.35); G=mat('#7E8F2E',.6); K=mat('#5A3F1C',.7); T=(-.95,0,1.75)
    def arc(a,b,c,d,n=26): return [tuple((1-t)**3*a[i]+3*(1-t)**2*t*b[i]+3*(1-t)*t*t*c[i]+t**3*d[i] for i in range(3)) for t in [k/n for k in range(n+1)]]
    for y,e,l in((.34,(.95,.42,1.02),.95),(0,(.92,0,.62),0.35),(-.36,(.62,-.42,.3),-.2)):
        P=arc(T,(-1.0,y*.8,.55+l*.5),(-.15,y*1.2,-.12+l*.55),e); c=curve(P,.255,Y,taper=lambda t:.30+.72*min(1,t*4.2)**.8 if t<.24 else (1.02 if t<.74 else max(.3,1.02-.72*((t-.74)/.26)**1.5)))
        c.data.splines[0].type='POLY' if 0 else 'NURBS'; ball(P[-1],.085,K,(1,1,1)); ball(P[0],.085,G)
    curve([T,(-1.0,0,1.9),(-1.08,0,2.12)],.12,G,taper=lambda t:1.1-.15*t); ball((-1.08,0,2.13),.115,K,(1,1,.6))
@w('egg',.75)
def _(): lathe(smoothprof([(0,0),(.35,.05),(.62,.45),(.58,.9),(.34,1.35),(0,1.5)]),mat('#F6DDB8',.45,coat=.3))
@w('book',.75)
def _(): box((-.02,.13,.8),(1.15,.05,1.5),mat('#C23B3B',.4,coat=.5),.02); box((-.02,-.17,.8),(1.15,.05,1.5),mat('#C23B3B',.4,coat=.5),.02); box((-.57,-.02,.8),(.07,.34,1.5),mat('#A42F2F',.4,coat=.5),.03); box((.0,-.02,.8),(1.08,.26,1.42),mat('#F6EBCF',.9),.01); plate([star(.3,.7),star(.22,.7)],.02,GOLD(),(0,-.2,.85),(pi/2,0,0),.004)
@w('pen',.9)
def _(): o=[lathe(smoothprof([(0,0),(.05,.08),(.14,.35),(.15,.4)]),GOLD()),cyl((0,0,1.0),.15,1.2,mat('#1B4F98',.25,coat=1)),tor((0,0,.42),.155,.025,GOLD()),cyl((0,0,1.68),.13,.18,GOLD()),box((.17,0,1.35),(.05,.06,.6),GOLD(),.015)]; e=bpy.data.objects.new('e',None); bpy.context.collection.objects.link(e); [setattr(q,'parent',e) for q in o]; e.rotation_euler=(0,.5,0); e.location=(-.45,0,.05)
@w('bag',.95)
def _(): B=mat('#D2513F',.6,coat=.2); box((0,.1,.85),(1.35,.7,1.5),B,.28); box((0,-.3,.55),(1.0,.3,.65),mat('#E46A54',.6,coat=.2),.12); curve([(-.25,.1,1.6),(-.2,.1,1.85),(.2,.1,1.85),(.25,.1,1.6)],.055,mat('#7A2A20',.6)); curve([(-.62,-.24,1.12),(0,-.3,1.16),(.62,-.24,1.12)],.03,GOLD()); [box((s*.78,.12,.55),(.24,.5,.6),mat('#E46A54',.6,coat=.2),.1) for s in(-1,1)]; box((0,-.47,.62),(.3,.03,.05),GOLD(),.01)
@w('school',.95,7,2.0)
def _():
    W=mat('#F3DDB0',.7); box((0,.2,.6),(2.6,1,1.2),W,.02); box((0,.1,.85),(.95,1.15,1.7),mat('#E9C487',.7),.02); mesh([(-.6,-.55,1.7),(.6,-.55,1.7),(.6,.75,1.7),(-.6,.75,1.7),(0,-.55,2.2),(0,.75,2.2)],[(0,1,4),(3,2,5),(0,4,5,3),(1,2,5,4)],mat('#C9583C',.6)); [box((s*.86,.2,1.25),(.9,1.1,.12),mat('#C9583C',.6),.02) for s in(-1,1)]; plate([arch(.42,.75)],.06,mat('#1C7690',.4,coat=.4),(0,-.5,0),(pi/2,0,0),.01); clockface((0,-.5,1.3),.19,(pi/2,0,0)); [box((x,-.31,.65),(.26,.04,.4),mat('#8FD0E0',.1,coat=1),.01) for x in(-1.08,-.7,.7,1.08)]; cyl((0,.1,2.5),.02,.6,GOLD()); box((.18,.1,2.68),(.34,.02,.2),mat('#2E9E57',.6),.005)
@w('paper',.85)
def _(): plate([[(-.6,0),(.6,0),(.6,1.35),(.3,1.65),(-.6,1.65)]],.04,mat('#FFFFFF',.7),(0,0,0),(pi/2,0,0),.01); mesh([(.3,-.04,1.65),(.3,-.04,1.35),(.6,-.04,1.35)],[(0,1,2)],mat('#D5E3EA',.7)); [box((-.05-.1*(i==4),-.04,1.2-.22*i),(.8-.22*(i==4),.02,.06),mat('#6FA5C4',.7),.005) for i in range(5)]
@w('scissors',.95)
def _():
    S=mat('#DDE3E8',.12,1); R=mat('#D8443F',.3,coat=.8)
    for s in(-1,1): P=lambda x,z:(x*math.cos(.24*s)+(z-1.0)*math.sin(.24*s),1.0+(z-1.0)*math.cos(.24*s)-x*math.sin(.24*s)); plate([[P(-.09,.85),P(.09,.85),P(.1,1.3),P(.02*s,2.05),P(-.1,1.3)]],.03,S,(0,-.03*s,0),(pi/2,0,0),.008); a=P(0,.85); c=(a[0]*1-s*-.0,a[1]); q=P(s*-.08,.42); tor((q[0],0,q[1]),.25,.07,R,(pi/2,0,0)); curve([(P(0,.95)[0],0,P(0,.95)[1]),(P(0,.68)[0],0,P(0,.68)[1])],.075,R)
    cyl((0,-.06,1.0),.07,.1,GOLD(),(pi/2,0,0))
@w('map',.75)
def _():
    v=[];f=[]
    for i in range(5): x=-1.1+.55*i; y=.13*(1 if i%2 else -1); v+=[(x,y,.15),(x,y,1.45)]
    for i in range(4): f=[(0,1,2,3)]; mesh([v[2*i],v[2*i+2],v[2*i+3],v[2*i+1]],f,mat('#F3E6C4' if i%2 else '#E6D6AC',.8)).modifiers.new('t','SOLIDIFY').thickness=.02
    [ball((x,-.13,z),.16,mat('#7FBF74',.7),(1.4,.15,.8)) for x,z in((-.8,1.05),(.25,.55),(.8,1.1))]; curve([(-.95,-.16,.4),(-.5,-.03,.6),(-.1,-.17,.85),(.4,-.05,.95)],.025,mat('#3F8FC4',.5)); lathe(smoothprof([(0,.95),(.05,1.05),(.2,1.32),(.2,1.5),(.1,1.6),(0,1.62)]),mat('#E0344B',.2,coat=1),(.45,-.16,0)); ball((.45,-.33,1.42),.075,mat('#FFFFFF',.4))
@w('letter',.65)
def _(): box((0,0,.65),(1.8,.08,1.2),mat('#FBF6EA',.7),.03); plate([[(-.88,1.22),(.88,1.22),(0,.55)]],.03,mat('#E9DFC8',.7),(0,-.05,0),(pi/2,0,0),.012); plate([star(.15,.75,8)],.05,mat('#C9303F',.25,coat=1),(0,-.1,.62),(pi/2,0,0),.012)
@w('masjid',1.45,7.6,2.0)
def _(): domed((0,.4,0),1.0,'#F4EBDA','#1B8A5A')
@w('mushaf',.95)
def _(): quran()
@w('beads',.75)
def _(): beads([(.72*math.cos(q),0,.95+.62*math.sin(q)) for q in[-pi/2+2*pi*i/700 for i in range(700)]],.105,mat('#1F9C95',.15,coat=1),.205,GOLD()); ball((0,0,.2),.13,GOLD()); curve([(0,0,.1),(0,0,-.1),(0,0,-.3)],.075,GOLD(),taper=lambda t:.5+t)
def moon(R=1.0,r=.84,dx=.38,z=1.0):
    a0=math.atan2(math.sqrt(R*R-((R*R-r*r+dx*dx)/(2*dx))**2),(R*R-r*r+dx*dx)/(2*dx)); n=60; e0=math.atan2(R*math.sin(a0),R*math.cos(a0)-dx); out=[(R*math.cos(a0+(2*pi-2*a0)*i/n),R*math.sin(a0+(2*pi-2*a0)*i/n)) for i in range(n+1)]; inn=[(dx+r*math.cos(e0+(2*pi-2*e0)*i/n),r*math.sin(e0+(2*pi-2*e0)*i/n)) for i in range(n+1)]; plate([out+inn[::-1][1:-1]],.2,mat('#FFBE2E',.3,coat=.6),(0,0,z),(pi/2,-.4,0),.07)
@w('crescent',1.0)
def _(): moon()
@w('kaabah',.95,6.0,2.4)
def _(): kaaba((0,.2,0),1.15)
@w('light',.95)
def _(): plate([star(.95,.36,4)],.12,mat('#FFBE2E',.3,emit=.1),(0,0,.95),(pi/2,0,0),.05); [plate([star(r,.36,4)],.08,mat('#FFD25A',.3,emit=.1),(x,-.1,z),(pi/2,0,0),.03) for x,z,r in((.85,1.65,.3),(-.8,.35,.24))]
@w('shoe',.45)
def _():
    L=mat('#8A4B28',.35,coat=.6); soft([ball((-.55,0,.42),.36,L,(1,.85,1.1)),ball((-.15,0,.36),.34,L,(1.2,.85,.9)),ball((.3,0,.3),.32,L,(1.3,.9,.75)),ball((.62,0,.26),.27,L,(1.2,.95,.75))],.025,10,L); box((.05,0,.06),(1.75,.56,.12),mat('#3B2415',.6),.05); box((-.62,0,.02),(.45,.54,.16),mat('#3B2415',.6),.03); [curve([(-.05+.16*i,-.24,.62-.06*i),(.02+.16*i,0,.71-.06*i),(-.05+.16*i,.24,.62-.06*i)],.03,mat('#F3E6C8',.7)) for i in range(4)]; ball((-.52,0,.8),.22,mat('#2A1A12',.8),(1,.8,.12))
@w('ladder',1.05)
def _(): W=WOOD(); [curve([(s*.42,.0,0),(s*.4,.15,1.0),(s*.36,.3,2.1)],.065,W) for s in(-1,1)]; [cyl((0,.03+.13*i*.4,.3+.38*i),.05,.84-.02*i,W,(0,pi/2,0)) for i in range(5)]
@w('tree',1.15,5.8)
def _(): tree((0,0,0),1.15,0,n=34,seed=3)
@w('flower',.95)
def _():
    curve([(0,0,0),(.05,0,.6),(0,0,1.2)],.05,LEAF(1)); [ball((s*.28,0,.55+.12*s),.24,LEAF(0),(1.5,.6,.3)).__setattr__('rotation_euler',(0,-s*.5,0)) for s in(-1,1)]
    for i in range(6): a=2*pi*i/6; o=ball((.36*math.cos(a),-.05,1.35+.36*math.sin(a)),.27,mat('#F08DB4',.45),(1.15,.4,.85)); o.rotation_euler=(0,-a,0)
    ball((0,-.13,1.35),.22,mat('#F6D256',.6,bump=.4,scale=20),(1,.7,1))
@w('sun',.95)
def _(): ball((0,0,.95),.55,mat('#FFC01F',.4,emit=.1)); [plate([[(-.12,.68),(.12,.68),(0,1.02)]],.1,mat('#FF9F12',.4,emit=.1),(0,0,.95),(pi/2,2*pi*i/12,0),.03) for i in range(12)]
def cloud(z=.75,c='#FFFFFF'): m=mat(c,.8,emit=.06); soft([ball((x,0,z+dz),r,m) for x,dz,r in((-.62,-.05,.34),(-.2,.2,.45),(.28,.12,.42),(.66,-.08,.32),(0,-.14,.36),(.35,-.18,.3),(-.35,-.18,.3))],.03,6,m)
@w('cloud',.8)
def _(): cloud()
@w('rain',.75)
def _(): cloud(1.2,'#C9D8E4'); [lathe([(r*.16,h*.17) for r,h in smoothprof([(0,1.75),(.05,1.62),(.3,1.15),(.56,.72),(.6,.45),(.42,.14),(0,.02)])],mat('#3FA9E8',.05,coat=1),(x,-.05,z)) for x,z in((-.5,.38),(-.02,.2),(.45,.4),(-.25,-.08),(.25,-.1))]
@w('star',.9)
def _(): plate([star(.95,.5,5)],.18,mat('#FFB80F',.25,coat=.8),(0,0,.9),(pi/2,0,0),.1)
@w('mountain',.75,6,2.0)
def _(): mountain((0,.4,0),.95,'#7E8FA6',5,1.75); mountain((-.95,.9,-.05),.75,'#93A3B8',9,1.3); lathe([(0,1.86),(.18,1.62),(.3,1.42),(.2,1.45),(0,1.5)],mat('#FFFFFF',.7),(0,.4,.05),mod=lambda a:1+.3*math.sin(a*5)); cyl((0,.3,-.02),1.65,.08,mat('#86BF66',.95))
@w('fire',.85)
def _():
    for r,h,c,e,y,b in((.55,1.85,'#F0461E',.5,.05,.18),(.4,1.35,'#FF8A1F',.8,-.16,-.12),(.24,.85,'#FFD84A',1.2,-.34,.05)): o=lathe([(q*r,z*h) for q,z in smoothprof([(0,0),(.7,.04),(1,.24),(.8,.48),(.42,.72),(.12,.93),(0,1)])],mat(c,.4,emit=e),(0,y,.12)); [setattr(v.co,'x',v.co.x+b*math.sin(v.co.z/h*3.0)) for v in o.data.vertices]
    [cyl((0,0,.1),.1,1.35,mat('#6B4326',.9,bump=.4,scale=10),(pi/2,0,a+pi/2)) for a in(.35,-.35)]
@w('camel',.95,6.2)
def _():
    B=mat('#D9A968',.8); P,H=beast(B,B,.85,.62,.36,(.75,.95),.2,legw=.085); P+=[ball((-.02,.1,1.42),.27,B,(1,.8,1.05)),ball((H[0]+.2,-.02,H[1]-.06),.15,B,(1.25,.85,.8))]; soft(P,.028,7,B); hoof(.62,'#8A6236',.08,.1); eyes(H[0]+.1,-.17,H[1]+.06,.035,.0); [ball((H[0]-.08,-.0+k*.14,H[1]+.18),.06,B,(.7,.6,1.3)) for k in(-1,1)]; box((-.02,.1,1.3),(.62,.84,.1),mat('#B3263A',.8),.04); curve([(-.62,.1,1.15),(-.82,.1,.95),(-.86,.1,.7)],.035,B)
@w('cat',.85)
def _():
    B=mat('#F0A552',.8); C=mat('#FFF1DA',.8); soft([ball((0,.15,.5),.5,B,(1,.9,1.05)),ball((0,.05,.95),.3,B),ball((0,0,1.25),.45,B,(1.12,.9,.92)),ball((-.25,-.2,.12),.15,B,(1,1.4,.8)),ball((.25,-.2,.12),.15,B,(1,1.4,.8))],.028,7,B); [mesh([(s*.42,-.05,1.5),(s*.12,-.05,1.6),(s*.27,.15,1.5),(s*.34,.0,1.95)],[(0,1,3),(1,2,3),(2,0,3)],B,False,.02) for s in(-1,1)]; ball((0,-.3,.55),.3,C,(.9,.35,1.05)); ball((0,-.38,1.13),.16,C,(1.2,.5,.75)); ball((0,-.47,1.2),.045,mat('#E2557A',.4)); eyes(0,-.4,1.32,.075,.19); curve([(.42,.3,.3),(.8,.25,.4),(.85,.2,.85),(.7,.2,1.1)],.085,B); [curve([(s*.18,-.44,1.12+.05*k),(s*.55,-.42,1.12+.12*k)],.01,mat('#7A5A3A',.6)) for s in(-1,1) for k in(-1,1)]
@w('horse',1.0,6.2)
def _():
    B=mat('#8A4F2C',.6,coat=.2); D=mat('#2E1B12',.8); P,H=beast(B,B,.8,.62,.36,(.55,.95),.2,legw=.09); P+=[ball((H[0]+.13+.09*i,-.02,H[1]-.06-.055*i),.15-.012*i,B) for i in range(4)]; soft(P,.026,7,B); hoof(.62,'#2E1B12',.1,.105); ball((H[0]+.1,-.17,H[1]+.06),.04,mat('#120D0A',.1,coat=1)); [ball((H[0]-.05,k*.1,H[1]+.22),.07,B,(.6,.6,1.6)) for k in(-1,1)]; [ball((.42+.1*i*.75,.05,1.2+.1*i),.12,D,(.7,.6,1.2)) for i in range(6)]; curve([(-.6,.1,1.2),(-.9,.1,1.1),(-.95,.1,.6)],.12,D,taper=lambda t:.6+.8*math.sin(pi*t))
@w('cow',.9,5.8)
def _():
    B=mat('#FBF8F2',.7); K=mat('#2B2420',.7); P,H=beast(B,B,.6,.68,.44,(.5,.72),.27,legw=.12); soft(P,.03,7,B); hoof(.68,'#2B2420',.1,.135); [ball((x,-.3,z),r,K,(1.2,.35,1)) for x,z,r in((-.35,1.0,.2),(.2,.75,.17),(-.62,.72,.13))]; ball((H[0]+.12,-.12,H[1]-.14),.2,mat('#F2B3B0',.6),(1.15,.9,.75)); eyes(H[0]+.02,-.24,H[1]+.06,.045,.11); [ball((H[0]+k*.27,-.02,H[1]+.12),.1,K,(1.4,.5,.75)) for k in(-1,1)]; [curve([(H[0]+k*.13,0,H[1]+.22),(H[0]+k*.24,0,H[1]+.34),(H[0]+k*.2,0,H[1]+.46)],.045,mat('#E9D9B4',.5),taper=lambda t:1.2-t) for k in(-1,1)]; curve([(-.75,.1,1.05),(-.98,.1,.9),(-.98,.1,.5)],.035,B); ball((-.98,.1,.45),.09,K)
@w('sheep',.85)
def _():
    W=mat('#FBF7EE',.95,bump=.5,scale=14); D=mat('#4A3D35',.7); random.seed(5)
    ball((0,.1,.85),.55,W,(1.05,.75,.75))
    for i in range(46): a=random.random()*6.3; b=math.acos(1-2*random.random()); ball((.58*math.cos(a)*math.sin(b),.1+.4*math.sin(a)*math.sin(b),.85+.4*math.cos(b)),.22,W)
    ball((.62,-.18,1.05),.27,D,(.9,.95,1.1)); ball((.55,-.1,1.32),.2,W); [ball((.62+k*.27,-.12,1.12),.1,D,(1.4,.6,.7)) for k in(-1,1)]; [ (ball((.62+k*.1,-.42,1.1),.05,mat('#FFFFFF',.2)),ball((.63+k*.1,-.46,1.1),.028,mat('#111111',.1))) for k in(-1,1)]; [cyl((x,.1+y,.22),.08,.46,D) for x in(-.35,.35) for y in(-.2,.2)]
@w('bee',.85)
def _():
    Y=mat('#F6C52E',.5); K=mat('#2B2018',.5); [ball((-.55+.22*i,0,.8+.02*math.sin(i)),.4*math.sin(pi*(i+1.2)/7.4)**.6+.03,Y if i%2==0 else K,(.62,1,1)) for i in range(6)]; ball((.72,-.05,.88),.32,Y); [ (ball((.8+k*.0,-.05-.0,.95),.001,K)) for k in(0,)]; ball((.86,-.28,.95),.065,mat('#120D0A',.1,coat=1)); ball((.98,-.1,.95),.05,mat('#120D0A',.1,coat=1)); [curve([(.78+.06*k,-.05,1.15),(.85+.12*k,-.08,1.4),(1.0+.12*k,-.1,1.48)],.02,K) for k in(0,1)]; [ball((x,.05,1.38),.36,mat('#DDF1FB',.08,trans=.6),(.62,.18,1.1)).__setattr__('rotation_euler',(0,a,0)) for x,a in((-.12,-.35),(.2,.25))]; o=lathe([(0,0),(.07,0),(0,.24)],K); o.rotation_euler=(0,-pi/2,0); o.location=(-.74,0,.8)
@w('lion',.9)
def _():
    B=mat('#E8B04F',.75); M_=mat('#A85C22',.85,bump=.5,scale=10); soft([ball((0,.3,.5),.46,B,(1,1,1.05)),ball((-.24,-.12,.13),.16,B,(1,1.5,.8)),ball((.24,-.12,.13),.16,B,(1,1.5,.8)),ball((0,.15,.8),.32,B)],.03,7,B)
    for k in range(2): [ball(((.56-.1*k)*math.cos(a),.12-.12*k,1.2+(.56-.1*k)*math.sin(a)),.2,M_) for a in[2*pi*i/13+.2*k for i in range(13)]]
    ball((0,-.02,1.2),.44,B,(1,.8,.95)); ball((0,-.36,1.06),.17,mat('#FFF1DA',.8),(1.25,.6,.8)); ball((0,-.47,1.15),.07,mat('#4A2A18',.4),(1.3,.7,.8)); eyes(0,-.36,1.3,.065,.18); [ball((s*.36,-.0,1.6),.13,B) for s in(-1,1)]; curve([(.4,.5,.35),(.8,.45,.45),(.9,.4,.9)],.05,B); ball((.9,.4,1.0),.13,M_)
@w('fish',.7)
def _():
    F=mat('#F28A2E',.25,coat=.9); lathe(smoothprof([(0,-.85),(.2,-.6),(.42,-.15),(.4,.3),(.18,.65),(.1,.75)]),F,(0,0,0)).rotation_euler=(0,-pi/2,0); o=bpy.context.collection.objects[-1]; o.scale=(1,.62,1); o.location=(0,0,.75)
    plate([[(0,0),(.5,.42),(.38,0),(.5,-.42)]],.06,mat('#FFB04D',.35,coat=.6),(-.98,0,.75),(pi/2,0,0),.02).scale=(-1,1,1); bpy.context.collection.objects[-1].location=(-.62,0,.75); plate([[(-.35,0),(.25,0),(-.1,.36),(-.35,.3)]],.05,mat('#FFB04D',.35,coat=.6),(0,0,1.12),(pi/2,0,0),.015); [tor((x,0,.75),r,.028,mat('#FFF3E0',.4),(0,pi/2,0)).__setattr__('scale',(1,.62,1)) for x,r in((.32,.4),(-.08,.42))]; ball((.55,-.2,.86),.085,mat('#FFFFFF',.2)); ball((.57,-.26,.86),.05,mat('#111111',.1,coat=1)); [ball((x,0,z),r,mat('#CDEBF8',.05,trans=.8)) for x,z,r in((1.05,1.1,.07),(1.18,1.32,.1),(1.0,1.5,.055))]
@w('garment',.95)
def _():
    G=mat('#FBFAF5',.9); plate([[(-.55,0),(.55,0),(.42,1.15),(.85,.72),(1.05,.92),(.5,1.75),(.2,1.85),(0,1.72),(-.2,1.85),(-.5,1.75),(-1.05,.92),(-.85,.72),(-.42,1.15)]],.22,G,(0,0,0),(pi/2,0,0),.09); curve([(-.2,-.2,1.86),(0,-.24,1.7),(.2,-.2,1.86)],.03,mat('#17788F',.5)); [ball((0,-.22,1.55-.2*i),.035,GOLD()) for i in range(4)]; curve([(0,-.2,1.7),(0,-.21,1.3),(0,-.21,.85)],.012,mat('#C9D8DE',.6))
@w('car',.65,5.8)
def _():
    R=mat('#D8383B',.2,coat=1); box((0,.1,.55),(2.1,.95,.5),R,.18); box((-.08,.1,.95),(1.15,.85,.5),R,.2); [box((x,-.33,.98),(.42,.04,.28),mat('#BFE6F5',.05,coat=1),.05) for x in(-.33,.18)]; box((.5,.1,.97),(.05,.68,.28),mat('#BFE6F5',.05,coat=1),.02); [ (cyl((x,.1+k*.45,.3),.27,.2,mat('#1E2226',.7),(pi/2,0,0),bev=.05),cyl((x,.1+k*.56,.3),.14,.03,mat('#DDE3E8',.2,1),(pi/2,0,0))) for x in(-.62,.62) for k in(-1,1)]; ball((1.03,-.2,.6),.1,mat('#FFF3B8',.2,emit=.6),(.5,1,1)); box((-.08,-.39,.6),(.18,.03,.04),mat('#DDE3E8',.2,1),.01)
@w('money',.7)
def _(): O['pouch']()
@w('basket',.75)
def _():
    B=mat('#C98F4A',.85,bump=.3,scale=20); lathe([(.55,.02),(.9,.85),(.86,.85),(.5,.06),(0,.05)],B); [tor((0,0,.12+.14*i),.585+.058*i,.05,mat('#D9A35C' if i%2 else '#B57B38',.85)) for i in range(6)]; tor((0,0,.88),.9,.07,B); curve([(-.88,0,.85),(-.75,0,1.5),(0,0,1.85),(.75,0,1.5),(.88,0,.85)],.055,B); [ball((x,y,.9),.26,mat(c,.25,coat=1)) for x,y,c in((-.35,-.2,'#D8302F'),(.25,-.3,'#F28A1F'),(.05,.3,'#7FB547'),(.5,.15,'#D8302F'),(-.5,.25,'#F6CF3A'))]
@w('orange',.75)
def _(): ball((0,0,.75),.75,mat('#F58A1E',.45,coat=.4,bump=.25,scale=40)); ball((0,-.05,1.49),.07,mat('#6B8F3A',.7),(1,1,.4)); ball((.28,0,1.55),.22,LEAF(0),(1.5,.7,.25)).rotation_euler=(0,-.3,0)
@w('ring',.95)
def _(): tor((0,0,.75),.62,.1,GOLD(),(pi/2,0,0)); lathe(smoothprof([(0,-.3),(.3,.02),(.24,.17),(0,.17)]),mat('#36B5DA',.03,coat=1),(0,0,1.62),n=8); [cyl((k*.17,-.05,1.42),.03,.28,GOLD()) for k in(-1,1)]
@w('watermelon',.6)
def _():
    A=[(-1.05,1.15),(1.05,1.15)]+[(1.05*math.cos(t),1.15+1.05*math.sin(t)) for t in[-pi*i/30 for i in range(1,30)]]; f=lambda k:[(x*k,1.15+(y-1.15)*k) for x,y in A]
    plate([f(1.0)],.34,mat('#2E8B45',.4,coat=.6),(0,0,0),(pi/2,0,0),.02); plate([f(.92)],.37,mat('#EAF6D2',.5),(0,0,0),(pi/2,0,0),.02); plate([f(.85)],.4,mat('#EC4657',.35,coat=.4),(0,0,0),(pi/2,0,0),.02); [ball((x,-.23,z),.05,mat('#1E1512',.2,coat=1),(.7,.5,1.2)) for x,z in((-.55,.9),(-.2,.95),(.2,.95),(.55,.9),(-.36,.62),(0,.66),(.36,.62),(-.15,.4),(.17,.4))]
@w('carrot',.85)
def _():
    lathe(smoothprof([(0,-.05),(.1,.1),(.24,.6),(.34,1.05),(.3,1.25),(0,1.3)]),mat('#F2842B',.45,coat=.3)); [tor((0,0,z),r,.014,mat('#D96F1E',.6)) for z,r in((.35,.175),(.6,.247),(.85,.31),(1.05,.345))]; [curve([(0,0,1.25),(x*.5,y,1.55),(x,y,1.9)],.055,LEAF(i),taper=lambda t:1.2-.5*t) for i,(x,y) in enumerate(((-.35,0),(-.12,.1),(.12,-.1),(.35,0),(0,0)))]
if __name__=='__main__':
    import os,traceback; os.makedirs('/tmp/qz/b3/w',exist_ok=True); q='-hq' in sys.argv
    subj.studio=food.studio=less.studio=lambda bg,**k:None if 0 else None
    for m in(subj,less,food): m.studio=lambda *a,**k:None; m.sweep=lambda *a,**k:None; m.cam=lambda *a,**k:None; m.std=lambda *a,**k:None
    for k,(f,z,d,h,lens) in X.items():
        if [a for a in sys.argv[1:] if a in X] and k not in sys.argv: continue
        reset(); random.seed(1)
        try:
            f(); [bpy.data.objects.remove(o) for o in list(bpy.data.objects) if o.type in('CAMERA','LIGHT') and not(o.type=='LIGHT' and o.data.type=='POINT')]
            world('#DCE8F2',.75); light('AREA',(-3.2,-4,5),430,2.4,'#FFF3E0',(0,0,z)); light('AREA',(4,-2.6,2.6),130,3,'#D8E8FF',(0,0,z)); light('AREA',(1.2,3,4),190,1.6,'#FFFFFF',(0,0,z))
            # frame the object itself
            bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get(); C=[]
            for o in bpy.data.objects:
                if o.type in('MESH','CURVE') and not o.hide_render: C+=[o.matrix_world@Vector(c) for c in o.evaluated_get(dg).bound_box]
            lo=[min(c[i] for c in C) for i in range(3)]; hi=[max(c[i] for c in C) for i in range(3)]; c=[(a+b)/2 for a,b in zip(lo,hi)]; R=max(hi[0]-lo[0],(hi[2]-lo[2])*1.03)/2*1.08
            D=R*2*62/36+.6*(hi[1]-lo[1])*.5; lib_cam=__import__('lib').cam; lib_cam((c[0]-.12*D,c[1]-D*1.0,c[2]+.24*D),c,60)
            from PIL import Image
            render('/tmp/qz/b3/_p.png',90,90,2,transp=True); b=Image.open('/tmp/qz/b3/_p.png').getchannel('A').point(lambda v:255 if v>40 else 0).getbbox(); C=bpy.context.scene.camera.data; e=max(b[2]-b[0],b[3]-b[1])/90*1.07; C.shift_x=((b[0]+b[2])/2-45)/90; C.shift_y=-((b[1]+b[3])/2-45)/90; C.shift_x/=e; C.shift_y/=e; C.lens/=e
            render(f'/tmp/qz/b3/w/{k}.png',*((288,288,20) if q else (180,180,14)),transp=True)
        except Exception: print('FAIL',k); traceback.print_exc()
