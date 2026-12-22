# drawn dishes, seen from above, for the Prophetic Foods cards
import random,math,sys
from playwright.sync_api import sync_playwright
W,H=800,600; D=[]; R=random.Random(1); N=[0]
def rg(stops,cx=.4,cy=.35,r=.75):
    N[0]+=1; i=f"g{N[0]}"; D.append(f'<radialGradient id="{i}" cx="{cx}" cy="{cy}" r="{r}">'+''.join(f'<stop offset="{o}" stop-color="{c}"/>' for o,c in stops)+'</radialGradient>'); return f"url(#{i})"
def lg(stops,x2=0,y2=1):
    N[0]+=1; i=f"g{N[0]}"; D.append(f'<linearGradient id="{i}" x1="0" y1="0" x2="{x2}" y2="{y2}">'+''.join(f'<stop offset="{o}" stop-color="{c}"/>' for o,c in stops)+'</linearGradient>'); return f"url(#{i})"
def clip(shape):
    N[0]+=1; i=f"c{N[0]}"; D.append(f'<clipPath id="{i}">{shape}</clipPath>'); return i
def blob(cx,cy,r,j=.16,n=9,sq=1,rot=0):
    a0=R.random()*6; P=[]
    for k in range(n):
        a=a0+k*2*math.pi/n; q=r*(1+R.uniform(-j,j)); x,y=q*math.cos(a),q*sq*math.sin(a); c,s=math.cos(rot),math.sin(rot); P.append((cx+x*c-y*s,cy+x*s+y*c))
    d=f"M{(P[-1][0]+P[0][0])/2:.1f} {(P[-1][1]+P[0][1])/2:.1f}"
    for k in range(n): a,b=P[k],P[(k+1)%n]; d+=f"Q{a[0]:.1f} {a[1]:.1f} {(a[0]+b[0])/2:.1f} {(a[1]+b[1])/2:.1f}"
    return d+"Z"
def path(d,f,x=""): return f'<path d="{d}" fill="{f}" {x}/>'
def el(cx,cy,rx,ry,f,x=""): return f'<ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="{rx:.1f}" ry="{ry:.1f}" fill="{f}" {x}/>'
def bg(a,b,cloth=None):
    s=f'<rect width="{W}" height="{H}" fill="{rg([(0,a),(1,b)],.35,.3,.95)}"/>'
    if cloth:   # a folded linen under the dish
        c,l=cloth; s+=path("M-20 430Q180 380 330 470T560 620H-20Z",c)+''.join(f'<path d="M-20 {452+i*22}Q180 {402+i*22} 330 {492+i*22}T560 {642+i*22}" stroke="{l}" stroke-width="{3 if i%2 else 7}" fill="none" opacity=".55"/>' for i in range(5))
    return s
def sh(cx,cy,r,ry=None): return el(cx+14,cy+22,r*1.05,(ry or r)*1.05,rg([(0,"#3A2A18"),(.8,"#3A2A18"),(1,"#3A2A18")],.5,.5,.5),'opacity=".16"')+el(cx+7,cy+11,r*1.02,(ry or r)*1.02,"#3A2A18",'opacity=".12"')
def bowl(cx,cy,r,c,hi,dk,inner=.86):
    return sh(cx,cy,r)+el(cx,cy,r,r,lg([(0,hi),(.5,c),(1,dk)],1,1))+el(cx,cy,r*(inner+.05),r*(inner+.05),dk)+el(cx,cy,r*inner,r*inner,lg([(0,dk),(1,c)],1,1))+f'<path d="M{cx-r*.93:.0f} {cy-r*.1:.0f}A{r*.94:.0f} {r*.94:.0f} 0 0 1 {cx-r*.1:.0f} {cy-r*.93:.0f}" stroke="#fff" stroke-width="{r*.035:.0f}" stroke-linecap="round" fill="none" opacity=".55"/>'
def fill(cx,cy,r,c,l,d): return el(cx,cy,r,r,rg([(0,l),(.7,c),(1,d)],.42,.38,.62))
def date(x,y,L,a,c=0,cut=False):
    p=[("#A05A2C","#6B3216","#3C1A0B"),("#8A4522","#552510","#2C1207"),("#C07A3A","#8A4A1E","#54290F")][c%3]; w=L*.5
    s=f'<g transform="translate({x:.1f} {y:.1f}) rotate({a:.0f})">'+el(4,7,L,w,"#2A1608",'opacity=".28"')+path(f"M{-L} 0C{-L} {-w*1.1:.1f} {-L*.4:.1f} {-w*1.12:.1f} 0 {-w}C{L*.6:.1f} {-w*.98:.1f} {L} {-w*.7:.1f} {L} 0C{L} {w*.75:.1f} {L*.5:.1f} {w} 0 {w}C{-L*.5:.1f} {w*1.05:.1f} {-L} {w*.95:.1f} {-L} 0Z",rg([(0,p[0]),(.5,p[1]),(1,p[2])],.38,.25,.8))
    for k in range(5): yy=-w*.62+k*w*.3; s+=f'<path d="M{-L*R.uniform(.55,.8):.1f} {yy:.1f}q{L*.35:.1f} {R.uniform(-5,5):.1f} {L*.7:.1f} 0t{L*R.uniform(.4,.7):.1f} {R.uniform(-3,3):.1f}" stroke="{p[2]}" stroke-width="{max(1.2,L*.04):.1f}" fill="none" opacity=".5" stroke-linecap="round"/>'
    s+=f'<path d="M{-L*.62:.1f} {-w*.5:.1f}q{L*.4:.1f} {-w*.38:.1f} {L*.85:.1f} {-w*.12:.1f}" stroke="#F3C08C" stroke-width="{L*.1:.1f}" stroke-linecap="round" fill="none" opacity=".5"/>'+el(L*.93,0,L*.09,w*.24,"#D9A566")
    return s+'</g>'
def leaf(x,y,L,a,c="#4C8A3A",d="#2F6325"): return f'<g transform="translate({x:.0f} {y:.0f}) rotate({a:.0f})">'+path(f"M0 0Q{L*.45:.0f} {-L*.32:.0f} {L} 0Q{L*.45:.0f} {L*.32:.0f} 0 0Z",lg([(0,c),(1,d)]))+f'<path d="M{L*.08:.0f} 0H{L*.86:.0f}" stroke="#CFE3B0" stroke-width="{L*.03:.1f}" opacity=".7"/></g>'
def parsley(x,y,k=1): return ''.join(leaf(x,y,R.uniform(15,21)*k,a+R.uniform(-12,12),"#5E9E45","#34702A") for a in (-90,-25,-155,40,-215))
def meat(x,y,r):
    b=blob(x,y,r,.2,8,.8,R.random()*3); s=path(blob(x+4,y+9,r*1.05,.1,8,.8),"#2A1206",'opacity=".3"')+path(b,rg([(0,"#CB8050"),(.55,"#9A5230"),(1,"#5E2C17")],.35,.25,.85))
    i=clip(f'<path d="{b}"/>'); s+=f'<g clip-path="url(#{i})">'+''.join(f'<path d="M{x-r:.0f} {y-r*.6+k*r*.32:.0f}q{r*.6:.0f} {R.uniform(-9,9):.0f} {r:.0f} 0t{r:.0f} {R.uniform(-6,6):.0f}" stroke="{"#5A2812" if k%2 else "#D08A56"}" stroke-width="{r*.07:.1f}" fill="none" opacity=".45"/>' for k in range(1,5,2))+'</g>'
    return s+f'<path d="M{x-r*.5:.0f} {y-r*.38:.0f}q{r*.35:.0f} {-r*.25:.0f} {r*.75:.0f} {-r*.05:.0f}" stroke="#F0B98A" stroke-width="{r*.12:.1f}" stroke-linecap="round" fill="none" opacity=".6"/>'
def bread(x,y,r,sq=1,rot=0,j=.05,torn=False,dark=0):
    b=blob(x,y,r,j if not torn else .2,16 if not torn else 8,sq,rot); c=[("#F0D3A0","#D9A862","#A86F33"),("#D9B07A","#B07E45","#744A22")][dark]
    s=path(blob(x+6,y+12,r*1.01,.03,16,sq,rot),"#3A2410",'opacity=".26"')+path(b,rg([(0,c[0]),(.7,c[1]),(1,c[2])],.42,.36,.68)); i=clip(f'<path d="{b}"/>'); s+=f'<g clip-path="url(#{i})">'
    for _ in range(int(9+r*.16)):
        a,q=R.random()*6.3,r*math.sqrt(R.random())*.9; k=R.uniform(.035,.11)*r; s+=path(blob(x+q*math.cos(a),y+q*sq*math.sin(a),k,.3,7),c[2],f'opacity="{R.uniform(.25,.62):.2f}"')
    for _ in range(int(r*.35)):
        a,q=R.random()*6.3,r*math.sqrt(R.random())*.95; s+=el(x+q*math.cos(a),y+q*sq*math.sin(a),R.uniform(1,2.6),R.uniform(1,2),"#FFF0D2",'opacity=".6"')
    return s+'</g>'+f'<path d="M{x-r*.72:.0f} {y-r*sq*.42:.0f}Q{x-r*.35:.0f} {y-r*sq*.86:.0f} {x+r*.15:.0f} {y-r*sq*.84:.0f}" stroke="#FFF3DA" stroke-width="{r*.04:.1f}" stroke-linecap="round" fill="none" opacity=".55"/>'
def oils(cx,cy,r,n,c="#F6B24A"):
    s=''
    for _ in range(n):
        a,q=R.random()*6.3,r*math.sqrt(R.random()); k=R.uniform(4,13); s+=el(cx+q*math.cos(a),cy+q*math.sin(a),k,k*.8,c,'opacity=".5"')+el(cx+q*math.cos(a)-k*.25,cy+q*math.sin(a)-k*.25,k*.35,k*.25,"#fff",'opacity=".55"')
    return s
def cuc(x,y,r):
    s=el(x+4,y+8,r,r,"#1E3A14",'opacity=".22"')+el(x,y,r,r,lg([(0,"#4F8F3A"),(1,"#2B5E22")]))+el(x,y,r*.9,r*.9,rg([(0,"#EDF6C9"),(.6,"#DCEDB0"),(1,"#BEDC8A")],.5,.5,.55))
    for k in range(9): a=k*2*math.pi/9+.2; s+=f'<ellipse cx="{r*.42:.1f}" cy="0" rx="{r*.15:.1f}" ry="{r*.06:.1f}" fill="#F8F6D6" stroke="#B5CF85" stroke-width="1.5" transform="translate({x:.1f} {y:.1f}) rotate({math.degrees(a):.0f})"/>'
    return s+f'<path d="M{x-r*.6:.0f} {y-r*.42:.0f}A{r*.74:.0f} {r*.74:.0f} 0 0 1 {x:.0f} {y-r*.74:.0f}" stroke="#fff" stroke-width="{r*.07:.1f}" fill="none" stroke-linecap="round" opacity=".7"/>'
def spoon(x,y,a,L=230,c=("#B98048","#7E4F25")):
    g=lg([(0,c[0]),(1,c[1])]); return f'<g transform="translate({x} {y}) rotate({a})">'+path(f"M6 14C60 -14 80 12 100 16H{L}V24H100C80 34 50 50 6 34Z","#2A1608",'opacity=".18"')+path(f"M40 -7H{L}Q{L+12} 0 {L} 7H40Z",g)+el(10,0,48,31,g)+el(8,-1,39,23,lg([(0,c[1]),(1,c[0])]))+'</g>'
def scatter(cx,cy,r,n,f,gap):
    P=[]; t=0
    while len(P)<n and t<4000:
        t+=1; a,q=R.random()*6.3,r*math.sqrt(R.random()); x,y=cx+q*math.cos(a),cy+q*math.sin(a)
        if all((x-u)**2+(y-v)**2>gap*gap for u,v in P): P.append((x,y))
    P.sort(key=lambda p:p[1]); return ''.join(f(x,y) for x,y in P)
CLAY=("#B5673C","#D9946A","#7C3F20"); BLUE=("#2F86A6","#6DB9CF","#1B5673"); CREAM=("#E9DEC9","#FFFBF0","#BFAF92"); WOOD=("#9A6536","#C6925C","#66401F"); GREEN=("#3F7F5F","#79B293","#25543C")
def almond(x,y,a,L=17): return f'<g transform="translate({x:.0f} {y:.0f}) rotate({a:.0f})">'+path(f"M{-L} 0Q{-L*.3:.0f} {-L*.62:.0f} {L} 0Q{-L*.3:.0f} {L*.62:.0f} {-L} 0Z","#F6E3BE",'stroke="#C89A5E" stroke-width="2"')+'</g>'
def talbinah():
    s=bg("#F5EBDA","#DFCBAA",("#D8B98C","#A97F4B"))+bowl(390,300,232,*CLAY)+fill(390,300,198,"#F3E3C4","#FFF8E8","#DCC297")
    for k in range(4): s+=f'<path d="M{390-150+k*32} {300+20}a{150-k*32} {140-k*30} 0 0 1 {250-k*52} {-90+k*20}" stroke="#E2CDA4" stroke-width="7" fill="none" opacity=".7" stroke-linecap="round"/>'
    s+=f'<path d="M290 250C330 200 380 300 420 240S500 260 480 320S380 330 350 380S450 420 500 380" stroke="#D98A1E" stroke-width="13" fill="none" stroke-linecap="round" opacity=".92"/><path d="M290 247C330 197 380 297 420 237S500 257 480 317" stroke="#FFD27A" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>'
    for x,y,a in((385,285,20),(425,318,-35),(350,325,70),(400,350,5)): s+=date(x,y,27,a,R.randint(0,1))
    for x,y,a in((320,270,20),(445,270,-50),(330,365,60),(465,350,10),(410,392,-20),(370,238,80)): s+=almond(x,y,a)
    for _ in range(46): a,q=R.random()*6.3,150*math.sqrt(R.random()); s+=el(390+q*math.cos(a),300+q*math.sin(a),2.4,2,"#9A5A22",'opacity=".6"')
    return s+spoon(612,410,-32)
def tharid():
    s=bg("#EFE1CC","#D3B78F")+bowl(400,300,272,*BLUE,inner=.84)+fill(400,300,226,"#C4702C","#E39A4C","#8C4214")
    s+=scatter(400,300,190,24,lambda x,y:bread(x,y,R.uniform(40,54),.85,R.random()*3,torn=True),58)
    s+=oils(400,300,205,22)+scatter(400,292,112,8,lambda x,y:meat(x,y,R.uniform(42,54)),62)
    s+=scatter(400,300,185,9,lambda x,y:el(x+3,y+6,20,18,"#5A2A08",'opacity=".25"')+el(x,y,20,18,rg([(0,"#FFC069"),(1,"#DE7A1C")]))+el(x,y,8,7,"#F3A041"),70)
    return s+''.join(parsley(400+math.cos(a)*q,296+math.sin(a)*q,1.05) for a,q in((.3,70),(1.7,120),(2.9,95),(4,60),(5,140),(5.9,150),(2.2,30)))
def qitha():
    s=bg("#EEF0E0","#CCD3B4",("#F4EFE0","#8FAE77"))+bowl(400,300,258,*CREAM,inner=.87)
    for k in range(9): a=math.radians(160+k*25); s+=cuc(400+150*math.cos(a),300+138*math.sin(a),56)
    for k in range(5): s+=cuc(302+k*49,262+(k%2)*8,47)
    for x,y,a in((300,368,10),(372,360,-22),(446,372,16),(512,352,-30),(330,424,-12),(408,424,8),(478,426,-14)): s+=date(x,y,42,a,R.randint(0,2))
    return s
def melon():
    s=bg("#F3E7DC","#D9BFA8")+bowl(400,304,262,*GREEN,inner=.87)
    def wedge(x,y,k,a):
        g=f'<g transform="translate({x} {y}) rotate({a}) scale({k})">'+path("M-92 34Q0 96 92 34L6 -96Q0 -102 -6 -96Z","#2A1206",'opacity=".2" transform="translate(6 11)"')+path("M-92 34Q0 96 92 34L6 -96Q0 -102 -6 -96Z","#2F6E34")+path("M-88 28Q0 86 88 28L6 -96Q0 -102 -6 -96Z","#DDEBB4")+path("M-80 18Q0 70 80 18L6 -96Q0 -102 -6 -96Z",lg([(0,"#F4646A"),(1,"#D8323F")]))
        for u,v in((-34,4),(0,26),(34,4),(-16,-24),(17,-22),(0,-54)): g+=f'<ellipse cx="{u}" cy="{v}" rx="4.6" ry="7.5" fill="#2A1411"/><ellipse cx="{u-1.4}" cy="{v-2.6}" rx="1.3" ry="2" fill="#fff" opacity=".7"/>'
        return g+'<path d="M-10 -78L-52 0" stroke="#FFB3B0" stroke-width="5" stroke-linecap="round" opacity=".5"/></g>'
    for x,y,k,a in((300,230,1.05,-28),(420,190,1.02,8),(520,262,1.05,40),(282,350,1.02,-70),(398,322,1.12,-6)): s+=wedge(x,y,k,a)
    for x,y,a in((470,392,18),(400,424,-10),(540,366,-40),(332,432,24),(466,446,-14)): s+=date(x,y,42,a,2 if x%4 else 0)
    return s+leaf(575,205,54,-40)+leaf(590,215,46,10)
def gourd():
    s=bg("#EFE4D0","#CFB793",("#C9D4AE","#6F8F55"))+bowl(395,298,250,*CLAY)+fill(395,298,214,"#CF8038","#EBAA5C","#96501A")+oils(395,298,195,34)
    def sq(x,y):
        a=R.uniform(0,360); return f'<g transform="translate({x:.0f} {y:.0f}) rotate({a:.0f})">'+path("M-40 14A42 42 0 0 1 40 14L24 18A26 26 0 0 0 -24 18Z","#3A1E08",'opacity=".25" transform="translate(3 9)"')+path("M-42 12A42 40 0 0 1 42 12Q34 24 22 18A24 22 0 0 0 -22 18Q-34 24 -42 12Z",lg([(0,"#F4F2C6"),(1,"#D7DB92")]))+'<path d="M-42 12A42 40 0 0 1 42 12" stroke="#6E9A3E" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-26 0A32 30 0 0 1 14 -18" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/></g>'
    s+=scatter(395,298,160,13,sq,70)+scatter(395,298,130,6,lambda x,y:meat(x,y,R.uniform(36,45)),96)
    return s+''.join(parsley(395+math.cos(a)*q,298+math.sin(a)*q) for a,q in((.6,120),(2.4,70),(3.6,150),(4.9,110),(5.7,40)))+spoon(640,420,-38)
def hays():
    s=bg("#F1E4D6","#D4B99E")+bowl(400,300,262,*CREAM,inner=.87)
    def ball(x,y):
        r=R.uniform(50,57); b=blob(x,y,r,.07,12); q=path(blob(x+6,y+13,r,.04,12),"#2A1206",'opacity=".28"')+path(b,rg([(0,"#A9673A"),(.6,"#74401F"),(1,"#432110")],.36,.28,.8)); i=clip(f'<path d="{b}"/>'); q+=f'<g clip-path="url(#{i})">'
        for _ in range(26): a,w=R.random()*6.3,r*math.sqrt(R.random()); q+=path(blob(x+w*math.cos(a),y+w*math.sin(a),R.uniform(3,9),.35,6),R.choice(["#FBF3E2","#F5E6C8","#4A210E","#8F5227","#C98B4F"]),'opacity=".85"')
        return q+'</g>'
    for x,y in((320,222),(425,205),(515,262),(290,330),(400,308),(500,372),(362,408)): s+=ball(x,y)
    for x,y,a in((250,430,-30),(585,440,20)): s+=date(x,y,40,a,1)
    for _ in range(30): a=R.random()*6.3; q=R.uniform(150,215); s+=path(blob(400+q*math.cos(a),300+q*math.sin(a),R.uniform(3,8),.3,6),"#FFF9EC",'stroke="#D9C7A4" stroke-width="1.5"')
    return s
def ear(x,y,a,k=1):
    s=f'<g transform="translate({x} {y}) rotate({a}) scale({k})"><path d="M0 0Q90 6 190 0" stroke="#B98A3C" stroke-width="5" fill="none"/>'
    for i in range(9):
        for d in(-1,1): s+=f'<g transform="translate({70+i*15} {d*5}) rotate({d*24})">'+path("M0 0Q13 -9 28 0Q13 9 0 0Z","#E2B65C",'stroke="#A8772B" stroke-width="1.5"')+f'<path d="M26 0L62 {d*4}" stroke="#C99A48" stroke-width="1.6"/></g>'
    return s+'</g>'
def barley():
    s=bg("#EADBC2","#C7AB80",("#F3EAD8","#C2A273"))
    s+=bread(300,250,168,.97,dark=1)+bread(520,330,172,.97,dark=1)+bread(330,440,120,.95,dark=1)
    return s+ear(560,130,14,1.05)+ear(600,175,24,.95)
def oil(cx,cy,r,c=("#D9A520","#F5D25C","#9A6E0C")):
    return fill(cx,cy,r,*[c[0],c[1],c[2]])+f'<path d="M{cx-r*.62:.0f} {cy-r*.1:.0f}A{r*.64:.0f} {r*.64:.0f} 0 0 1 {cx-r*.05:.0f} {cy-r*.63:.0f}" stroke="#fff" stroke-width="{r*.08:.0f}" fill="none" stroke-linecap="round" opacity=".65"/>'+el(cx+r*.3,cy+r*.35,r*.22,r*.1,"#fff",'opacity=".22"')
def vinegar():
    s=bg("#EFE3D2","#D1B798",("#B9C8C9","#5C7F86"))+bread(300,300,190,.96)+bread(420,452,78,.8,.5,torn=True)+bowl(560,250,132,*CREAM)+oil(560,250,112,("#5B1F1A","#8E3B2E","#2C0B0A"))
    return s+bread(590,440,66,.8,1,torn=True)
def olivebr(x,y,a,k=1):
    s=f'<g transform="translate({x} {y}) rotate({a}) scale({k})"><path d="M0 0Q120 -34 270 6" stroke="#7A5A34" stroke-width="7" fill="none" stroke-linecap="round"/>'
    for i in range(8):
        u=24+i*31; v=-18+abs(i-3.5)*4
        for d in(-1,1): s+=leaf(u,v,74,d*(46 if i<7 else 14),"#8FA765","#51703A")
    for u,v in((70,22),(134,-52),(176,14),(226,-34)): s+=el(u+4,v+7,19,24,"#1E2A10",'opacity=".25"')+el(u,v,19,24,rg([(0,"#C2CC6A"),(.6,"#8A9A38"),(1,"#56641E")]))+el(u-6,v-9,5,7,"#fff",'opacity=".6"')
    return s+'</g>'
def olive():
    s=bg("#F0EAD6","#D0C49C",("#F7F1E0","#A9AE74"))+bowl(330,300,186,*CREAM)+oil(330,300,160)+olivebr(456,210,16,1.12)
    return s+olivebr(420,520,-8,.95)
def nabidh():
    s=bg("#EDE2D2","#CDB393",("#D9C2A0","#A67B4B"))+bowl(380,296,226,*WOOD)+fill(380,296,194,"#C98B48","#E8BC7E","#8E5520")
    for x,y,a in((330,250,20),(430,240,-30),(400,330,8),(300,340,-46),(470,340,40),(368,405,-6)): s+=date(x,y,42,a,R.randint(0,1))
    s+=f'<path d="M212 270A172 172 0 0 1 352 128" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".5"/>'+el(490,410,40,14,"#fff",'opacity=".18"')
    return s+date(655,430,44,-24,0)+date(690,350,42,30,2)+date(640,190,40,60,1)
def milk():
    s=bg("#E4ECEB","#B8CBCB",("#F6F1E4","#7FA5AC"))+bowl(390,300,236,*WOOD)+fill(390,300,204,"#FBF7EC","#FFFFFF","#DED3BC")
    for r,o in((150,.5),(104,.6),(60,.7)): s+=f'<ellipse cx="420" cy="318" rx="{r}" ry="{r*.92:.0f}" fill="none" stroke="#E6DCC6" stroke-width="6" opacity="{o}"/>'
    s+=el(420,318,24,22,"#fff")+el(414,311,9,7,"#fff")+f'<path d="M214 280A184 184 0 0 1 350 122" stroke="#fff" stroke-width="13" fill="none" stroke-linecap="round"/>'
    return s+date(668,420,42,-30,1)+date(690,330,40,24,0)
def iftar():
    s=bg("#F2E3D2","#D3B08C",("#E9D9BE","#B98B55"))+bowl(300,320,205,*BLUE,inner=.85)
    for x,y,a in((248,276,18),(352,290,-24),(296,372,6)): s+=date(x,y,66,a,(0,1,2)[int(x)%3])
    s+=sh(580,250,128)+el(580,250,128,128,lg([(0,"#F4FBFD"),(1,"#A9C9D3")],1,1))+el(580,250,114,114,lg([(0,"#B5D6E0"),(1,"#E6F5F9")],1,1))+fill(580,250,106,"#C9E8F1","#F2FCFF","#8FC0CF")
    for r in(74,44): s+=f'<circle cx="596" cy="262" r="{r}" fill="none" stroke="#fff" stroke-width="5" opacity=".6"/>'
    return s+'<path d="M492 232A92 92 0 0 1 564 160" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".9"/>'+leaf(560,470,64,-14)+leaf(574,484,56,26)
F=dict(talbinah=talbinah,tharid=tharid,qitha=qitha,melon=melon,gourd=gourd,hays=hays,barley=barley,vinegar=vinegar,olive=olive,nabidh=nabidh,milk=milk,iftar=iftar)
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':W,'height':H}); I=[]
    for k,f in F.items():
        D.clear(); R.seed(hash(k)%1000 if 0 else sum(map(ord,k))); body=f(); pg.set_content(f'<body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}"><defs>{"".join(D)}</defs>{body}</svg>'); pg.screenshot(path=f'/tmp/qz/fd/{k}.png'); I.append(Image.open(f'/tmp/qz/fd/{k}.png').convert('RGB'))
o=Image.new('RGB',(1640,930),'white'); [o.paste(x.resize((400,300)),(i%4*410,i//4*310)) for i,x in enumerate(I)]; o.save('/tmp/qz/fd/all.png')

for k in F: Image.open(f'/tmp/qz/fd/{k}.png').convert('RGB').resize((640,480),Image.LANCZOS).save(f'/home/claude/sirat-al-ihsan/data/art/f/{k}.webp',quality=82,method=6)
