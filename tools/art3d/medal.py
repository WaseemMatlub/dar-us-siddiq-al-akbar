import sys; sys.path.insert(0,'/tmp/qz/b3')
from subj import *
def text(s,size,z,m,y=0,ex=.05):
    c=bpy.data.curves.new('t','FONT'); c.body=s; c.size=size; c.align_x='CENTER'; c.align_y='CENTER'; c.extrude=ex; c.bevel_depth=.014; c.bevel_resolution=3; c.space_character=.94
    try: c.font=bpy.data.fonts.load(FONT)
    except Exception as e: print(e)
    o=bpy.data.objects.new('t',c); bpy.context.collection.objects.link(o); o.location=(0,y,z); c.materials.append(m); return o
import glob
FONT=(glob.glob('/usr/share/fonts/**/Poppins-Bold.ttf',recursive=True)+glob.glob('/usr/share/fonts/**/*Sans-Bold.ttf',recursive=True)+glob.glob('/usr/share/fonts/**/*Bold*.ttf',recursive=True))[0]
rect=lambda x,y,w,h:[(x-w/2,y-h/2),(x+w/2,y-h/2),(x+w/2,y+h/2),(x-w/2,y+h/2)]
def body(en):
    G=mat('#E6B144',.2,1); G2=mat('#C98A2B',.32,1)
    plate([star(1.28,.9,16)],.16,G2,(0,0,-.12),bev=.05); plate([star(1.2,.8,8)],.12,G,(0,0,.0),bev=.05)
    lathe(smoothprof([(.85,.08),(.87,.2),(.94,.25),(1.0,.19),(1.02,.06)]),G); cyl((0,0,.08),.88,.1,mat(en,.2,coat=1),bev=.01,v=96)
    for i in range(32): a=2*pi*i/32; ball((.79*math.cos(a),.79*math.sin(a),.145),.03,G)
    return G
Z=.19
def e_book(G,y=-.04,s=1):
    for k in(-1,1):
        P=[(k*.03*s,y-.22*s)]+[(k*(.03+.47*t)*s,y+(-.22-.07*math.sin(t*pi))*s*1) for t in[i/12 for i in range(1,13)]]+[(k*(.5-.47*t)*s,y+(.26+.07*math.sin((1-t)*pi))*s) for t in[i/12 for i in range(0,13)]]
        plate([P],.06,mat('#FFF3D6',.35),(0,0,Z+.01),bev=.015)
        for j in range(3): curve([(k*.1*s,y+(.14-.13*j)*s,Z+.06),(k*.26*s,y+(.17-.13*j)*s,Z+.06),(k*.43*s,y+(.15-.13*j)*s,Z+.06)],.012*s,G)
    plate([rect(0,y-.3*s,1.1*s,.07*s)],.05,G,(0,0,Z-.01),bev=.015)
def m_first(): G=body('#17788F'); e_book(G)
def m_seven(): G=body('#D2673A'); text('7',1.15,Z,mat('#FFF3D6',.3),0)
def m_thirty(): G=body('#214E8C'); text('30',.92,Z,mat('#FFF3D6',.3),0)
def m_salawat():
    G=body('#1B7A52'); plate([[(-.34,-.4),(.34,-.4),(.34,-.12),(-.34,-.12)],[(-.09,-.36),(.09,-.36),(.09,-.22),(0,-.16),(-.09,-.22)]],.08,G,(0,0,Z)); 
    D=[(-.3,-.1)]+[(x,y) for x,y in[(-.36,.05),(-.31,.2),(-.18,.32),(-.05,.4),(0,.5),(.05,.4),(.18,.32),(.31,.2),(.36,.05),(.3,-.1)]]; plate([D],.1,G,(0,0,Z),bev=.03); ball((0,.56,Z),.035,G)
    for k in(-1,1): plate([[(k*.5-.06,-.4),(k*.5+.06,-.4),(k*.5+.045,.2),(k*.5,.36),(k*.5-.045,.2)]],.08,G,(0,0,Z))
def m_dhikr():
    G=body('#5B3E8E'); T=[(.42*math.cos(q),.1+.4*math.sin(q),Z+.03) for q in[-pi/2+.0001+2*pi*i/400 for i in range(400)]]; beads(T,.062,G,.128); ball((0,-.36,Z+.04),.075,mat('#FFF3D6',.3)); curve([(0,-.4,Z+.03),(0,-.5,Z+.03),(0,-.62,Z+.03)],.045,G,taper=lambda t:.5+t)
def m_story():
    G=body('#A8433F'); plate([rect(0,0,.66,.62)],.05,mat('#FFF3D6',.4),(0,0,Z))
    for k in(-1,1): cyl((0,k*.36,Z+.03),.085,.86,G,(0,pi/2,0)); [ball((q*.46,k*.36,Z+.03),.09,G) for q in(-1,1)]
    for j in range(3): curve([(-.22,.15-.15*j,Z+.035),(0,.15-.15*j,Z+.035),(.1,.15-.15*j,Z+.035),(.22 if j<2 else .05,.15-.15*j,Z+.035)],.016,G)
def m_guide():
    G=body('#1F7F95'); pts=[(-.36,0),(.3,.33),(.3,-.33)]
    for a,b in((0,1),(0,2)): curve([(*pts[a],Z),(*pts[b],Z)],.05,G)
    for q in pts: ball((*q,Z+.03),.155,G,(1,1,.7))
def m_reciter(): 
    G=body('#0F5F48'); e_book(G,.1,.92); 
    for k in(-1,1): curve([(-k*.36,-.5,Z),(0,-.3,Z+.01*k),(k*.3,-.17,Z)],.05,G)
def m_subject(): G=body('#214E8C'); plate([star(.6,.5,5)],.12,mat('#FFF3D6',.3),(0,0,Z),bev=.04)
def m_student():
    G=body('#C2872B'); W=mat('#FFF3D6',.4)
    for y,w,c,x in((-.3,.86,'#1F7F95',0),(-.08,.76,'#A8433F',.04),(.14,.8,'#214E8C',-.03)): plate([rect(x,y,w,.19)],.1,mat(c,.25,coat=1),(0,0,Z),bev=.02); plate([rect(x+.06,y,w-.14,.1)],.12,W,(0,0,Z+.012),bev=.01)
    plate([star(.14,.5,5,0,.4)],.08,mat('#FFF3D6',.3),(0,0,Z),bev=.02)
def m_firm():
    G=body('#8A3F63'); plate([rect(0,-.44,.96,.1)],.08,G,(0,0,Z)); plate([rect(0,-.34,.8,.07)],.08,G,(0,0,Z)); plate([rect(0,.3,.84,.09)],.08,G,(0,0,Z)); plate([[(-.46,.36),(.46,.36),(0,.62)]],.08,G,(0,0,Z))
    for x in(-.3,0,.3): plate([rect(x,-.02,.13,.54)],.1,mat('#FFF3D6',.35),(0,0,Z),bev=.025)
def m_cards():
    G=body('#3C7F3E'); 
    for i,(a,c) in enumerate(((.28,'#E6B144'),(.02,'#F3D48A'),(-.24,'#FFF7E2'))): plate([rect(0,0,.52,.7)],.04,mat(c,.35),(.16-.16*i,0,Z+.045*i),(0,0,-a),bev=.02)
    plate([star(.15,.72,8)],.04,mat('#1F7F95',.3,coat=1),(-.16,0,Z+.13),(0,0,.24),bev=.008)
MED=dict(first=m_first,seven=m_seven,thirty=m_thirty,salawat=m_salawat,dhikr=m_dhikr,story=m_story,guide=m_guide,reciter=m_reciter,subject=m_subject,student=m_student,firm=m_firm,cards=m_cards)
import time
q='-hq' in sys.argv
for k in [x for x in sys.argv[1:] if x in MED] or list(MED):
    t=time.time(); reset()
    try:
        MED[k](); world('#BFD3E6',.75); light('AREA',(-2.6,3.4,4.6),330,2.2,'#FFF4E0',(0,0,0)); light('AREA',(3.2,-2,4),110,3,'#D6E6FF',(0,0,0)); light('AREA',(0,-4,1.5),60,2,'#FFFFFF',(0,0,0)); cam((0,-.9,7.2),(0,0,0),92)
        render(f'/tmp/qz/b3/m_{k}.png',*((280,280,56) if q else (190,190,20)),transp=True); print(k,round(time.time()-t),'s',flush=True)
    except Exception: import traceback; traceback.print_exc()
