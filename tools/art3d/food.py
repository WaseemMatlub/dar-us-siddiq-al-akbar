import sys; sys.path.insert(0,'/tmp/qz/b3')
from less import *
def bowl(p,s,c='#17788F'): lathe([(r*s,h*s) for r,h in smoothprof([(0,.02),(.38,.02),(.44,.06),(.8,.32),(.98,.62),(1.0,.66),(.95,.66),(.74,.36),(.4,.14),(0,.1)])],mat(c,.15,coat=1),p); tor((p[0],p[1],p[2]+.66*s),.98*s,.018*s,GOLD())
def fill(p,s,h,c,r=.5,**k): return cyl((p[0],p[1],p[2]+h*s),(.93 if h>.55 else .84)*s,.03*s,mat(c,r,**k),bev=.01)
def date(x,y,z,s=.12,a=None): o=ball((x,y,z),s,mat(random.choice(['#5A2A12','#6B3416','#85431C']),.25,coat=.7),(1.6,1,1)); o.rotation_euler=(random.uniform(-.25,.25),random.uniform(-.3,.3),random.random()*6 if a is None else a); return o
def board(): cyl((0,.05,.05),1.75,.1,WOOD(),bev=.04,v=96)
def cam1(z=.35): cam((0,-5.9,3.6),(0,.0,z),64)
def f_talbinah(): studio(C5); bowl((-.1,.1,0),1.15); fill((-.1,.1,0),1.15,.58,'#F1E0C0',.4); [date(-.1+.33*math.cos(a),.1+.3*math.sin(a),.72,.11) for a in(0,1.3,2.6,3.9,5.1)]; curve([(-.7,.1,.7),(-.45,.25,.705),(-.1,.12,.705),(.2,.28,.705),(.5,.1,.7)],.028,mat('#E09A22',.05,trans=.3)); curve([(1.0,-.55,.08),(1.35,-.75,.08),(1.75,-.9,.1)],.04,GOLD()); ball((.88,-.5,.08),.17,GOLD(),(1.3,1,.4)); cam1()
def f_tharid():
    studio(C2); lathe(smoothprof([(0,.03),(.7,.03),(1.1,.14),(1.6,.34),(1.68,.38),(1.58,.38),(1.0,.2),(0,.14)]),mat('#17788F',.15,coat=1),(0,.05,0)); tor((0,.05,.38),1.63,.022,GOLD()); fill((0,.05,-.33),1.5,.42,'#B9682A',.15,coat=.6)
    for i in range(24): a=random.random()*6.3; r=random.random()**.5*1.15; o=box((r*math.cos(a),.05+r*math.sin(a),.36),(.32,.26,.05),mat(['#E3B36B','#D9A152'][i%2],.85,bump=.3,scale=12),.03,(random.uniform(-.4,.4),random.uniform(-.4,.4),a))
    for i in range(7): a=i*2.4; r=.16*math.sqrt(i); ball((r*math.cos(a),.05+r*math.sin(a),.52+.05*(i%2)),.21,mat(['#6E3A1E','#7F4726'][i%2],.6,bump=.6,scale=6),(1.2,.95,.8))
    for i in range(7): a=i*.9+.3; cyl((.85*math.cos(a),.05+.8*math.sin(a),.46),.12,.1,mat('#E8822A',.4,coat=.3),(.3,.2,a))
    [ball((random.uniform(-.9,.9),random.uniform(-.8,.9),.6),.035,LEAF(i),(1.6,1,.4)) for i in range(16)]; cam1(.3)
def f_qitha():
    studio(C4); lathe(smoothprof([(0,.03),(.8,.03),(1.35,.14),(1.45,.2),(1.36,.2),(.8,.1),(0,.09)]),mat('#F7F1E4',.2,coat=1),(0,.05,0))
    for i in range(9): x=-.95+.2*i; o=cyl((x,.42+.05*math.sin(i),.3),.27,.075,mat('#2E7A45',.35,coat=.4),(1.1,0,.25)); 
    for i in range(9): x=-.95+.2*i; o=cyl((x,.42+.05*math.sin(i)-.0,.3),.24,.083,mat('#D8EDB4',.4,coat=.4),(1.1,0,.25))
    [date(-.75+.3*i,-.4+.12*(i%2),.22,.15,.4) for i in range(6)]; [date(-.55+.3*i,-.32,.42,.15,-.3) for i in range(4)]; cam1(.15)
def f_melon():
    studio(C7); bowl((0,.1,0),1.2,'#F7F1E4'); random.seed(3)
    for i in range(34): a=random.random()*6.3; r=random.random()**.5*.85; box((r*math.cos(a),.1+r*math.sin(a),.72+.32*(1-r/.85)+random.random()*.06),(.24,.24,.24),mat(['#F79A5B','#F9AE74','#E85A5A'][i%3],.25,coat=.5),.04,(random.random(),random.random(),a))
    for i in range(9): a=i*2.4; r=.24*math.sqrt(i); date(r*math.cos(a),.1+r*math.sin(a),1.12-.3*r,.12)
    cam1(.55)
def f_gourd():
    studio(C5); bowl((-.35,.1,0),1.2,'#A8433F'); fill((-.35,.1,0),1.2,.56,'#C9702A',.12,coat=.7)
    for i in range(9): a=i*2.4; r=.26*math.sqrt(i); box((-.35+r*math.cos(a),.1+r*math.sin(a),.72),(.27,.25,.2),mat(['#F2A83B','#F0B654'][i%2],.4,coat=.3),.05,(random.random()*.5,random.random()*.5,a))
    for i in range(5): a=i*1.3+.6; ball((-.35+.6*math.cos(a),.1+.55*math.sin(a),.72),.15,mat('#6E3A1E',.6,bump=.6,scale=6),(1.2,1,.8))
    P=(1.45,.25,.0); G=mat('#6FA544',.45,coat=.4); lathe(smoothprof([(0,0),(.3,.03),(.42,.25),(.36,.5),(.2,.7),(.17,.95),(.1,1.08),(0,1.1)]),G,P,mod=lambda a:1+.05*math.cos(a*8)); curve([(P[0],P[1],1.05),(P[0]+.03,P[1],1.2),(P[0]+.12,P[1],1.28)],.04,mat('#7A5A30',.8)); cam1(.5)
def f_hays():
    studio(C2); lathe(smoothprof([(0,.03),(.8,.03),(1.35,.14),(1.45,.2),(1.36,.2),(.8,.1),(0,.09)]),mat('#17788F',.15,coat=1),(0,.05,0)); tor((0,.05,.2),1.41,.02,GOLD()); M=mat('#7A4526',.7,bump=.6,scale=9); pts=[(-.62,.45),(0,.55),(.62,.45),(-.8,-.05),(-.2,0),(.4,-.02),(.95,0),(-.5,-.5),(.1,-.52),(.68,-.48)]
    for i,(x,y) in enumerate(pts): ball((x,.05+y,.34),.25,M); [ball((x+random.uniform(-.14,.14),.05+y+random.uniform(-.16,.05),.56),.025,mat('#FBF3DC',.7),(1.4,1,.6)) for _ in range(5)]
    cam1(.2)
def f_barley(): O['bread']()
def f_vinegar():
    studio(C1); board(); lathe(smoothprof([(0,-.07),(.8,-.06),(.95,0),(.8,.09),(.4,.13),(0,.13)]),mat('#E0A552',.8,bump=.5,scale=9),(-.45,.1,.18)); bowl((.95,-.45,.1),.42,'#F7F1E4'); fill((.95,-.45,.1),.42,.56,'#7A2A1A',.05,coat=1); lathe(smoothprof([(0,0),(.24,0),(.28,.05),(.28,.55),(.1,.8),(.085,1.05),(.12,1.08)]),mat('#C98A5A',.03,trans=.85),(1.05,.6,.1)); lathe(smoothprof([(0,.03),(.23,.04),(.25,.5),(0,.5)]),mat('#6B1F12',.05,trans=.3),(1.05,.6,.1)); cyl((1.05,.6,1.24),.09,.14,WOOD()); cam1(.4)
def f_olive():
    studio(C4); bowl((-.55,-.05,0),.85,'#F7F1E4'); fill((-.55,-.05,0),.85,.5,'#C9B42A',.04,trans=.3,coat=1); lathe(smoothprof([(0,0),(.36,0),(.4,.06),(.4,.8),(.14,1.15),(.11,1.5),(.16,1.54)]),mat('#DDEFD8',.03,trans=.92),(.95,.35,0)); lathe(smoothprof([(0,.04),(.35,.05),(.365,.72),(0,.72)]),mat('#B9A21E',.05,trans=.4),(.95,.35,0)); cyl((.95,.35,1.62),.11,.2,WOOD())
    [ball((x,y,.13),.13,mat(c,.25,coat=.8),(1.25,1,1)) for x,y,c in((.35,-.75,'#6E7F2A'),(.65,-.85,'#3B2A3A'),(.5,-.55,'#7F8F35'),(1.0,-.7,'#6E7F2A'))]; curve([(1.2,-.55,.05),(1.55,-.4,.12),(1.95,-.3,.2)],.02,mat('#7A5A30',.8)); [ball((1.35+.13*i,-.47+.09*(1 if i%2 else -1)+.05*i,.13+.02*i),.15,mat('#6B8F55',.6),(1.6,.5,.12)) for i in range(5)]; cam1(.5)
def f_nabidh():
    studio(C3); lathe(smoothprof([(0,0),(.42,0),(.48,.06),(.5,.9),(.36,1.15),(.34,1.4),(.44,1.5)]),mat('#F4FBFF',.02,trans=.96),(-.35,.25,0)); lathe(smoothprof([(0,.04),(.42,.05),(.46,.88),(0,.89)]),mat('#C98A4A',.04,trans=.65),(-.35,.25,0)); random.seed(2); [date(-.35+.2*math.cos(i*2),.2+.18*math.sin(i*2),.15+.1*(i%3),.1) for i in range(6)]
    lathe(smoothprof([(0,0),(.22,0),(.25,.05),(.3,.7),(.28,.7),(.23,.08),(0,.06)]),mat('#F4FBFF',.03,trans=.95),(.75,-.15,0)); lathe(smoothprof([(0,.07),(.23,.08),(.265,.52),(0,.52)]),mat('#C98A4A',.04,trans=.65),(.75,-.15,0)); [date(x,y,.1) for x,y in((.05,-.75),(.35,-.85),(-.3,-.8),(1.35,-.6))]; std(.65,6.4,2.4,60)
def f_milk():
    studio(C1); lathe(smoothprof([(0,0),(.36,0),(.42,.05),(.55,1.15),(.52,1.15),(.39,.1),(0,.08)]),mat('#F4FBFF',.03,trans=.95),(.55,-.05,0)); lathe(smoothprof([(0,.09),(.385,.1),(.485,.9),(0,.9)]),mat('#FEFCF6',.35),(.55,-.05,0)); W=mat('#F7F1E4',.2,coat=1); lathe(smoothprof([(0,0),(.4,0),(.55,.2),(.58,.55),(.4,.95),(.36,1.2),(.44,1.35),(.4,1.34)]),W,(-.75,.3,0)); curve([(-1.25,.3,1.05),(-1.62,.3,.95),(-1.6,.3,.45),(-1.28,.3,.3)],.05,W); tor((-.75,.3,.9),.42,.018,GOLD()); std(.68,6.4,2.4,60)
def f_iftar(): O['sweets']()
F=dict(talbinah=f_talbinah,tharid=f_tharid,qitha=f_qitha,melon=f_melon,gourd=f_gourd,hays=f_hays,barley=f_barley,vinegar=f_vinegar,olive=f_olive,nabidh=f_nabidh,milk=f_milk,iftar=f_iftar)
if __name__=='__main__':
    import os,traceback; os.makedirs('/tmp/qz/b3/f',exist_ok=True)
    for k,f in F.items():
        if [a for a in sys.argv[1:] if a in F] and k not in sys.argv: continue
        reset(); random.seed(1)
        try: f(); render(f'/tmp/qz/b3/f/{k}.png',*((720,416,40) if '-hq' in sys.argv else (380,220,16)))
        except Exception: print('FAIL',k); traceback.print_exc()
